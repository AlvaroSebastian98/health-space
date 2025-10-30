<svelte:head>
  <title>Iniciar sesión</title>
</svelte:head>

<script lang="ts">
  import { enhance } from '$app/forms';
  import Button from "$lib/components/Button.svelte";
  import Input from "$lib/components/Input.svelte";

</script>

<h3 class="text-3xl font-bold text-gray-900">Inicia sesión</h3>
<div class="h-0.5 w-[600px] border-b border-gray-200"></div>
<form method="POST" class="flex flex-col gap-8" use:enhance>
  <Input name="username" placeholder="Email o nombre de usuario"/>
  <Input type="password" name="password" placeholder="Contraseña"/>
  <Button variant="primary">Iniciar sesión</Button>
</form>
<p class="text-gray-600">
  ¿No tienes cuenta?
  <a href="/signup" class="text-blue-600 hover:text-blue-700 font-medium ml-2">Regístrate</a>
</p>