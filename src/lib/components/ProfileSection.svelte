<script>
  let { brand, profile } = $props();
</script>

<section id="profil" class="border-b border-line bg-paper py-16 sm:py-20 dark:border-navy-line dark:bg-navy">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
      <!-- Kolom HAKI & Riset -->
      <div class="lg:col-span-6">
        <p class="font-mono text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-400">
          {profile.hakiEyebrow}
        </p>
        <h2 class="mt-4 text-3xl font-bold leading-[1.18] tracking-tight text-ink dark:text-white">
          {profile.hakiTitle}
        </h2>
        <p class="mt-4 text-[15px] leading-relaxed text-muted dark:text-navy-text">
          {profile.hakiDescription}
        </p>

        <div class="mt-8 space-y-4">
          {#each profile.haki as item}
            <div class="border-l-[3px] border-primary-600 bg-surface py-3.5 pl-5 pr-4 dark:bg-navy-card">
              <p class="font-mono text-[12px] font-bold uppercase tracking-wide text-primary-700 dark:text-primary-400">
                {item.badge}
              </p>
              <h3 class="mt-1 text-base font-bold leading-snug text-ink dark:text-white">{item.title}</h3>
              <p class="mt-1 text-[13px] leading-snug text-muted dark:text-navy-text">{item.meta}</p>
            </div>
          {/each}
        </div>
      </div>

      <!-- Kolom Tim Inti -->
      <div class="lg:col-span-6">
        <p class="font-mono text-xs font-bold uppercase tracking-wider text-ink dark:text-white">
          {profile.teamEyebrow}
        </p>

        <div class="mt-6 space-y-4">
          {#each profile.team as member}
            <article class="flex gap-4 rounded-md border border-line bg-paper p-5 dark:border-navy-line dark:bg-navy">
              <div
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-primary-100 font-mono text-[13px] font-bold tracking-wide text-primary-700 dark:bg-primary-950 dark:text-primary-300"
              >
                {member.initials}
              </div>
              <div>
                <h3 class="text-[17px] font-bold leading-snug text-ink dark:text-white">{member.name}</h3>
                <p class="mt-1 text-[13px] font-bold leading-snug text-primary-700 dark:text-primary-400">
                  {member.role}
                </p>
                <p class="mt-2 text-sm leading-relaxed text-muted dark:text-navy-text">{member.bio}</p>
              </div>
            </article>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
