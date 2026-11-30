<script>
  let { methodology } = $props();
</script>

<section id="metodologi" class="border-b border-line bg-paper py-16 sm:py-20 dark:border-navy-line dark:bg-navy">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl">
      <p class="font-mono text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-400">
        {methodology.eyebrow}
      </p>
      <h2 class="mt-4 text-3xl font-bold leading-[1.16] tracking-tight text-ink dark:text-white">
        {methodology.title}
      </h2>
    </div>

    <!-- Matriks Tahapan Implementasi -->
    <div class="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
      {#each methodology.phases as phase}
        <div class="border-t-2 border-primary-600 pt-4">
          <p class="font-mono text-[12.5px] font-bold uppercase tracking-wide text-primary-700 dark:text-primary-400">
            {phase.stage} &middot; {phase.duration}
          </p>
          <h3 class="mt-2.5 text-[16.5px] font-bold leading-snug text-ink dark:text-white">{phase.name}</h3>
          <p class="mt-2.5 text-sm leading-relaxed text-muted dark:text-navy-text">{phase.summary}</p>
          <p class="mt-3 text-[12.5px] font-bold leading-relaxed text-ink dark:text-white">{phase.deliverable}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
