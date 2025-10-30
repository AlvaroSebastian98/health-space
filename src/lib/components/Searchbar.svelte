<script lang="ts">
  import Icon from './Icon.svelte';

  let {
    placeholder = 'Buscar...',
    value = $bindable(''),
    class: className = ''
  }: {
    placeholder?: string;
    value?: string;
    class?: string;
  } = $props();
</script>

<div class="relative {className}">
  <div class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
    <Icon name="search" size={20} />
  </div>
  <input
    type="text"
    {placeholder}
    bind:value={value}
    class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
  >
</div>
