<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import Badge from '$lib/components/Badge.svelte';
  import { page } from '$app/stores';

  let { menuOpen, closeMenu }: { menuOpen: boolean; closeMenu: () => void } = $props();

  const menuItems = [
    { label: 'Panel Principal', icon: 'chart-bar', href: '/', badge: null },
    { label: 'Pacientes', icon: 'user', href: '/patients', badge: null },
    { label: 'Registrar Sesión', icon: 'document', href: '/new_session', badge: null },
    { label: 'Diagnósticos IA', icon: 'brain', href: '/diagnostics', badge: 8 },
    { label: 'Pruebas Psicológicas', icon: 'clipboard-check', href: '/tests', badge: null },
    { label: 'Alertas Críticas', icon: 'alert-triangle', href: '/alerts', badge: 2 },
    { label: 'Reportes', icon: 'trending-up', href: '/reports', badge: null }
  ];

  function isActive(href: string, currentPath: string): boolean {
    if (href === '/') {
      return currentPath === '/';
    }
    return currentPath.startsWith(href);
  }

  function handleMenuItemClick() {
    closeMenu();
  }
</script>

{#if menuOpen}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div
    class="fixed inset-0 bg-black opacity-50 z-40 md:hidden"
    onclick={closeMenu}
  ></div>
{/if}

<nav class="w-[280px] bg-white border-r border-gray-200 min-h-screen p-4
            fixed md:static top-0 left-0 z-50
            {menuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}">
  <ul class="space-y-1">
    {#each menuItems as item}
      <li>
        <a
          href={item.href}
          onclick={handleMenuItemClick}
          class="flex items-center justify-between px-4 py-3 rounded-lg transition-colors group
                {isActive(item.href, $page.url.pathname) ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}"
        >
          <div class="flex items-center gap-3">
            <Icon
              name={item.icon}
              size={20}
              color={isActive(item.href, $page.url.pathname) ? 'white' : '#374151'}
            />
            <span class="text-sm">{item.label}</span>
          </div>
          {#if item.badge}
            <Badge count={item.badge} />
          {/if}
        </a>
      </li>
    {/each}
  </ul>
</nav>
