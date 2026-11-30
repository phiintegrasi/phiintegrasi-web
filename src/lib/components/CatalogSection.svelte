<script>
  import { Modal } from 'flowbite-svelte';

  let { catalog, repoModal } = $props();

  let startIdx = $state(0);
  let specModalOpen = $state(false);
  let activeSpecId = $state('fit-eoffice');

  const totalItems = $derived(catalog.items.length);

  // Desktop displays 3 items cleanly; Prev/Next rotates across all items
  const visibleItems = $derived.by(() => {
    const out = [];
    const count = Math.min(3, totalItems);
    for (let i = 0; i < count; i++) {
      out.push(catalog.items[(startIdx + i) % totalItems]);
    }
    return out;
  });

  const activeSpec = $derived(
    repoModal.specs.find((s) => s.id === activeSpecId) ?? repoModal.specs[0]
  );

  function prevSlide() {
    startIdx = (startIdx - 1 + totalItems) % totalItems;
  }

  function nextSlide() {
    startIdx = (startIdx + 1) % totalItems;
  }

  function openSpecModal(specId = 'fit-eoffice') {
    activeSpecId = specId;
    specModalOpen = true;
  }

  function jumpToContact() {
    specModalOpen = false;
    const el = document.getElementById('kontak');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
</script>

<!-- Katalog Portofolio / Project Catalog (Pinterest Split Layout) -->
<section id="portofolio" class="scroll-mt-24 bg-canvas py-9 lg:py-14">
  <div class="mx-auto w-full max-w-[1440px] px-[18px] sm:px-8 lg:px-14">
    <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
      <!-- Left Intro Column -->
      <div class="flex flex-col items-start lg:w-[270px] lg:shrink-0 lg:pt-2">
        <h2
          class="hidden whitespace-pre-line text-[34px] leading-[1.12] font-bold tracking-[-0.015em] text-ink sm:block lg:text-[38px]"
        >
          {catalog.heading}
        </h2>
        <h2
          class="text-[26px] leading-[1.15] font-bold tracking-[-0.015em] text-ink sm:hidden"
        >
          {catalog.headingMobile}
        </h2>

        <p class="mt-3 text-[14px] leading-[1.6] text-muted lg:mt-4">
          {catalog.subtitle}
        </p>

        <button
          type="button"
          onclick={() => openSpecModal('fit-eoffice')}
          class="mt-4 inline-flex cursor-pointer items-center text-[13.5px] font-bold text-brand-blue transition-colors hover:text-royal focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded lg:mt-5"
        >
          {catalog.repoLink}
        </button>
      </div>

      <!-- Right 3-Column Portrait Showcase + Carousel Controls -->
      <div class="flex flex-1 flex-col gap-5">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {#each visibleItems as item (item.specId)}
            <button
              type="button"
              onclick={() => openSpecModal(item.specId)}
              class="group flex cursor-pointer flex-col items-start text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-[18px]"
            >
              <div
                class="h-[220px] w-full overflow-hidden rounded-[16px] border border-line/60 bg-ink sm:h-auto sm:aspect-[332/390] lg:rounded-[18px]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <h3
                class="mt-3 text-[16px] leading-[1.25] font-bold text-ink transition-colors group-hover:text-brand-blue lg:text-[17px]"
              >
                {item.title}
              </h3>
              <p class="mt-1 text-[13px] text-muted">
                {item.meta}
              </p>
            </button>
          {/each}
        </div>

        <!-- Bottom-Right Circular Prev / Next Carousel Controls -->
        <div class="flex items-center justify-between pt-1">
          <div class="flex items-center gap-1">
            {#each catalog.items as dotItem, idx}
              <button
                type="button"
                aria-label={dotItem.title}
                onclick={() => (startIdx = idx)}
                class="group flex h-7 min-w-6 cursor-pointer items-center justify-center px-1"
              >
                <span
                  class="block h-1.5 rounded-full transition-all {idx === startIdx
                    ? 'w-6 bg-brand-blue'
                    : 'w-2 bg-line group-hover:bg-subtle'}"
                ></span>
              </button>
            {/each}
          </div>

          <div class="flex items-center gap-2.5">
            <button
              type="button"
              onclick={prevSlide}
              aria-label={catalog.prevAria}
              class="flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full border border-line bg-white transition-colors hover:bg-surface"
            >
              <img
                src="/icons/chevron-left-navy.svg"
                alt=""
                aria-hidden="true"
                width="16"
                height="16"
                class="h-4 w-4"
              />
            </button>
            <button
              type="button"
              onclick={nextSlide}
              aria-label={catalog.nextAria}
              class="flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full bg-ink transition-colors hover:bg-royal"
            >
              <img
                src="/icons/chevron-right-white.svg"
                alt=""
                aria-hidden="true"
                width="16"
                height="16"
                class="h-4 w-4"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Flowbite Repository Specification Modal -->
  {#if activeSpec}
    <Modal
      bind:open={specModalOpen}
      size="lg"
      outsideclose={true}
      dismissable={false}
      class="!max-w-[660px] !rounded-[20px] !border !border-line !bg-white !p-0 text-ink shadow-xl"
      classes={{
        header: '!border-b !border-line !px-6 !py-4 sm:!px-8',
        body: '!space-y-4 !px-6 !py-6 sm:!px-8',
        footer: '!border-t !border-line !px-6 !py-4 sm:!px-8'
      }}
    >
      {#snippet header()}
        <div class="flex w-full items-center justify-between gap-3">
          <p class="text-[11px] font-bold tracking-[0.08em] text-brand-blue uppercase">
            {activeSpec.eyebrow}
          </p>
          <button
            type="button"
            onclick={() => (specModalOpen = false)}
            class="inline-flex h-[32px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface px-3.5 text-[12px] font-bold text-ink transition-colors hover:bg-line-soft"
          >
            {repoModal.closeLabel}
          </button>
        </div>
      {/snippet}

      <!-- Project Selector Pills -->
      <div class="flex flex-wrap gap-1.5 pb-1">
        {#each repoModal.specs as specOption}
          <button
            type="button"
            onclick={() => (activeSpecId = specOption.id)}
            class="cursor-pointer rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-colors {activeSpecId ===
            specOption.id
              ? 'bg-ink text-white'
              : 'border border-line-soft bg-surface text-muted hover:text-ink'}"
          >
            {specOption.shortTab}
          </button>
        {/each}
      </div>

      <h3 class="text-[21px] leading-[1.24] font-bold text-ink sm:text-[24px]">
        {activeSpec.title}
      </h3>

      <div>
        <h4 class="text-[13.5px] font-bold text-ink">
          {repoModal.challengeHeading}
        </h4>
        <p class="mt-1.5 text-[14px] leading-[1.6] text-muted">
          {activeSpec.challengeBody}
        </p>
      </div>

      <div>
        <h4 class="text-[13.5px] font-bold text-ink">
          {repoModal.solutionHeading}
        </h4>
        <p class="mt-1.5 text-[14px] leading-[1.6] text-muted">
          {activeSpec.solutionBody}
        </p>
      </div>

      <div
        class="rounded-[10px] border border-line-soft bg-surface px-3.5 py-2.5 text-[12.5px] font-bold text-brand-blue"
      >
        {activeSpec.stack}
      </div>

      {#snippet footer()}
        <div class="flex w-full flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onclick={jumpToContact}
            class="inline-flex h-[40px] cursor-pointer items-center justify-center rounded-full border border-line bg-surface px-4 text-[13px] font-bold text-ink transition-colors hover:bg-line-soft"
          >
            {repoModal.consultCta}
          </button>

          <a
            href={activeSpec.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-[40px] items-center justify-center gap-2 rounded-full bg-brand-blue px-5 text-[13px] font-bold text-white transition-colors hover:bg-royal"
          >
            <span>{repoModal.cta}</span>
            <img src="/icons/arrow-right-white.svg" alt="" aria-hidden="true" class="h-3.5 w-3.5" />
          </a>
        </div>
      {/snippet}
    </Modal>
  {/if}
</section>
