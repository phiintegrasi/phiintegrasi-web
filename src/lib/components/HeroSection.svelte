<script>
  let { hero, scrollY = 0, viewportH = 900, reducedMotion = false } = $props();

  const clampedHeroScroll = $derived(
    reducedMotion ? 0 : Math.min(Math.max(scrollY, 0), viewportH * 1.1)
  );
  const copyOffset = $derived(clampedHeroScroll * 0.16);
  const copyOpacity = $derived(
    reducedMotion ? 1 : Math.max(0.12, 1 - clampedHeroScroll / (viewportH * 0.85))
  );
</script>

<!-- Full-Bleed 100svh Hero Window Over the Continuous Parallax Backdrop -->
<section
  aria-label="Hero"
  class="relative z-10 flex min-h-[100svh] w-full items-center overflow-hidden"
>
  <!-- Subtle left-side contrast gradient over shared parallax canvas -->
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/65 via-ink/25 to-transparent"
  ></div>

  <!-- Foreground Hero Copy & Clean Actions -->
  <div class="relative z-10 mx-auto w-full max-w-[1440px] px-[18px] pt-24 pb-20 sm:px-8 lg:px-14 lg:pt-28 lg:pb-24">
    <div
      style="transform: translate3d(0, {copyOffset}px, 0); opacity: {copyOpacity};"
      class="flex max-w-[660px] flex-col items-start gap-5 will-change-transform sm:gap-6"
    >
      <h1
        class="hidden whitespace-pre-line text-[48px] leading-[1.07] font-bold tracking-[-0.02em] text-white sm:block lg:text-[64px]"
      >
        {hero.headline}
      </h1>
      <h1
        class="whitespace-pre-line text-[36px] leading-[1.1] font-bold tracking-[-0.015em] text-white sm:hidden"
      >
        {hero.headlineMobile}
      </h1>

      <p class="hidden max-w-[600px] text-[17px] leading-[1.58] text-ice-light sm:block lg:text-[18px]">
        {hero.subtitle}
      </p>
      <p class="max-w-[330px] text-[15px] leading-[1.54] text-ice-light sm:hidden">
        {hero.subtitleMobile}
      </p>

      <div class="mt-1 flex flex-wrap items-center gap-3.5">
        <a
          href={hero.ctaHref}
          class="inline-flex h-[46px] items-center justify-center rounded-full bg-white px-7 text-[14px] font-bold text-ink shadow-md transition-all duration-150 hover:bg-ice-light active:scale-[0.99] lg:h-[50px] lg:px-9 lg:text-[15px]"
        >
          {hero.cta}
        </a>

        <a
          href={hero.secondaryHref}
          class="inline-flex h-[46px] items-center justify-center rounded-full border border-white/30 bg-ink/35 px-6 text-[14px] font-bold text-white backdrop-blur-xs transition-colors hover:border-ice hover:bg-ink/60 lg:h-[50px] lg:px-7 lg:text-[15px]"
        >
          {hero.secondaryCta}
        </a>
      </div>
    </div>
  </div>
</section>
