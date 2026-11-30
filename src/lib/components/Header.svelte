<script>
  let { brand, nav, lang = 'id', mobileMenuBtn = 'Menu', mobileMenuClose = 'Tutup', onSetLang } = $props();

  let mobileOpen = $state(false);
  let scrolled = $state(false);

  // Transparent dark-hero mode at top; frosted light-canvas mode once scrolled or drawer opened
  const isLightBar = $derived(scrolled || mobileOpen);

  function handleNavClick() {
    mobileOpen = false;
  }

  function switchLang(code) {
    if (code !== lang) {
      onSetLang?.(code);
    }
  }
</script>

<svelte:window onscroll={() => (scrolled = window.scrollY > 44)} />

<header
  class="fixed inset-x-0 top-0 z-50 transition-all duration-300 {isLightBar
    ? 'border-b border-line/85 bg-canvas/95 shadow-[0_2px_18px_rgba(3,4,94,0.06)] backdrop-blur-md'
    : 'border-b border-transparent bg-transparent'}"
>
  <div class="mx-auto flex h-[68px] w-full max-w-[1440px] items-center justify-between px-[18px] sm:px-8 lg:h-[88px] lg:px-14">
    <!-- Brand Lockup (Swaps seamlessly between Dark Hero Lockup and Light Canvas Lockup) -->
    <a
      href="#top"
      onclick={handleNavClick}
      class="inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
    >
      {#if isLightBar}
        <img
          src={brand.logo.lockupLight}
          alt={brand.logo.alt}
          width="130"
          height="48"
          class="h-[34px] w-auto lg:h-[46px]"
        />
      {:else}
        <img
          src={brand.logo.lockupDark}
          alt={brand.logo.alt}
          width="130"
          height="48"
          class="h-[34px] w-auto lg:h-[46px]"
        />
      {/if}
    </a>

    <!-- Desktop Navigation + Adaptive Language Switcher -->
    <div class="hidden items-center gap-8 lg:flex">
      <nav aria-label="Primary Navigation" class="flex items-center gap-8">
        {#each nav as item}
          <a
            href={item.href}
            class="rounded py-1.5 text-[14.5px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan {isLightBar
              ? 'font-normal text-ink hover:text-brand-blue'
              : 'font-semibold text-white/95 hover:text-ice-light'}"
          >
            {item.label}
          </a>
        {/each}
      </nav>

      <!-- Pill Language Switcher (ID | EN) -->
      <div
        role="group"
        aria-label="Language switcher"
        class="inline-flex h-[38px] items-center gap-0.5 rounded-full border p-[3px] transition-colors {isLightBar
          ? 'border-line bg-surface'
          : 'border-white/20 bg-dark-card/75 backdrop-blur-md'}"
      >
        {#each ['id', 'en'] as code}
          {@const active = lang === code}
          <button
            type="button"
            onclick={() => switchLang(code)}
            aria-pressed={active}
            class="inline-flex h-[32px] cursor-pointer items-center justify-center rounded-full px-3 text-[12px] font-bold tracking-[0.03em] transition-colors {active
              ? isLightBar
                ? 'bg-ink text-white shadow-xs'
                : 'bg-brand-cyan text-ink shadow-xs'
              : isLightBar
                ? 'text-muted hover:text-ink'
                : 'text-ice-light hover:text-white'}"
          >
            {code.toUpperCase()}
          </button>
        {/each}
      </div>
    </div>

    <!-- Mobile Controls (Compact Language Switcher + Menu Pill) -->
    <div class="flex items-center gap-2 lg:hidden">
      <div
        role="group"
        aria-label="Language switcher"
        class="inline-flex h-[36px] items-center gap-0.5 rounded-full border p-[3px] transition-colors {isLightBar
          ? 'border-line bg-surface'
          : 'border-white/20 bg-dark-card/75 backdrop-blur-md'}"
      >
        {#each ['id', 'en'] as code}
          {@const active = lang === code}
          <button
            type="button"
            onclick={() => switchLang(code)}
            aria-pressed={active}
            class="inline-flex h-[30px] cursor-pointer items-center justify-center rounded-full px-2.5 text-[11.5px] font-bold tracking-[0.03em] transition-colors {active
              ? isLightBar
                ? 'bg-ink text-white'
                : 'bg-brand-cyan text-ink'
              : isLightBar
                ? 'text-muted hover:text-ink'
                : 'text-ice-light hover:text-white'}"
          >
            {code.toUpperCase()}
          </button>
        {/each}
      </div>

      <button
        type="button"
        onclick={() => (mobileOpen = !mobileOpen)}
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav-drawer"
        class="inline-flex h-[36px] cursor-pointer items-center justify-center rounded-full border px-3.5 text-[12.5px] font-bold transition-colors {isLightBar
          ? 'border-line bg-white text-ink hover:bg-surface'
          : 'border-white/25 bg-dark-card/75 text-white backdrop-blur-md hover:bg-dark-card'}"
      >
        {mobileOpen ? mobileMenuClose : mobileMenuBtn}
      </button>
    </div>
  </div>

  <!-- Mobile Navigation Drawer -->
  {#if mobileOpen}
    <nav
      id="mobile-nav-drawer"
      aria-label="Mobile Navigation"
      class="border-t border-line bg-white px-[18px] py-3 shadow-lg sm:px-8 lg:hidden"
    >
      <ul class="flex flex-col divide-y divide-line-soft">
        {#each nav as item}
          <li>
            <a
              href={item.href}
              onclick={handleNavClick}
              class="block py-3 text-[14.5px] font-bold text-ink transition-colors hover:text-brand-blue"
            >
              {item.label}
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  {/if}
</header>
