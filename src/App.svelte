<script>
  import { initialSiteData } from './lib/siteData.js';
  import Header from './lib/components/Header.svelte';
  import HeroSection from './lib/components/HeroSection.svelte';
  import CapabilitiesSection from './lib/components/CapabilitiesSection.svelte';
  import CaseStudiesSection from './lib/components/CaseStudiesSection.svelte';
  import MethodologySection from './lib/components/MethodologySection.svelte';
  import ProfileSection from './lib/components/ProfileSection.svelte';
  import InsightsSection from './lib/components/InsightsSection.svelte';
  import ContactSection from './lib/components/ContactSection.svelte';
  import TemplateEditorModal from './lib/components/TemplateEditorModal.svelte';

  let siteData = $state(structuredClone(initialSiteData));
  let editorOpen = $state(false);

  function handleSaveSiteData(updated) {
    siteData = updated;
  }

  function handleResetSiteData() {
    siteData = structuredClone(initialSiteData);
  }
</script>

<div class="flex min-h-screen flex-col bg-paper text-ink dark:bg-navy dark:text-paper">
  <Header
    brand={siteData.brand}
    nav={siteData.nav}
    headerCtaText={siteData.headerCtaText}
    onOpenEditor={() => (editorOpen = true)}
  />

  <main id="main-content" class="flex-1">
    <HeroSection
      hero={siteData.hero}
      brand={siteData.brand}
    />
    <CapabilitiesSection
      capabilities={siteData.capabilities}
    />
    <CaseStudiesSection
      portfolio={siteData.portfolio}
    />
    <MethodologySection
      methodology={siteData.methodology}
    />
    <ProfileSection
      brand={siteData.brand}
      profile={siteData.profile}
    />
    <InsightsSection
      insights={siteData.insights}
    />
    <ContactSection
      brand={siteData.brand}
      contact={siteData.contact}
      footer={siteData.footer}
    />
  </main>

  <TemplateEditorModal
    bind:isOpen={editorOpen}
    {siteData}
    onSave={handleSaveSiteData}
    onReset={handleResetSiteData}
  />
</div>
