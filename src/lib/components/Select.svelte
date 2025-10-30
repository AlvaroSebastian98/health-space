<script lang="ts">
  let {
    options,
    value = $bindable(''),
    placeholder = 'Seleccione una opción...',
    class: className = ''
  }: {
    options: { value: string; label: string }[];
    value?: string;
    placeholder?: string;
    class?: string;
  } = $props();
</script>

<select
  bind:value={value}
  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none bg-white {className}"
>
  <option value="" disabled selected>{placeholder}</option>
  {#each options as option}
    <option value={option.value}>{option.label}</option>
  {/each}
</select>
