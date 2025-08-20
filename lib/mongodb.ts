import { MongoClient, MongoClientOptions } from 'mongodb'
import * as tls from 'tls'

const uri = process.env.MONGODB_URI
const isWindows = process.platform === 'win32'
const isDevelopment = process.env.NODE_ENV === 'development'
const useMock = process.env.MONGODB_USE_MOCK === 'true'

if (!uri && !useMock) {
  throw new Error('Invalid/Missing environment variable: "MONGODB_URI"')
}

// Aggressive SSL bypass for Windows development
if (isDevelopment && isWindows) {
  // Set global Node.js TLS options
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
  
  // More aggressive TLS bypass
  const originalConnect = tls.connect
  tls.connect = function(options: any, callback?: any) {
    if (typeof options === 'object') {
      options.rejectUnauthorized = false
      options.checkServerIdentity = () => undefined
      options.secureProtocol = 'TLSv1_2_method'
    }
    return originalConnect.call(this, options, callback)
  }
  
  // Override TLS defaults
  const originalCreateSecureContext = tls.createSecureContext
  tls.createSecureContext = (options: any = {}) => {
    return originalCreateSecureContext({
      ...options,
      rejectUnauthorized: false,
      checkServerIdentity: () => undefined,
      secureProtocol: 'TLSv1_2_method'
    })
  }
  
  // Set TLS version constraints
  tls.DEFAULT_MIN_VERSION = 'TLSv1.2'
  tls.DEFAULT_MAX_VERSION = 'TLSv1.3'
}

// Create different option sets for fallback strategy
const getConnectionOptions = (): MongoClientOptions[] => {
  const baseOptions = {
    maxPoolSize: 10,
    minPoolSize: 1,
    maxIdleTimeMS: 30000,
    serverSelectionTimeoutMS: 15000,
    socketTimeoutMS: 45000,
    connectTimeoutMS: 15000,
    appName: 'WorkflowHub'
  }

  if (isDevelopment && isWindows) {
    // Windows development - try multiple configurations with more aggressive SSL bypass
    return [
      // Option 1: Complete TLS bypass (most aggressive)
      {
        ...baseOptions,
        tls: false,
        ssl: false
      },
      // Option 2: TLS with all validations disabled
      {
        ...baseOptions,
        tls: true,
        tlsAllowInvalidCertificates: true,
        tlsAllowInvalidHostnames: true
      },
      // Option 3: TLS insecure mode with extended timeout
      {
        ...baseOptions,
        tls: true,
        tlsInsecure: true,
        serverSelectionTimeoutMS: 30000,
        connectTimeoutMS: 30000
      },
      // Option 4: Standard SSL bypass
      {
        ...baseOptions,
        tls: true,
        tlsAllowInvalidCertificates: true
      }
    ]
  } else {
    // Production or non-Windows - secure configuration
    return [{
      ...baseOptions,
      tls: true,
      tlsAllowInvalidCertificates: false,
      tlsAllowInvalidHostnames: false
    }]
  }
}

let client
let clientPromise: Promise<MongoClient>


// Mock MongoDB client for Windows development
class MockMongoClient {
  private mockData: { [collection: string]: any[] } = {
    workflows: [],
    users: []
  }
  
  constructor() {
    console.log('📝 Using Mock MongoDB for Windows development')
    // Add some sample workflow data
    this.mockData.workflows = [
      {
        _id: '689d0dbc2fe1111164d0a78c',
        userId: null, // Allow null userId for development
        title: 'Meeting with Emil Workflow',
        description: 'Imported calendar workflow: Recurring event or client meeting',
        category: 'Automation',
        tags: ['imported', 'google-calendar', 'meetings'],
        isPublic: false,
        steps: [
          {
            id: 'step_1',
            title: 'Pre-Meeting Preparation',
            description: 'Prepare materials and agenda',
            type: 'action',
            config: {},
            position: { x: 100, y: 100 },
            connections: []
          },
          {
            id: 'step_2',
            title: 'Follow-up Actions',
            description: 'Send follow-up and action items',
            type: 'action',
            config: {},
            position: { x: 100, y: 220 },
            connections: []
          }
        ],
        createdAt: new Date('2024-12-15'),
        updatedAt: new Date('2024-12-15'),
        usageCount: 0,
        rating: 0,
        reviewCount: 0
      }
    ]
  }
  
