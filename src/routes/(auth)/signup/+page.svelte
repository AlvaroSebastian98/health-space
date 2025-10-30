<svelte:head>
  <title>Registrarse</title>
</svelte:head>

<script>
  import Button from "$lib/components/Button.svelte";
  import Input from "$lib/components/Input.svelte";
</script>

<h3 class="text-3xl font-bold text-gray-900">Regístrate</h3>
<div class="h-0.5 w-[600px] border-b border-gray-200"></div>
<div class="flex flex-col gap-8">
  <Input placeholder="Email o nombre de usuario"/>
  <Input placeholder="Contraseña"/>
  <Input placeholder="Repetir contraseña"/>
  <Button variant="primary">Registrarse</Button>
</div>
<p class="text-gray-600">
  ¿Ya tienes una cuenta?
  <a href="/login" class="text-blue-600 hover:text-blue-700 font-medium ml-2">Inicia sesión aquí</a>
</p>