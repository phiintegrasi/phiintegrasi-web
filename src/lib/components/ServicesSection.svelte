<script>
  import { Card, Modal } from 'flowbite-svelte';

  let { services, onSelectServiceScope } = $props();

  let modalOpen = $state(false);
  let activeCode = $state('NET');

  const activeCard = $derived(
    services.cards.find((c) => c.code === activeCode && !c.isCustom) ?? services.cards[1]
  );

  function openServiceDetail(card) {
    activeCode = card.code;
    modalOpen = true;
  }

  function jumpToConsult(scopeValue) {
    modalOpen = false;
    onSelectServiceScope?.(scopeValue);
    const el = document.getElementById('kontak');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
</script>

<!-- Layanan Kami / Our Services (5 Centered Flowbite Service Cards) -->
<section id="layanan" class="scroll-mt-24 bg-canvas py-9 lg:py-14">
  <div class="mx-auto w-full max-w-[1440px] px-[18px] sm:px-8 lg:px-14">
    <!-- Centered Section Header -->
    <div class="mx-auto flex max-w-[780px] flex-col items-center text-center">
      <p class="text-[11.5px] leading-[1.2] font-bold tracking-[0.09em] text-brand-blue uppercase">
        {services.eyebrow}
      </p>
      <h2
        class="mt-2.5 hidden text-[34px] leading-[1.15] font-bold tracking-[-0.015em] text-ink sm:block lg:text-[38px]"
      >
        {services.title}
      </h2>
      <h2
        class="mt-2 text-[26px] leading-[1.18] font-bold tracking-[-0.015em] text-ink sm:hidden"
      >
        {services.titleMobile}
      </h2>
      <p class="mt-2.5 max-w-[660px] text-[14px] leading-[1.55] text-muted lg:text-[15.5px]">
        {services.subtitle}
      </p>
    </div>

    <!-- 5 Centered Flowbite Cards Row -->
    <div class="mt-7 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5">
      {#each services.cards as card}
        {@const isCustom = !!card.isCustom}
        <Card
          size="xl"
          shadow="xs"
          class="flex h-full flex-col items-center justify-between rounded-[16px] px-5 pt-[26px] pb-6 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md {isCustom
            ? '!border-dark-line !bg-dark-bg'
            : '!border-line !bg-white'}"
        >
          <div class="flex w-full flex-col items-center gap-3">
            <!-- Centered 52x52 Icon Badge -->
            <div
              class="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] border {isCustom
                ? 'border-dark-line bg-dark-card'
                : 'border-line-soft bg-icon-bg'}"
            >
              <img
                src={card.icon}
                alt=""
                aria-hidden="true"
                width="25"
                height="25"
                class="h-[25px] w-[25px]"
              />
            </div>

            <!-- Centered Service Title -->
            <h3
              class="leading-[1.26] font-bold tracking-[-0.006em] {isCustom
                ? 'text-[17px] text-white'
                : 'text-[18px] text-ink'}"
            >
              {card.title}
            </h3>

            <!-- Centered Short Description -->
            <p
              class="text-[13px] leading-[1.52] {isCustom ? 'text-ice-light' : 'text-muted'}"
            >
              {card.shortDesc}
            </p>
          </div>

          <!-- Centered Flowbite Pill CTA Button -->
          {#if isCustom}
            <button
              type="button"
              onclick={() => jumpToConsult(card.scopeValue)}
              class="mt-5 inline-flex h-[38px] cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-cyan px-4 text-[12.5px] font-bold text-ink transition-colors hover:bg-ice focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{card.ctaLabel}</span>
              <img
                src="/icons/arrow-right-navy.svg"
                alt=""
                aria-hidden="true"
                width="14"
                height="14"
                class="h-3.5 w-3.5"
              />
            </button>
          {:else}
            <button
              type="button"
              onclick={() => openServiceDetail(card)}
              class="mt-5 inline-flex h-[38px] cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-blue px-4 text-[12.5px] font-bold text-white transition-colors hover:bg-royal focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <span>{services.cardCta}</span>
              <img
                src="/icons/arrow-right-white.svg"
                alt=""
                aria-hidden="true"
                width="14"
                height="14"
                class="h-3.5 w-3.5"
              />
            </button>
          {/if}
        </Card>
      {/each}
    </div>
  </div>

  <!-- Flowbite Service Detail Modal -->
  {#if activeCard}
    <Modal
      bind:open={modalOpen}
      size="md"
      outsideclose={true}
      dismissable={false}
      class="!max-w-[580px] !rounded-[20px] !border !border-line !bg-white !p-0 text-ink shadow-xl"
      classes={{
        header: '!border-b !border-line !px-6 !py-4 sm:!px-8',
        body: '!space-y-4 !px-6 !py-6 sm:!px-8',
        footer: '!border-t !border-line !px-6 !py-4 sm:!px-8'
      }}
    >
      {#snippet header()}
        <div class="flex w-full items-center justify-between gap-3">
          <p class="text-[11px] font-bold tracking-[0.08em] text-brand-blue uppercase">
            {services.modalEyebrow}
          </p>
          <button
            type="button"
            onclick={() => (modalOpen = false)}
            class="inline-flex h-[32px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface px-3.5 text-[12px] font-bold text-ink transition-colors hover:bg-line-soft"
          >
            {services.modalClose}
          </button>
        </div>
      {/snippet}

      <div class="flex items-center gap-3.5">
        <div
          class="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-line-soft bg-icon-bg"
        >
          <img src={activeCard.icon} alt="" aria-hidden="true" class="h-6 w-6" />
        </div>
        <h3 class="text-[20px] leading-[1.24] font-bold text-ink sm:text-[22px]">
          {activeCard.detailTitle}
        </h3>
      </div>

      <p class="text-[14.5px] leading-[1.62] text-muted">
        {activeCard.desc}
      </p>

      {#if activeCard.deliverables}
        <div class="rounded-[12px] border border-line-soft bg-canvas px-4 py-3 text-[13.5px] leading-[1.55] text-ink">
          {activeCard.deliverables}
        </div>
      {/if}

      <div class="pt-1">
        <p class="text-[12.5px] font-bold text-ink">
          {services.modalStackHeading}
        </p>
        <div class="mt-2.5 flex flex-wrap gap-2">
          {#each activeCard.chips as chip}
            <span
              class="inline-flex h-[30px] items-center rounded-full border border-line-soft bg-icon-bg px-3 text-[12px] font-bold text-brand-blue"
            >
              {chip}
            </span>
          {/each}
        </div>
      </div>

      {#snippet footer()}
        <div class="flex w-full items-center justify-between gap-3">
          <!-- Quick service switcher inside modal -->
          <div class="flex items-center gap-1.5">
            {#each services.cards.filter((c) => !c.isCustom) as tabCard}
              <button
                type="button"
                onclick={() => (activeCode = tabCard.code)}
                class="h-7 cursor-pointer rounded-full px-2.5 text-[11px] font-bold transition-colors {activeCode ===
                tabCard.code
                  ? 'bg-ink text-white'
                  : 'bg-surface text-muted hover:text-ink'}"
              >
                {tabCard.code}
              </button>
            {/each}
          </div>

          <button
            type="button"
            onclick={() => jumpToConsult(activeCard.scopeValue)}
            class="inline-flex h-[40px] cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-blue px-5 text-[13px] font-bold text-white transition-colors hover:bg-royal"
          >
            <span>{services.modalConsultCta}</span>
            <img src="/icons/arrow-right-white.svg" alt="" aria-hidden="true" class="h-3.5 w-3.5" />
          </button>
        </div>
      {/snippet}
    </Modal>
  {/if}
</section>
