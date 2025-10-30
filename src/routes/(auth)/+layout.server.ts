import { redirect } from '@sveltejs/kit';

export async function load({ cookies }) {
  if (cookies.get('user')) {
    redirect(303, '/')
  }
}