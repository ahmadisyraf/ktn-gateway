interface Env {
	CUSTOMER_SERVICE: Fetcher;
	GATEWAY_SECRET_KEY: string;
}

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const url = new URL(request.url);

		const headers = new Headers(request.headers);
		headers.set('x-gateway-secret', env.GATEWAY_SECRET_KEY);

		const _request = new Request(request, { headers });

		if (url.pathname.startsWith('/api/customer')) {
			return await env.CUSTOMER_SERVICE.fetch(_request);
		}

		return new Response('Not found', { status: 404 });
	},
} satisfies ExportedHandler<Env>;
