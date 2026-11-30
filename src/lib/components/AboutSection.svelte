<script>
  let { about } = $props();
</script>

<!-- About Us + 2x2 Metrics + 6-Item Ecosystem Logo Strip -->
<section id="tentang" class="scroll-mt-24 bg-canvas pt-12 pb-8 lg:pt-20 lg:pb-14">
  <div class="mx-auto w-full max-w-[1440px] px-[18px] sm:px-8 lg:px-14">
    <!-- Split Row: About Copy (Left) + 2x2 Metrics Grid (Right) -->
    <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
      <div class="lg:max-w-[560px]">
        <h2 class="text-[26px] leading-[1.15] font-bold tracking-[-0.015em] text-ink lg:text-[38px]">
          {about.heading}
        </h2>
        <p class="mt-3.5 hidden text-[15.5px] leading-[1.65] text-muted sm:block lg:mt-[18px]">
          {about.body}
        </p>
        <p class="mt-3 text-[13.5px] leading-[1.55] text-muted sm:hidden">
          {about.bodyMobile}
        </p>
      </div>

      <!-- 2x2 Metrics Grid -->
      <div class="grid grid-cols-2 gap-4 lg:w-[536px] lg:shrink-0 lg:gap-x-14 lg:gap-y-7">
        {#each about.metrics as metric}
          <div
            class="flex flex-col gap-1 rounded-[12px] border border-line bg-white p-3.5 lg:gap-1.5 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0"
          >
            <span
              class="text-[26px] leading-[1.05] font-bold tracking-[-0.02em] text-ink sm:text-[36px] lg:text-[46px]"
            >
              {metric.value}
            </span>
            <span class="text-[12px] leading-[1.4] text-muted sm:text-[13.5px] lg:text-[14px]">
              {metric.label}
            </span>
          </div>
        {/each}
      </div>
    </div>

    <!-- 6-Item Ecosystem & Technology Logo Strip -->
    <div
      class="mt-8 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-line py-5 sm:grid-cols-3 lg:mt-14 lg:flex lg:items-center lg:justify-between lg:px-3 lg:py-[26px]"
    >
      {#each about.partners as partner}
        <div class="flex items-center gap-2.5">
          <img
            src={partner.icon}
            alt=""
            aria-hidden="true"
            width="20"
            height="20"
            class="h-5 w-5 shrink-0"
          />
          <span class="text-[13px] font-bold tracking-[-0.005em] text-ink lg:text-[14px]">
            {partner.label}
          </span>
        </div>
      {/each}
    </div>
  </div>
</section>
