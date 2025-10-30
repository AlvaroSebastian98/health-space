import { redirect } from '@sveltejs/kit';

export async function GET({ cookies }) {
  cookies.delete('user', { path: '/' })
  redirect(302, "/login");
}