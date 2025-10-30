<svelte:head>
  <title>Historial Clínico</title>
</svelte:head>

<script lang="ts">
  import Icon from '$lib/components/Icon.svelte';
  import Card from '$lib/components/Card.svelte';
  import ClinicalChart from './ClinicalChart.svelte';

  // Mock data
  const patient = {
    name: 'María García',
    age: 28,
    totalSessions: 5,
    lastSession: '10 Oct'
  };

  const diagnoses = [
    {
      name: 'Trastorno Depresivo Mayor',
      probability: '87%',
      validated: '15 Sep 2025',
      status: 'active',
      statusLabel: 'Activo en tratamiento'
    },
    {
      name: 'Trastorno de Ansiedad Generalizada',
      probability: '72%',
      validated: '22 Ago 2025',
      status: 'monitoring',
      statusLabel: 'En seguimiento'
    }
  ];

  function goBack() {
    window.history.back();
  }
</script>

{#snippet header()}
  <div class="flex items-center gap-4 mb-8">
    <button
      onclick={goBack}
      class="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
    >
      <Icon name="chevron-left" size={24} color="#374151" />
    </button>
    <h1 class="text-3xl font-bold text-gray-900">Historial Clínico - {patient.name}</h1>
  </div>
{/snippet}

{#snippet patientCard()}
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <Card class="p-6">
      <p class="text-sm text-gray-500 mb-1">Edad</p>
      <p class="text-3xl font-bold text-gray-900">{patient.age} años</p>
    </Card>
    <Card class="p-6">
      <p class="text-sm text-gray-500 mb-1">Total Sesiones</p>
      <p class="text-3xl font-bold text-gray-900">{patient.totalSessions}</p>
    </Card>
    <Card class="p-6">
      <p class="text-sm text-gray-500 mb-1">Última Sesión</p>
      <p class="text-3xl font-bold text-gray-900">{patient.lastSession}</p>
    </Card>
  </div>
{/snippet}


{#snippet validatedDiagnostics()}
  <Card class="p-6">
    <div class="flex items-center gap-2 mb-6">
      <Icon name="clipboard-check" size={20} color="#3b82f6" />
      <h2 class="text-xl font-bold text-gray-900">Diagnósticos Validados</h2>
    </div>

    <div class="space-y-4">
      {#each diagnoses as diagnostics}
        <div class="bg-gray-50 rounded-lg p-5 border border-gray-200">
          <div class="flex items-start justify-between mb-3">
            <div class="flex-1">
              <h3 class="text-lg font-bold text-gray-900 mb-2">{diagnostics.name}</h3>
              <p class="text-sm text-gray-600">
                Probabilidad del modelo: {diagnostics.probability} • Validado por especialista
              </p>
            </div>
            <span class="text-xs text-gray-500 whitespace-nowrap">Validado: {diagnostics.validated}</span>
          </div>
          <div class="flex items-center gap-2">
            <Icon name="check" size={16} color={diagnostics.status === 'active' ? '#059669' : '#0284c7'} />
            <span class="text-sm font-medium {diagnostics.status === 'active' ? 'text-green-700' : 'text-blue-700'}">
              {diagnostics.statusLabel}
            </span>
          </div>
        </div>
      {/each}
    </div>
  </Card>
{/snippet}

<div class="max-w-6xl">
  {@render header()}
  {@render patientCard()}
  <ClinicalChart />
  {@render validatedDiagnostics()}
</div>
