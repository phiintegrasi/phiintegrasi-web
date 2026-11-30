<script>
  import { BRAND, SITE_CONTENT } from './lib/siteData.js';
  import Header from './lib/components/Header.svelte';
  import HeroSection from './lib/components/HeroSection.svelte';
  import AboutSection from './lib/components/AboutSection.svelte';
  import ServicesSection from './lib/components/ServicesSection.svelte';
  import CatalogSection from './lib/components/CatalogSection.svelte';
  import HowWeWorkSection from './lib/components/HowWeWorkSection.svelte';
  import ContactSection from './lib/components/ContactSection.svelte';
  import FooterSection from './lib/components/FooterSection.svelte';

  function getInitialLang() {
    if (typeof window === 'undefined') return 'id';
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang === 'en' || urlLang === 'id') return urlLang;
    try {
      const saved = window.localStorage.getItem('phi_lang');
      if (saved === 'en' || saved === 'id') return saved;
    } catch {
      // ignore storage restrictions
    }
    return 'id';
  }

  let lang = $state(getInitialLang());
  let selectedScope = $state('');
  let scrollY = $state(0);
  let viewportH = $state(900);
  let pageHeight = $state(3400);
  let reducedMotion = $state(false);

  const content = $derived(SITE_CONTENT[lang] ?? SITE_CONTENT.id);

  // Continuous parallax math spanning from Hero (top) through Contact (bottom)
  const maxScroll = $derived(Math.max(1, pageHeight - viewportH));
  const scrollProgress = $derived(
    reducedMotion ? 0 : Math.min(1, Math.max(0, scrollY / maxScroll))
  );
  const bgTranslateY = $derived(-(scrollProgress * viewportH * 0.24));

  function setLang(nextLang) {
    if (nextLang !== 'id' && nextLang !== 'en') return;
    lang = nextLang;
    try {
      window.localStorage.setItem('phi_lang', nextLang);
    } catch {
      // ignore storage restrictions
    }
  }

  $effect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion = mq.matches;
    const onChange = (e) => (reducedMotion = e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  });

  $effect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.title = content.pageTitle;
    }
  });
</script>

<svelte:window bind:scrollY bind:innerHeight={viewportH} />

<div
  id="top"
  bind:clientHeight={pageHeight}
  class="relative flex min-h-screen flex-col text-ink"
>
  <!-- Shared Continuous Full-Viewport Parallax Backdrop (Visible in Hero & Contact) -->
  <div
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink"
  >
    <div
      style="transform: translate3d(0, {bgTranslateY}px, 0) scale(1.05);"
      class="absolute inset-x-0 top-0 h-[134%] w-full will-change-transform"
    >
      <picture class="block h-full w-full">
        <source media="(min-width: 640px)" srcset={content.hero.parallaxDesktopImg} />
        <img
          src={content.hero.parallaxMobileImg}
          alt=""
          fetchpriority="high"
          class="h-full w-full object-cover object-center sm:object-right"
        />
      </picture>
    </div>
  </div>

  <Header
    brand={BRAND}
    nav={content.nav}
    {lang}
    mobileMenuBtn={content.mobileMenuBtn}
    mobileMenuClose={content.mobileMenuClose}
    onSetLang={setLang}
  />

  <main id="main-content" class="relative z-10 flex-1">
    <!-- Top Parallax Window: Hero -->
    <HeroSection
      hero={content.hero}
      {scrollY}
      {viewportH}
      {reducedMotion}
    />

    <!-- Solid Light Content Curtain Gliding Over the Parallax Backdrop -->
    <div class="relative z-20 bg-canvas shadow-[0_0_44px_rgba(3,4,94,0.18)]">
      <AboutSection about={content.about} />

      <ServicesSection
        services={content.services}
        onSelectServiceScope={(scope) => (selectedScope = scope)}
      />

      <CatalogSection
        catalog={content.catalog}
        repoModal={content.repoModal}
      />

      <HowWeWorkSection howWeWork={content.howWeWork} />
    </div>

    <!-- Bottom Parallax Window: Restructured Contact Section Over Shared Parallax Backdrop -->
    <ContactSection
      contact={content.contact}
      bind:selectedScope
    />
  </main>

  <FooterSection
    brand={BRAND}
    footer={content.footer}
  />
</div>
