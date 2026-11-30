<script>
  let { howWeWork } = $props();
</script>

<!-- Cara Kami Bekerja / How We Work -->
<section id="cara-kerja" class="scroll-mt-24 bg-canvas py-9 lg:py-14">
  <div class="mx-auto w-full max-w-[1440px] px-[18px] sm:px-8 lg:px-14">
    <!-- Section Header -->
    <div class="flex flex-col gap-2.5">
      <h2 class="text-[26px] leading-[1.15] font-bold tracking-[-0.015em] text-ink lg:text-[38px]">
        {howWeWork.heading}
      </h2>
      <p class="max-w-[460px] text-[14px] leading-[1.55] text-muted lg:text-[15px]">
        {howWeWork.subtitle}
      </p>
    </div>

    <!-- Split Body: Rounded Skyscraper Visual + Floating Circular Badge (Left) & 5-Step Timeline (Right) -->
    <div class="mt-7 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-start lg:gap-16">
      <!-- Left Architectural Visual + Floating Circular Badge (Desktop & Tablet) -->
      <div class="relative hidden w-full max-w-[460px] shrink-0 pt-7 pr-7 sm:block">
        <div class="overflow-hidden rounded-[22px] border border-line/60 bg-ink">
          <img
            src={howWeWork.visualImg}
            alt={howWeWork.visualAlt}
            loading="lazy"
            class="aspect-[430/480] w-full object-cover"
          />
        </div>

        <a
          href="#kontak"
          class="absolute top-0 right-0 flex h-[132px] w-[132px] items-center justify-center rounded-full bg-brand-blue p-3 text-center shadow-md transition-transform duration-200 hover:scale-[1.03] hover:bg-royal lg:h-[144px] lg:w-[144px]"
        >
          <span class="whitespace-pre-line text-[13px] leading-[1.25] font-bold text-white lg:text-[13.5px]">
            {howWeWork.badgeText}
          </span>
        </a>
      </div>

      <!-- Right 5-Step Vertical Engineering Timeline -->
      <ol class="flex-1 divide-y divide-line">
        {#each howWeWork.steps as step}
          <li class="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0 lg:gap-[18px] lg:py-[18px]">
            <div
              class="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-ink lg:h-[42px] lg:w-[42px]"
            >
              <img
                src={step.icon}
                alt=""
                aria-hidden="true"
                width="19"
                height="19"
                class="h-[17px] w-[17px] lg:h-[19px] lg:w-[19px]"
              />
            </div>

            <div class="flex-1">
              <h3 class="text-[15.5px] leading-[1.25] font-bold text-ink lg:text-[18px]">
                {step.title}
              </h3>
              <p class="mt-1.5 text-[13px] leading-[1.52] text-muted lg:text-[14px] lg:leading-[1.55]">
                {step.desc}
              </p>
            </div>
          </li>
        {/each}
      </ol>
    </div>
  </div>
</section>
