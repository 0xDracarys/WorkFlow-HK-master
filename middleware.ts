import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

// Define public routes that don't require authentication
const isPublicRoute = createRouteMatcher([
  '/',
  '/features', 
  '/pricing',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/auth(.*)', // Allow auth routes
  '/api/users(.*)', // Allow public access to providers endpoint
  '/api/workflows(.*)', // Temporarily allow public access for debugging
  '/workflow/builder', // Allow workflow builder access
])

const isProtectedRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/onboarding(.*)',
  '/settings(.*)',
])

const withClerk = clerkMiddleware((auth, req) => {
  // Allow all routes in development to avoid authentication issues
  if (process.env.NODE_ENV === 'development') {
    return
  }
  
  // In production, protect sensitive routes
  if (isProtectedRoute(req)) {
    auth().protect()
  }
})
// No Clerk keys (local/demo): pass through so the public site still renders.
export default process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? withClerk : () => undefined

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}
