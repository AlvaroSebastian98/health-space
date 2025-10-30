<script lang="ts">
  let {
    class: className = '',
    children
  }: {
    class?: string;
    children?: any;
  } = $props();
</script>

<div class="bg-white rounded-xl border border-gray-200 {className}">
  {@render children?.()}
</div>
