<script lang="ts">
  let {
    count,
    class: className = ''
  }: {
    count: number;
    class?: string;
  } = $props();
</script>

<span class="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-semibold text-white bg-red-500 rounded-full {className}">
  {count}
</span>
