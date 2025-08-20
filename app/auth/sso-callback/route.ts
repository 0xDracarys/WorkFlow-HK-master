import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams, origin } = new URL(request.url)
    
    // Get the redirect URLs from query params
    const afterSignInUrl = searchParams.get('after_sign_in_url') || '/dashboard'
    const afterSignUpUrl = searchParams.get('after_sign_up_url') || '/onboarding' 
    const redirectUrl = searchParams.get('redirect_url') || afterSignInUrl

    // Log for debugging
    console.log('SSO Callback - Redirecting to:', redirectUrl)

    // Redirect to the appropriate page
    return NextResponse.redirect(new URL(redirectUrl, origin))
  } catch (error) {
    console.error('SSO callback error:', error)
    // Fallback redirect to dashboard
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }
}

export async function POST(request: NextRequest) {
  // Handle POST requests the same way
  return GET(request)
}
