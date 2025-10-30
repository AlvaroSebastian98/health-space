<svelte:head>
  <title>Registrar Sesión Clínica</title>
</svelte:head>

<script lang="ts">
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Card from '$lib/components/Card.svelte';
  import Select from '$lib/components/Select.svelte';
  import Input from '$lib/components/Input.svelte';
  import Textarea from '$lib/components/Textarea.svelte';

  let selectedPatient = $state('');
  let sessionDate = $state('10/11/2025');
  let duration = $state('60');
  let clinicalNotes = $state('');

  const patients = [
    { value: '1', label: 'María García - 28 años' },
    { value: '2', label: 'Carlos Rodríguez - 35 años' },
    { value: '3', label: 'Ana Martínez - 42 años' }
  ];

  const exampleText = `Ejemplo:
    - Estado emocional del paciente
    - Síntomas observados
    - Temas discutidos en la sesión
    - Observaciones relevantes
    - Evolución desde la última sesión`;

  function handleSave() {
    console.log('Guardando sesión...');
    window.location.href = `/patients/${selectedPatient}/diagnostics`;
  }

  function handleCancel() {
    window.location.href = '/';
  }
</script>

{#snippet patientSelection()}
  <div>
    <label for="patient-select" class="block text-sm font-medium text-gray-700 mb-2">
      Seleccionar Paciente
    </label>
    <div id="patient-select">
      <Select
        options={patients}
        bind:value={selectedPatient}
        placeholder="Seleccione un paciente..."
      />
    </div>
  </div>
{/snippet}

{#snippet dateAndDuration()}
  <div class="grid grid-cols-2 gap-6">
    <div>
      <label for="session-date" class="block text-sm font-medium text-gray-700 mb-2">
        Fecha de Sesión
      </label>
      <Input type="date" name="session-date" bind:value={sessionDate} />
    </div>
    <div>
      <label for="duration" class="block text-sm font-medium text-gray-700 mb-2">
        Duración (minutos)
      </label>
      <Input type="text" name="duration" bind:value={duration} />
    </div>
  </div>
{/snippet}

{#snippet clinicalNotesInput()}
  <div>
    <label for="clinical-notes" class="block text-sm font-medium text-gray-700 mb-2">
      Notas Clínicas
    </label>
    <div id="clinical-notes">
      <Textarea
        bind:value={clinicalNotes}
        rows={10}
        placeholder="Escriba las observaciones de la sesión clínica aquí... {exampleText}"
      />
    </div>
  </div>
{/snippet}

<div class="max-w-5xl">
  <h1 class="text-3xl font-bold text-gray-900 mb-8">Registrar Sesión Clínica</h1>

  <Card class="p-8">
    <div class="space-y-6">
      {@render patientSelection()}
      {@render dateAndDuration()}
      {@render clinicalNotesInput()}

      <!-- Info -->
      <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <p class="text-sm text-gray-600">
          El sistema analizará automáticamente estas notas para identificar patrones y síntomas relevantes mediante procesamiento de lenguaje natural (NLP).
        </p>
      </div>

      <!-- Recommendation -->
      <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p class="text-sm font-medium text-blue-900 mb-1">Recomendación:</p>
        <p class="text-sm text-blue-800">
          Sea lo más descriptivo posible en sus notas. El modelo de IA analizará el texto para detectar indicadores de trastornos mentales como depresión, ansiedad, trastorno bipolar, entre otros. Incluya detalles sobre el estado de ánimo, patrones de pensamiento, comportamientos y cualquier síntoma relevante observado durante la sesión.
        </p>
      </div>

      <!-- Actions -->
      <div class="flex gap-4 pt-4">
        <Button variant="primary" size="lg" onclick={handleSave} class="flex-1">
          <Icon name="brain" size={20} color="white" />
          Guardar y Analizar con IA
        </Button>
        <Button variant="secondary" size="lg" onclick={handleCancel}>
          Cancelar
        </Button>
      </div>
    </div>
  </Card>
</div>
