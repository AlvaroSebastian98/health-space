import { redirect } from '@sveltejs/kit';

export async function handle({ event, resolve }) {
  console.log('HANDLE', event.url.pathname);

  const publicRoutes = ['/login', '/signup']

  // App Authentication
  if (!event.cookies.get('user')) {
    // Protect API routes
    if (event.url.pathname.startsWith('/api')) {
      return new Response('Unauthorized', { status: 401 });
    }
    // Protect page routes
    if (!publicRoutes.includes(event.url.pathname)) {
      throw redirect(303, '/login')
    }
  }

  return await resolve(event)
}