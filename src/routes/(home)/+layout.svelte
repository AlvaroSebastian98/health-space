<svelte:head>
  <title>Health Space</title>
</svelte:head>

<script lang="ts">
  import '../../css/app.css';
  import Header from './components/Header.svelte';
  import Menu from './components/Menu.svelte';

  let { children } = $props();
  let menuOpen = $state(false);

  function toggleMenu() {
    menuOpen = !menuOpen;
  }

  function closeMenu() {
    menuOpen = false;
  }
</script>

<div class="min-h-screen bg-gray-50">
  <Header {toggleMenu} />
  <div class="flex">
    <Menu {menuOpen} {closeMenu} />
    <main class="flex p-8 w-full md:w-[calc(100vw-280px)] justify-center">
      {@render children()}
    </main>
  </div>
</div>
