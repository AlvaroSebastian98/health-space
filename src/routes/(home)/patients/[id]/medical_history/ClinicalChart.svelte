<script>
  import Card from '$lib/components/Card.svelte';
  import Icon from '$lib/components/Icon.svelte';

  const sessionData = [
    { session: 'S1', score: 65 },
    { session: 'S2', score: 58 },
    { session: 'S3', score: 52 },
    { session: 'S4', score: 48 },
    { session: 'S5', score: 40 }
  ];

  const maxScore = Math.max(...sessionData.map(d => d.score));

</script>

<Card class="p-6 mb-8">
  <div class="flex items-center gap-2 mb-6">
    <Icon name="trending-up" size={20} color="#3b82f6" />
    <h2 class="text-xl font-bold text-gray-900">Evolución Clínica</h2>
  </div>

  <!-- Chart -->
  <div class="relative h-64 mb-4">
    <!-- Y-axis labels -->
    <div class="absolute left-0 top-0 bottom-0 w-8 flex flex-col justify-between text-xs text-gray-500">
      <span>65</span>
      <span>58</span>
      <span>52</span>
      <span>48</span>
      <span>40</span>
    </div>

    <!-- Chart area -->
    <div class="absolute left-12 right-0 top-0 bottom-0">
      <svg class="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
        <!-- Grid lines -->
        {#each [0, 50, 100, 150, 200] as y}
          <line x1="0" y1={y} x2="500" y2={y} stroke="#e5e7eb" stroke-width="1" />
        {/each}

        <!-- Line chart -->
        <polyline
          points={sessionData.map((d, i) => `${(i * 125) + 62.5},${200 - ((d.score / maxScore) * 180)}`).join(' ')}
          fill="none"
          stroke="#3b82f6"
          stroke-width="3"
        />

        <!-- Data points -->
        {#each sessionData as d, i}
          <circle
            cx={(i * 125) + 62.5}
            cy={200 - ((d.score / maxScore) * 180)}
            r="6"
            fill="#3b82f6"
          />
        {/each}
      </svg>

      <!-- X-axis labels -->
      <div class="flex justify-around mt-2">
        {#each sessionData as d}
          <div class="text-center">
            <div class="text-sm font-medium text-gray-700">{d.score}</div>
            <div class="text-xs text-gray-500">{d.session}</div>
          </div>
        {/each}
      </div>
    </div>
  </div>

  <p class="text-sm text-[#6B7280] text-center mt-[60px]">
    Nivel de síntomas depresivos por sesión - La tendencia decreciente indica una evolución positiva en el tratamiento
  </p>
</Card>