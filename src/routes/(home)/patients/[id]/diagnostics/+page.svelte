<svelte:head>
  <title>Diagnóstico Preliminar</title>
</svelte:head>

<script lang="ts">
  import Button from '$lib/components/Button.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Card from '$lib/components/Card.svelte';

  let { data } = $props();
  const patientId = data.patientId;

  // Mock data
  const patient = {
    name: 'María García',
    diagnostics: 'Trastorno Depresivo Mayor',
    probability: 87
  };

  const patterns = [
    'Estado de ánimo deprimido persistente durante la mayor parte del día',
    'Pérdida de interés o placer en actividades previamente disfrutadas',
    'Alteraciones del sueño (insomnio o hipersomnia)',
    'Fatiga o pérdida de energía de manera frecuente',
    'Sentimientos de culpa excesiva o inapropiada',
    'Dificultad para concentrarse o tomar decisiones'
  ];

  const recommendedTests = [
    { name: 'Inventario de Depresión de Beck (BDI-II)', duration: '15 min', link: '#' },
    { name: 'Escala de Hamilton para Depresión (HAM-D)', duration: '20 min', link: '#' },
    { name: 'Cuestionario de Salud del Paciente (PHQ-9)', duration: '10 min', link: '#' },
    { name: 'Escala de Depresión Geriátrica (GDS)', duration: '12 min', link: '#' }
  ];

  const clinicalExtracts = [
    {
      session: 3,
      date: '28 Sep 2025',
      text: 'La paciente reporta sentirse triste la mayor parte del día desde hace aproximadamente dos meses. Menciona dificultad para encontrar motivación en actividades que antes disfrutaba, como salir con amigos o practicar ejercicio. Expresa que todo le parece sin sentido ultimadamente.',
      highlights: ['sentirse triste la mayor parte del día', 'dificultad para encontrar motivación']
    },
    {
      session: 5,
      date: '10 Oct 2025',
      text: 'Presenta alteraciones significativas en el patrón de sueño con dificultad para conciliar el sueño y despertares nocturnos frecuentes. La paciente refiere sentirse cansada constantemente a pesar de dormir suficientes horas. Expresa sentimientos de culpa recurrentes relacionados con situaciones del pasado.',
      highlights: ['alteraciones significativas en el patrón de sueño', 'sentimientos de culpa']
    }
  ];

  function handleValidate() {
    console.log('Validating diagnostics...');
    window.location.href = `/patients/${patientId}/medical_history`;
  }

  function handleModify() {
    console.log('Modifying diagnostics...');
  }

  function handleReject() {
    console.log('Rejecting diagnostics...');
  }

  function highlightText(text: string, highlights: string[]) {
    let result = text;
    highlights.forEach(highlight => {
      const regex = new RegExp(highlight, 'gi');
      result = result.replace(regex, `<mark class="bg-yellow-200 px-1">$&</mark>`);
    });
    return result;
  }
</script>

{#snippet mainDiagnosticCard()}
  <Card class="p-6 mb-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200">
    <div class="flex items-start gap-6">
      <div class="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
        <Icon name="brain" size={32} color="white" />
      </div>
      <div class="flex-1">
        <h2 class="text-2xl font-bold text-gray-900 mb-3">{patient.diagnostics}</h2>
        <div class="flex items-center gap-4 mb-4">
          <span class="text-sm font-medium text-gray-600">Probabilidad:</span>
          <div class="flex items-center gap-3 flex-1">
            <span class="text-3xl font-bold text-blue-600">{patient.probability}%</span>
            <div class="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden max-w-md">
              <div
                class="h-full bg-blue-600 rounded-full transition-all"
                style="width: {patient.probability}%"
              ></div>
            </div>
          </div>
        </div>
        <p class="text-sm text-gray-600">
          Basado en el análisis de las notas clínicas y los patrones identificados en las últimas 5 sesiones mediante procesamiento de lenguaje natural (NLP) y algoritmos de clasificación.
        </p>
      </div>
    </div>
  </Card>
{/snippet}

{#snippet identifiedPatterns()}
  <Card class="p-6">
    <div class="flex items-center gap-2 mb-4">
      <Icon name="check" size={20} color="#3b82f6" />
      <h3 class="text-lg font-bold text-gray-900">Patrones Identificados</h3>
    </div>
    <ul class="space-y-3">
      {#each patterns as pattern}
        <li class="flex items-start gap-2">
          <div class="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
          <span class="text-sm text-gray-700">{pattern}</span>
        </li>
      {/each}
    </ul>
  </Card>
{/snippet}

{#snippet recommendedTestList()}
  <Card class="p-6">
    <div class="flex items-center gap-2 mb-4">
      <Icon name="clipboard-check" size={20} color="#3b82f6" />
      <h3 class="text-lg font-bold text-gray-900">Pruebas Recomendadas</h3>
    </div>
    <div class="space-y-3">
      {#each recommendedTests as test}
        <div class="bg-gray-50 rounded-lg p-4">
          <div class="flex items-start justify-between gap-4">
            <div class="flex-1">
              <p class="font-semibold text-gray-900 text-sm mb-1">{test.name}</p>
              <a href={test.link} class="text-blue-600 hover:text-blue-700 text-sm font-medium inline-flex items-center gap-1">
                Aplicar prueba
                <Icon name="arrow-right" size={16} />
              </a>
            </div>
            <span class="text-xs text-gray-500 whitespace-nowrap">{test.duration}</span>
          </div>
        </div>
      {/each}
    </div>
  </Card>
{/snippet}

{#snippet justification()}
  <Card class="p-6 mb-6">
    <h3 class="text-lg font-bold text-gray-900 mb-4">Justificación del Diagnóstico</h3>
    <p class="text-sm text-gray-700 mb-6 leading-relaxed">
      El análisis mediante procesamiento de lenguaje natural (NLP) de las notas clínicas reveló múltiples indicadores consistentes con los criterios diagnósticos del DSM-5 para Trastorno Depresivo Mayor. Los algoritmos de clasificación (Random Forest y XGBoost) identificaron patrones significativos en el lenguaje utilizado durante las sesiones.
    </p>

    <div class="space-y-4">
      {#each clinicalExtracts as extract}
        <div class="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p class="text-xs font-semibold text-amber-900 mb-2">
            Extracto de Nota Clínica - Sesión {extract.session} ({extract.date}):
          </p>
          <p class="text-sm text-gray-800 leading-relaxed">
            {@html highlightText(extract.text, extract.highlights)}
          </p>
        </div>
      {/each}
    </div>
  </Card>
{/snippet}

<div class="max-w-6xl">
  <h1 class="text-3xl font-bold text-gray-900 mb-8">Diagnóstico Preliminar - {patient.name}</h1>

  {@render mainDiagnosticCard()}

  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
    {@render identifiedPatterns()}
    {@render recommendedTestList()}
  </div>

  {@render justification()}

  <div class="flex gap-4">
    <Button variant="success" size="lg" onclick={handleValidate} class="flex-1">
      <Icon name="check" size={20} color="white" />
      Validar Diagnóstico
    </Button>
    <Button variant="warning" size="lg" onclick={handleModify} class="flex-1">
      Modificar Diagnóstico
    </Button>
    <Button variant="secondary" size="lg" onclick={handleReject}>
      Rechazar
    </Button>
  </div>
</div>
