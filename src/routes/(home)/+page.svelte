<svelte:head>
  <title>Panel Principal</title>
</svelte:head>

<script lang="ts">
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Card from '$lib/components/Card.svelte';
  import StatCard from './components/StatCard.svelte';
  import PatientListItem from './components/PatientListItem.svelte';

  // Mock data
  const stats = [
    { title: 'Pacientes Activos', value: 24, icon: 'user', iconBgColor: '#3b82f6' },
    { title: 'Sesiones Hoy', value: 8, icon: 'calendar', iconBgColor: '#10b981' },
    { title: 'Diagnósticos Pendientes', value: 5, icon: 'brain', iconBgColor: '#f59e0b' },
    { title: 'Alertas Críticas', value: 2, icon: 'alert-triangle', iconBgColor: '#ef4444' }
  ];

  const recentPatients = [
    { patientId: '1', name: 'María García', age: 28, sessions: 5, riskLevel: 'bajo' as const },
    { patientId: '2', name: 'Carlos Rodríguez', age: 35, sessions: 3, riskLevel: 'medio' as const },
    { patientId: '3', name: 'Ana Martínez', age: 42, sessions: 8, riskLevel: 'alto' as const }
  ];
</script>

{#snippet header()}
  <div class="flex items-center justify-between mb-8">
    <h1 class="text-3xl font-bold text-gray-900">Panel Principal</h1>
    <Button variant="primary" onclick={() => window.location.href = '/new_session'}>
      <Icon name="plus" size={20} color="white" />
      Nueva Sesión
    </Button>
  </div>
{/snippet}

{#snippet statsGrid()}
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    {#each stats as stat}
      <StatCard {...stat} />
    {/each}
  </div>
{/snippet}

{#snippet recentPatientList()}
  <Card class="p-6">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-bold text-gray-900">Pacientes Recientes</h2>
      <a href="/patients" class="text-blue-600 hover:text-blue-700 text-sm font-medium">
        Ver todos
      </a>
    </div>
    <div class="space-y-2">
      {#each recentPatients as patient}
        <PatientListItem {...patient} />
      {/each}
    </div>
  </Card>
{/snippet}

<div class="max-w-7xl">
  {@render header()}
  {@render statsGrid()}
  {@render recentPatientList()}
</div>
