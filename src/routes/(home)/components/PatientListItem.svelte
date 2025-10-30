<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';

  let {
    name,
    age,
    sessions,
    riskLevel,
    patientId
  }: {
    name: string;
    age: number;
    sessions: number;
    riskLevel: 'bajo' | 'medio' | 'alto';
    patientId: string;
  } = $props();

  const riskColors = {
    bajo: 'bg-green-100 text-green-700',
    medio: 'bg-yellow-100 text-yellow-700',
    alto: 'bg-red-100 text-red-700'
  };

  const riskLabels = {
    bajo: 'Riesgo bajo',
    medio: 'Riesgo medio',
    alto: 'Riesgo alto'
  };
</script>

<a href="/patients/{patientId}/medical_history" class="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors group">
  <div class="flex items-center gap-4">
    <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
      <Icon name="user" size={24} color="#3b82f6" />
    </div>
    <div>
      <p class="font-semibold text-gray-900">{name}</p>
      <p class="text-sm text-gray-500">{age} años • {sessions} sesiones</p>
    </div>
  </div>
  <div class="flex items-center gap-3">
    <span class="px-3 py-1 text-xs font-medium rounded-full {riskColors[riskLevel]}">
      {riskLabels[riskLevel]}
    </span>
    <Icon name="arrow-right" size={20} color="#9ca3af" class="group-hover:translate-x-1 transition-transform" />
  </div>
</a>