  async connect() {
    console.log('✅ Mock MongoDB connected successfully')
    return this
  }
  
  async close() {
    console.log('🔌 Mock MongoDB connection closed')
    return
  }
  
  db(name: string) {
    return {
      databaseName: name,
      collection: (collectionName: string) => ({
        findOne: async (query: any) => {
          const collection = this.mockData[collectionName] || []
          return collection.find(item => {
            if (query._id) {
              // Handle ObjectId comparison
              const id = typeof query._id === 'string' ? query._id : query._id.toString()
              const itemId = typeof item._id === 'string' ? item._id : item._id.toString()
              if (id !== itemId) return false
            }
            if (query.userId !== undefined) {
              if (item.userId !== query.userId) return false
            }
            if (query.clerkId && item.clerkId !== query.clerkId) return false
            return true
          }) || null
        },
        find: (query: any = {}) => ({
          sort: () => ({ 
            limit: () => ({ 
              skip: () => ({ 
                toArray: async () => {
                  const collection = this.mockData[collectionName] || []
                  return collection.filter(item => {
                    if (query.userId && item.userId !== query.userId) return false
                    if (query.isPublic !== undefined && item.isPublic !== query.isPublic) return false
                    return true
                  })
                }
              }) 
            }),
            limit: () => ({ 
              skip: () => ({ 
                toArray: async () => {
                  const collection = this.mockData[collectionName] || []
                  return collection.filter(item => {
                    if (query.userId && item.userId !== query.userId) return false
                    if (query.isPublic !== undefined && item.isPublic !== query.isPublic) return false
                    return true
                  })
                }
              }) 
            }),
            skip: () => ({ 
              toArray: async () => {
                const collection = this.mockData[collectionName] || []
                return collection.filter(item => {
                  if (query.userId && item.userId !== query.userId) return false
                  if (query.isPublic !== undefined && item.isPublic !== query.isPublic) return false
                  return true
                })
              }
            }),
            toArray: async () => {
              const collection = this.mockData[collectionName] || []
              return collection.filter(item => {
                if (query.userId && item.userId !== query.userId) return false
                if (query.isPublic !== undefined && item.isPublic !== query.isPublic) return false
                return true
              })
            }
          }),
          limit: () => ({ 
            skip: () => ({ 
              toArray: async () => {
                const collection = this.mockData[collectionName] || []
                return collection.filter(item => {
                  if (query.userId && item.userId !== query.userId) return false
                  if (query.isPublic !== undefined && item.isPublic !== query.isPublic) return false
                  return true
                })
              }
            }) 
          }),
          skip: () => ({ 
            toArray: async () => {
              const collection = this.mockData[collectionName] || []
              return collection.filter(item => {
                if (query.userId && item.userId !== query.userId) return false
                if (query.isPublic !== undefined && item.isPublic !== query.isPublic) return false
                return true
              })
            }
          }),
          toArray: async () => {
            const collection = this.mockData[collectionName] || []
            return collection.filter(item => {
              if (query.userId && item.userId !== query.userId) return false
              if (query.isPublic !== undefined && item.isPublic !== query.isPublic) return false
              return true
            })
          }
        }),
        insertOne: async (doc: any) => {
          const collection = this.mockData[collectionName] || []
          const newId = 'mock-id-' + Date.now()
          const newDoc = { ...doc, _id: newId }
          collection.push(newDoc)
          this.mockData[collectionName] = collection
          return { acknowledged: true, insertedId: newId }
        },
        updateOne: async (filter: any, update: any) => {
          const collection = this.mockData[collectionName] || []
          const index = collection.findIndex(item => {
            if (filter._id) {
              const id = typeof filter._id === 'string' ? filter._id : filter._id.toString()
              const itemId = typeof item._id === 'string' ? item._id : item._id.toString()
              return id === itemId
            }
            return false
          })
          
          if (index !== -1) {
            if (update.$set) {
              collection[index] = { ...collection[index], ...update.$set }
            }
            if (update.$inc) {
              Object.keys(update.$inc).forEach(key => {
                collection[index][key] = (collection[index][key] || 0) + update.$inc[key]
              })
            }
            return { acknowledged: true, modifiedCount: 1 }
          }
          return { acknowledged: true, modifiedCount: 0 }
        },
        deleteOne: async (filter: any) => {
          const collection = this.mockData[collectionName] || []
          const index = collection.findIndex(item => {
            if (filter._id) {
              const id = typeof filter._id === 'string' ? filter._id : filter._id.toString()
              const itemId = typeof item._id === 'string' ? item._id : item._id.toString()
              return id === itemId
            }
            return false
          })
          
          if (index !== -1) {
            collection.splice(index, 1)
            return { acknowledged: true, deletedCount: 1 }
          }
          return { acknowledged: true, deletedCount: 0 }
        },
        findOneAndUpdate: async (filter: any, update: any, options: any) => {
          const collection = this.mockData[collectionName] || []
          const index = collection.findIndex(item => {
            if (filter._id) {
              const id = typeof filter._id === 'string' ? filter._id : filter._id.toString()
              const itemId = typeof item._id === 'string' ? item._id : item._id.toString()
              return id === itemId
            }
            return false
          })
          
          if (index !== -1) {
            const originalItem = { ...collection[index] }
            if (update.$set) {
              collection[index] = { ...collection[index], ...update.$set }
            }
            if (update.$inc) {
              Object.keys(update.$inc).forEach(key => {
                collection[index][key] = (collection[index][key] || 0) + update.$inc[key]
              })
            }
            
            // Return the updated document if returnDocument is 'after', otherwise original
            return options?.returnDocument === 'after' ? collection[index] : originalItem
          }
          return null
        },
        countDocuments: async (query: any = {}) => {
          const collection = this.mockData[collectionName] || []
          return collection.filter(item => {
            if (query.userId && item.userId !== query.userId) return false
            if (query.isPublic !== undefined && item.isPublic !== query.isPublic) return false
            return true
          }).length
        },
        listCollections: () => ({ toArray: async () => [] }),
        distinct: async (field: string, query: any = {}) => {
          const collection = this.mockData[collectionName] || []
          const values = collection
            .filter(item => {
              if (query.isPublic !== undefined && item.isPublic !== query.isPublic) return false
              return true
            })
            .map(item => item[field])
            .filter((value, index, self) => value && self.indexOf(value) === index)
          return values
        }
      }),
      admin: () => ({
        command: async (cmd: any) => ({ ok: 1 })
      }),
      listCollections: () => ({ toArray: async () => [] })
    }
  }
}

