<script lang="ts">
  let {
    placeholder = '',
    value = $bindable(''),
    rows = 4,
    class: className = ''
  }: {
    placeholder?: string;
    value?: string;
    rows?: number;
    class?: string;
  } = $props();
</script>

<textarea
  {placeholder}
  {rows}
  bind:value={value}
  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none {className}"
></textarea>
