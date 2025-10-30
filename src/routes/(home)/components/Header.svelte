<script lang="ts">
  import { onMount } from 'svelte';

  import Searchbar from '$lib/components/Searchbar.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import BrainIcon from '$lib/icons/BrainIcon.svelte';

  let { toggleMenu }: { toggleMenu: () => void } = $props();

  let searchValue = $state('');
  let showMenu = $state(false);

  onMount(() => {
		window.addEventListener('click', function(e){
			if(!(e.target instanceof Node)) return

			if (!document?.getElementById('profile-menu')?.contains(e.target)) {
				showMenu = false;
			}
		});
	})
</script>

{#snippet title()}
  <div class="flex items-center gap-3">
    <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
      <div class="w-6 h-6 text-white font-bold flex items-center justify-center">
        <BrainIcon/>
      </div>
    </div>
    <div>
      <h1 class="text-lg font-bold text-gray-900">Sistema de Diagnóstico IA</h1>
      <p class="text-sm text-gray-500">Centro de Salud Mental</p>
    </div>
  </div>
{/snippet}

{#snippet userMenu()}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div id="profile-menu" class="relative">
    <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-200 transition-colors" onclick={() => showMenu = !showMenu}>
      <Icon name="user" size={20} color="#3b82f6" />
    </div>
    {#if showMenu}
      <div class="absolute z-[9999] bg-white border border-gray-200 w-[200px] px-1 py-1 rounded-[4px] top-14 right-[-12px] flex flex-col gap-2">
        <a class="text-sm px-2 py-3 hover:bg-gray-100 rounded-[2px]" href="/">Cuenta</a>
        <a class="text-sm px-2 py-3 hover:bg-gray-100 rounded-[2px]" href="/">Perfil</a>
        <a class="text-sm px-2 py-3 hover:bg-gray-100 rounded-[2px]" href="/api/auth/logout">Cerrar sesión</a>
      </div>
    {/if}
  </div>
{/snippet}

<header class="bg-white border-b border-gray-200 px-6 py-4">
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-4">
      <button
        onclick={toggleMenu}
        class="md:hidden p-2 hover:bg-gray-100 rounded-lg cursor-pointer"
        aria-label="Toggle menu"
      >
        <Icon name="menu" size={24} color="#374151" />
      </button>
      {@render title()}
    </div>

    <div class="flex items-center gap-4">
      <Searchbar placeholder="Buscar paciente..." bind:value={searchValue} class="w-80 hidden sm:block" />
      {@render userMenu()}
    </div>
  </div>
</header>