// Enhanced connection function with fallback strategy
async function createConnection(): Promise<MongoClient> {
  // Check if mock mode is enabled
  if (useMock) {
    console.log('🔧 Mock mode enabled - creating mock MongoDB client')
    return new MockMongoClient() as any
  }
  
  if (!uri) {
    throw new Error('MONGODB_URI is required when not using mock mode')
  }
  
  const optionSets = getConnectionOptions()
  
  for (let i = 0; i < optionSets.length; i++) {
    const options = optionSets[i]
    console.log(`Attempting MongoDB connection (attempt ${i + 1}/${optionSets.length})...`)
    
    try {
      const client = new MongoClient(uri, options)
      await client.connect()
      
      // Verify connection by pinging the database
      await client.db('admin').command({ ping: 1 })
      console.log(`✅ Successfully connected to MongoDB Atlas using configuration ${i + 1}`)
      
      return client
    } catch (error) {
      console.warn(`❌ Connection attempt ${i + 1} failed:`, error.message)
      
      // If this is the last attempt, throw the error
      if (i === optionSets.length - 1) {
        console.error('🚨 All MongoDB connection attempts failed')
        throw error
      }
      
      // Continue to next configuration
      continue
    }
  }
  
  throw new Error('Unable to establish MongoDB connection')
}

if (process.env.NODE_ENV === 'development') {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  let globalWithMongo = global as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>
  }

  if (!globalWithMongo._mongoClientPromise) {
    globalWithMongo._mongoClientPromise = createConnection()
  }
  clientPromise = globalWithMongo._mongoClientPromise
} else {
  // In production mode, it's best to not use a global variable.
  clientPromise = createConnection()
}

// Export a module-scoped MongoClient promise. By doing this in a
// separate module, the client can be shared across functions.
export default clientPromise
