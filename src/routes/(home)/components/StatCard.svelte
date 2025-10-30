<script lang="ts">
  import Card from '$lib/components/Card.svelte';
  import Icon from '$lib/components/Icon.svelte';

  let {
    title,
    value,
    icon,
    iconBgColor
  }: {
    title: string;
    value: string | number;
    icon: string;
    iconBgColor: string;
  } = $props();
</script>

<Card class="p-6">
  <div class="flex items-center justify-between">
    <div>
      <p class="text-sm text-gray-500 mb-1">{title}</p>
      <p class="text-3xl font-bold text-gray-900">{value}</p>
    </div>
    <div class="w-14 h-14 rounded-xl flex items-center justify-center" style="background-color: {iconBgColor}20;">
      <Icon name={icon} size={28} color={iconBgColor} />
    </div>
  </div>
</Card>
