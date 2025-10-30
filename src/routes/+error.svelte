<script lang="ts">
	import '../css/app.css';
	import { page } from '$app/state';
  import Button from '$lib/components/Button.svelte';
</script>

<div class="h-[100vh] w-[100vw] bg-gray-50 flex justify-center items-center">
	{#if page.status === 404}
		<div class="flex flex-col items-center">
			<h1 class="text-[48px] font-semibold mt-5">No se encontró la página</h1>
			<p class="text-sm font-extralight mb-8">No podemos encontrar la página que buscas.</p>
			<a href="/" ><Button>Inicio</Button></a>
		</div>
	{:else}
		<div class="flex flex-col items-center">
			<h1 class="text-[48px] font-semibold mt-5">UPS - {page.status}</h1>
			<p class="font-extralight mb-8">Algo salió mal.</p>
			<a href="/" ><Button>Inicio</Button></a>
		</div>
	{/if}
</div>