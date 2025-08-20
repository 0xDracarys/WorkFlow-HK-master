import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { UserAPI } from '@/lib/user-api'

// GET /api/users - Get current user or all providers
export async function GET(request: NextRequest) {
  try {
    const { userId: clerkId } = await auth()
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const limit = parseInt(searchParams.get('limit') || '10')
    const skip = parseInt(searchParams.get('skip') || '0')

    if (type === 'providers') {
      // Get all providers (public endpoint)
      const result = await UserAPI.getProviders(limit, skip)
      return NextResponse.json(result)
    }

    // Temporarily allow unauthenticated access in development for debugging
    if (!clerkId && process.env.NODE_ENV !== 'development') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // In development, use the development user ID if no clerkId from auth
    let finalClerkId = clerkId
    if (!finalClerkId && process.env.NODE_ENV === 'development') {
      finalClerkId = 'dev_user_1755667989997' // Use the development user we created
      console.log('GET: Using development user ID:', finalClerkId)
    }

    // Get current user
    const result = await UserAPI.getUserByClerkId(finalClerkId)
    
    if (!result.success) {
      return NextResponse.json(result, { status: 404 })
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('GET /api/users error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/users - Create a new user
export async function POST(request: NextRequest) {
  try {
    console.log('POST /api/users - Creating new user...')
    const { userId: clerkId } = await auth()
    
    console.log('Clerk ID from auth:', clerkId)
    console.log('Environment:', process.env.NODE_ENV)
    
    if (!clerkId && process.env.NODE_ENV !== 'development') {
      console.log('No clerk ID found and not in development mode')
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const userData = await request.json()
    console.log('Received user data:', userData)
    
    // In development, use the clerkId from the request if auth fails
    const finalClerkId = clerkId || userData.clerkId
    console.log('Final clerk ID to use:', finalClerkId)
    
    if (!finalClerkId) {
      console.error('No clerk ID available from auth or request')
      return NextResponse.json(
        { success: false, error: 'Clerk ID is required' },
        { status: 400 }
      )
    }
    
    // Ensure clerkId is set correctly
    userData.clerkId = finalClerkId

    console.log('Calling UserAPI.createUser with:', userData)
    const result = await UserAPI.createUser(userData)
    console.log('UserAPI.createUser result:', result)
    
    if (!result.success) {
      console.error('UserAPI.createUser failed:', result.error)
      return NextResponse.json(result, { status: 400 })
    }

    console.log('User created successfully')
    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error('POST /api/users error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT /api/users - Update user
export async function PUT(request: NextRequest) {
  try {
    console.log('PUT /api/users - Updating user...')
    const { userId: clerkId } = await auth()
    
    console.log('Clerk ID from auth (PUT):', clerkId)
    console.log('Environment:', process.env.NODE_ENV)
    
    if (!clerkId && process.env.NODE_ENV !== 'development') {
      console.log('No clerk ID found and not in development mode')
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const updateData = await request.json()
    console.log('Received update data:', updateData)
    
    // In development, try to find the user by clerkId from the request if auth fails
    let finalClerkId = clerkId
    if (!finalClerkId && process.env.NODE_ENV === 'development') {
      // If no clerkId from auth, we need to identify the user somehow
      // For development, we can look for existing users and update the most recent one
      // Or use a specific development user ID
      finalClerkId = 'dev_user_1755667989997' // Use the ID we created earlier
      console.log('Using development user ID:', finalClerkId)
    }
    
    if (!finalClerkId) {
      console.error('No clerk ID available for user update')
      return NextResponse.json(
        { success: false, error: 'User identification required' },
        { status: 400 }
      )
    }
    
    console.log('Updating user with clerkId:', finalClerkId)
    const result = await UserAPI.updateUser(finalClerkId, updateData)
    console.log('Update result:', result)
    
    if (!result.success) {
      return NextResponse.json(result, { status: 400 })
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('PUT /api/users error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE /api/users - Delete user
export async function DELETE() {
  try {
    const { userId: clerkId } = await auth()
    
    if (!clerkId) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const result = await UserAPI.deleteUser(clerkId)
    
    if (!result.success) {
      return NextResponse.json(result, { status: 400 })
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('DELETE /api/users error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
