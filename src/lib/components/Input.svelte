<script lang="ts">
  let {
    type = 'text',
    name = '',
    placeholder = '',
    value = $bindable(''),
    class: className = '',
    disabled = false
  }: {
    type?: string;
    name?: string;
    placeholder?: string;
    value?: string | number;
    class?: string;
    disabled?: boolean;
  } = $props();
</script>

<input
  {type}
  {name}
  {placeholder}
  {disabled}
  bind:value={value}
  class="w-full px-4 py-2 border min-w-[310px] border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all {className}"
>
