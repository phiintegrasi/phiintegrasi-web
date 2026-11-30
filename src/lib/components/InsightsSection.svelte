<script>
  import { GithubSolid, ArrowUpRightFromSquareOutline } from 'flowbite-svelte-icons';

  let { insights } = $props();
</script>

<section id="wawasan" class="border-b border-line bg-surface py-16 sm:py-20 dark:border-navy-line dark:bg-navy-card/40">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
      <!-- Catatan Utama: KTP OCR On-Premise -->
      <article class="rounded-md border border-line bg-paper p-7 sm:p-8 dark:border-navy-line dark:bg-navy lg:col-span-7">
        <p class="font-mono text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-400">
          {insights.featured.eyebrow}
        </p>
        <h2 class="mt-3 text-2xl font-bold leading-[1.26] text-ink dark:text-white">
          {insights.featured.title}
        </h2>
        <p class="mt-3 text-[15px] leading-relaxed text-muted dark:text-navy-text">
          {insights.featured.description}
        </p>
        <a
          href={insights.featured.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-primary-700 underline underline-offset-4 hover:text-primary-600 dark:text-primary-400"
        >
          {insights.featured.link}
          <ArrowUpRightFromSquareOutline class="h-3.5 w-3.5" />
        </a>
      </article>

      <!-- Daftar Catatan Arsitektur -->
      <div class="space-y-5 lg:col-span-5">
        {#each insights.notes as note}
          <article class="rounded-md border border-line bg-paper p-6 dark:border-navy-line dark:bg-navy">
            <p class="font-mono text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-400">
              {note.eyebrow}
            </p>
            <h3 class="mt-2 text-[17px] font-bold leading-snug text-ink dark:text-white">{note.title}</h3>
            <a
              href={note.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="mt-3 inline-flex items-center gap-1.5 font-mono text-[13px] font-bold text-muted underline underline-offset-4 hover:text-primary-700 dark:text-navy-text dark:hover:text-primary-300"
            >
              <GithubSolid class="h-3.5 w-3.5" />
              {note.repo}
            </a>
          </article>
        {/each}
      </div>
    </div>
  </div>
</section>
