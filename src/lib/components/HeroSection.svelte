<script>
  import { Button } from 'flowbite-svelte';
  import { ArrowRightOutline } from 'flowbite-svelte-icons';

  let { hero, brand } = $props();
</script>

<section id="home" class="border-b border-line bg-paper dark:border-navy-line dark:bg-navy">
  <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
    <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <!-- Kolom Narasi Hero -->
      <div class="lg:col-span-5">
        <p class="font-mono text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-400">
          {hero.eyebrow}
        </p>

        <h1
          class="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.6rem] lg:leading-[1.05] dark:text-white"
        >
          {hero.headline}
        </h1>

        <p class="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[17px] sm:leading-8 dark:text-navy-text">
          {hero.subheadline}
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-5">
          <Button
            color="primary"
            size="md"
            href="#kontak"
            class="rounded-md font-semibold cursor-pointer"
          >
            {hero.primaryCtaText}
            <ArrowRightOutline class="ms-2 h-4 w-4" />
          </Button>

          <a
            href={brand.githubOrgUrl || 'https://github.com/phiintegrasi'}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-[15px] font-bold text-ink underline decoration-line underline-offset-4 hover:text-primary-700 dark:text-white dark:hover:text-primary-300"
          >
            {hero.secondaryCtaText}
          </a>
        </div>

        <!-- Ringkasan Bukti Teknis -->
        <dl class="mt-10 grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-3 dark:border-navy-line">
          {#each hero.evidence as ev}
            <div>
              <dt class="text-[15px] font-bold leading-snug text-ink dark:text-white">{ev.value}</dt>
              <dd class="mt-1 text-[13px] leading-snug text-muted dark:text-navy-text">{ev.note}</dd>
            </div>
          {/each}
        </dl>
      </div>

      <!-- Kolom Ilustrasi Topologi Isometrik -->
      <div class="lg:col-span-7">
        <figure>
          <img
            src={hero.topologySrc}
            alt="Ilustrasi isometrik topologi infrastruktur TI terpadu"
            width="1005"
            height="540"
            fetchpriority="high"
            class="aspect-[1005/540] w-full rounded-sm"
          />
          <figcaption
            class="mt-3 border-t border-line pt-3 text-[13px] leading-relaxed text-muted dark:border-navy-line dark:text-navy-text"
          >
            {hero.topologyCaption}
          </figcaption>
        </figure>
      </div>
    </div>
  </div>
</section>
