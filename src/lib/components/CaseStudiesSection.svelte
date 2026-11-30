<script>
  import { Button, Input, Alert } from 'flowbite-svelte';
  import { SearchOutline, GithubSolid, ArrowUpRightFromSquareOutline } from 'flowbite-svelte-icons';

  let { portfolio } = $props();

  let activeFilter = $state('Semua Proyek');
  let searchQuery = $state('');

  const filteredRepos = $derived(
    portfolio.repos.filter((repo) => {
      const matchCat = activeFilter === 'Semua Proyek' || repo.category === activeFilter;
      const q = String(searchQuery ?? '').trim().toLowerCase();
      if (!q) return matchCat;
      const hay = `${repo.name} ${repo.client} ${repo.stack} ${repo.impact} ${repo.repo}`.toLowerCase();
      return matchCat && hay.includes(q);
    })
  );
</script>

<section id="portofolio" class="border-b border-line bg-paper py-16 sm:py-20 dark:border-navy-line dark:bg-navy">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <!-- Kepala Seksi Portofolio -->
    <div class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <div class="max-w-xl">
        <p class="font-mono text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-400">
          {portfolio.eyebrow}
        </p>
        <h2 class="mt-4 text-3xl font-bold leading-[1.16] tracking-tight text-ink dark:text-white">
          {portfolio.title}
        </h2>
      </div>

      <!-- Filter & Pencarian Proyek -->
      <div class="flex flex-wrap items-center gap-2">
        {#each portfolio.filters as filter}
          <Button
            size="xs"
            color={activeFilter === filter ? 'primary' : 'alternative'}
            onclick={() => (activeFilter = filter)}
            class="rounded-md font-semibold cursor-pointer"
          >
            {filter}
          </Button>
        {/each}

        <div class="w-56">
          <label for="portfolio-search" class="sr-only">{portfolio.searchPlaceholder}</label>
          <Input
            id="portfolio-search"
            type="text"
            size="sm"
            clearable={true}
            bind:value={searchQuery}
            placeholder={portfolio.searchPlaceholder}
            class="rounded-md"
          >
            {#snippet left()}
              <SearchOutline class="h-4 w-4 text-muted" />
            {/snippet}
          </Input>
        </div>
      </div>
    </div>

    <!-- Dokumentasi Perangkat Keras & Integrasi Lapangan -->
    <div class="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
      {#each portfolio.highlights as highlight}
        <article class="overflow-hidden rounded-md border border-line bg-surface dark:border-navy-line dark:bg-navy-card">
          <img
            src={highlight.image}
            alt={highlight.imageAlt}
            width="634"
            height="230"
            loading="lazy"
            class="aspect-[634/230] w-full object-cover"
          />
          <div class="p-6">
            <p class="font-mono text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-400">
              {highlight.eyebrow}
            </p>
            <h3 class="mt-2 text-lg font-bold leading-snug text-ink dark:text-white">
              {highlight.title}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-muted dark:text-navy-text">
              {highlight.description}
            </p>
          </div>
        </article>
      {/each}
    </div>

    <!-- Tabel Spesifikasi Repositori Proyek -->
    <div class="mt-12 overflow-hidden rounded-md border border-line bg-paper dark:border-navy-line dark:bg-navy">
      <div
        class="grid grid-cols-12 gap-5 border-b border-line bg-surface px-6 py-3.5 dark:border-navy-line dark:bg-navy-card"
      >
        <span class="col-span-4 font-mono text-[12px] font-bold uppercase tracking-wide text-ink dark:text-white">
          Proyek &amp; Instansi
        </span>
        <span class="col-span-3 font-mono text-[12px] font-bold uppercase tracking-wide text-ink dark:text-white">
          Arsitektur &amp; Stack
        </span>
        <span class="col-span-3 font-mono text-[12px] font-bold uppercase tracking-wide text-ink dark:text-white">
          Capaian Teknis Terukur
        </span>
        <span class="col-span-2 font-mono text-[12px] font-bold uppercase tracking-wide text-ink dark:text-white">
          Repositori Sumber
        </span>
      </div>

      {#if filteredRepos.length === 0}
        <div class="px-6 py-8">
          <Alert color="gray" border class="rounded-md">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <span class="text-sm">
                Tidak ada proyek yang cocok dengan kata kunci <strong>"{searchQuery}"</strong>.
              </span>
              <Button
                size="xs"
                color="alternative"
                class="rounded-md cursor-pointer"
                onclick={() => {
                  activeFilter = portfolio.filters[0];
                  searchQuery = '';
                }}
              >
                Atur ulang filter
              </Button>
            </div>
          </Alert>
        </div>
      {:else}
        <div class="divide-y divide-line-soft dark:divide-navy-line">
          {#each filteredRepos as repo}
            <div class="grid grid-cols-12 items-center gap-5 px-6 py-4">
              <div class="col-span-4">
                <h4 class="text-[15px] font-bold leading-snug text-ink dark:text-white">{repo.name}</h4>
                <p class="mt-0.5 text-[13px] leading-snug text-muted dark:text-navy-text">{repo.client}</p>
              </div>
              <p class="col-span-3 text-[13px] leading-relaxed text-muted dark:text-navy-text">{repo.stack}</p>
              <p class="col-span-3 text-sm leading-relaxed text-ink dark:text-white">{repo.impact}</p>
              <div class="col-span-2">
                <a
                  href={'https://github.com/' + repo.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 font-mono text-[13px] font-bold text-primary-700 underline underline-offset-4 hover:text-primary-600 dark:text-primary-400"
                >
                  <GithubSolid class="h-3.5 w-3.5" />
                  <span>{repo.repo}</span>
                  <ArrowUpRightFromSquareOutline class="h-3 w-3" />
                </a>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </div>
</section>
