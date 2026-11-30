<script>
  let { capabilities } = $props();
</script>

<section id="kapabilitas" class="border-b border-line bg-paper py-16 sm:py-20 dark:border-navy-line dark:bg-navy">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
      <!-- Pengantar Kapabilitas -->
      <div class="lg:col-span-4">
        <p class="font-mono text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-400">
          {capabilities.eyebrow}
        </p>
        <h2 class="mt-4 text-3xl font-bold leading-[1.16] tracking-tight text-ink dark:text-white">
          {capabilities.title}
        </h2>
        <p class="mt-4 text-base leading-relaxed text-muted dark:text-navy-text">
          {capabilities.description}
        </p>
      </div>

      <!-- Daftar Domain Spesifikasi Layanan -->
      <div class="lg:col-span-8">
        <div class="divide-y divide-line border-y border-line dark:divide-navy-line dark:border-navy-line">
          {#each capabilities.domains as domain}
            <div class="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:gap-7">
              <div class="md:col-span-3">
                <span class="text-[13.5px] font-bold leading-snug text-primary-700 dark:text-primary-400">
                  {domain.tag}
                </span>
              </div>
              <div class="md:col-span-9">
                <h3 class="text-xl font-bold leading-snug text-ink dark:text-white">{domain.title}</h3>
                <p class="mt-2 text-[15px] leading-relaxed text-muted dark:text-navy-text">
                  {domain.description}
                </p>
                <p class="mt-3 text-[13px] font-bold leading-relaxed text-primary-700 dark:text-primary-400">
                  {domain.specs}
                </p>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
