const { MongoClient } = require('mongodb');
require('dotenv').config({ path: '.env.local' });

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error('❌ MONGODB_URI not found in environment variables');
  process.exit(1);
}

console.log('🔗 Testing MongoDB connection...');
console.log('URI:', uri.replace(/\/\/.*@/, '//***:***@')); // Hide credentials

async function testConnection() {
  // Apply Windows SSL bypass for this test
  if (process.platform === 'win32') {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
    console.log('🔧 Applied Windows SSL bypass');
  }

  // First attempt: Try with aggressive SSL bypass
  let client = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS: 15000,
    tls: true,
    tlsAllowInvalidCertificates: true,
    tlsAllowInvalidHostnames: true
  });
  
  let connectionWorked = false;

  try {
    console.log('⏳ Connecting to MongoDB Atlas...');
    await client.connect();
    
    console.log('✅ Connected successfully!');
    
    // Test database operations
    const db = client.db('workflowhub');
    console.log('📊 Database name:', db.databaseName);
    
    // Ping the database
    await db.admin().command({ ping: 1 });
    console.log('🏓 Ping successful!');
    
    // List collections
    const collections = await db.listCollections().toArray();
    console.log('📁 Collections:', collections.length > 0 ? collections.map(c => c.name) : 'No collections found');
    
    console.log('🎉 MongoDB connection test completed successfully!');
    
  } catch (error) {
    console.error('❌ Connection test failed:');
    console.error('Error:', error.message);
    console.error('Code:', error.code || 'N/A');
    
    if (error.message.includes('TLSV1_ALERT_INTERNAL_ERROR')) {
      console.log('\n🔧 This is a Windows SSL/TLS issue. Trying alternative approach...');
      
      // Try with completely disabled TLS
      const clientNoTLS = new MongoClient(uri.replace('mongodb+srv://', 'mongodb://'), {
        tls: false,
        ssl: false
      });
      
      try {
        await clientNoTLS.connect();
        console.log('✅ Alternative connection successful!');
        await clientNoTLS.close();
      } catch (altError) {
        console.error('❌ Alternative connection also failed:', altError.message);
      }
    }
    
    process.exit(1);
  } finally {
    await client.close();
    console.log('🔌 Connection closed');
  }
}

testConnection();
