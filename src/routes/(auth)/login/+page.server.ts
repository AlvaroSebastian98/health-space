import { redirect } from '@sveltejs/kit';

export const actions = {
	default: async ({ cookies, request }) => {
		const data = await request.formData();
    const username = data.get('username');
    const password = data.get('password');

    console.log(username, password);

    if (username == 'admin' && password === '123') {
      cookies.set('user', username, { path: '/' })
      redirect(303, '/')
    }
	}
};