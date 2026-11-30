<script>
  import {
    Modal,
    Tabs,
    TabItem,
    Label,
    Input,
    Textarea,
    Button,
    Alert
  } from 'flowbite-svelte';
  import { DownloadOutline, ArrowsRepeatOutline } from 'flowbite-svelte-icons';

  let { isOpen = $bindable(false), siteData, onSave, onReset } = $props();

  let logoPlaceholder = $state('');
  let companyName = $state('');
  let legalEntity = $state('');
  let registrationNumber = $state('');
  let foundedYear = $state('');
  let headline = $state('');
  let subheadline = $state('');
  let email = $state('');
  let phonePlaceholder = $state('');
  let addressPlaceholder = $state('');
  let statusMessage = $state('');

  $effect(() => {
    if (isOpen && siteData) {
      logoPlaceholder = siteData.brand.logoPlaceholder ?? '';
      companyName = siteData.brand.companyName ?? '';
      legalEntity = siteData.brand.legalEntity ?? '';
      registrationNumber = siteData.brand.registrationNumber ?? '';
      foundedYear = siteData.brand.foundedYear ?? '';
      headline = siteData.hero.headline ?? '';
      subheadline = siteData.hero.subheadline ?? '';
      email = siteData.contact.email ?? '';
      phonePlaceholder = siteData.contact.phonePlaceholder ?? '';
      addressPlaceholder = siteData.contact.addressPlaceholder ?? '';
      statusMessage = '';
    }
  });

  function buildUpdatedData() {
    return {
      ...siteData,
      brand: {
        ...siteData.brand,
        logoPlaceholder: logoPlaceholder.trim() || '[LOGO]',
        companyName: companyName.trim() || 'PT PHI Integrasi',
        legalEntity: legalEntity.trim() || '[REAL DATA]',
        registrationNumber: registrationNumber.trim() || '[REAL DATA]',
        foundedYear: foundedYear.trim() || siteData.brand.foundedYear
      },
      hero: {
        ...siteData.hero,
        headline: headline.trim() || siteData.hero.headline,
        subheadline: subheadline.trim() || siteData.hero.subheadline
      },
      contact: {
        ...siteData.contact,
        email: email.trim() || 'kontak@phiintegrasi.com',
        phonePlaceholder: phonePlaceholder.trim() || siteData.contact.phonePlaceholder,
        addressPlaceholder: addressPlaceholder.trim() || siteData.contact.addressPlaceholder
      }
    };
  }

  function handleApply(e) {
    e.preventDefault();
    const updated = buildUpdatedData();
    onSave?.(updated);
    statusMessage = 'Perubahan diterapkan pada pratinjau halaman.';
  }

  function handleResetClick() {
    onReset?.();
    statusMessage = 'Data dikembalikan ke nilai awal siteData.js.';
  }

  function handleDownload() {
    const updated = buildUpdatedData();
    onSave?.(updated);
    const content =
      '// Sumber data terpusat company profile phiintegrasi.com\n' +
      'export const initialSiteData = ' +
      JSON.stringify(updated, null, 2) +
      ';\n';
    const blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'siteData.js';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    statusMessage = 'Berkas siteData.js berhasil diunduh.';
  }
</script>

<Modal
  bind:open={isOpen}
  size="lg"
  title="Editor Data Konten (siteData.js)"
  classes={{
    header: 'border-b border-line dark:border-navy-line',
    body: 'space-y-4',
    footer: 'border-t border-line dark:border-navy-line justify-between'
  }}
>
  <p class="text-xs leading-relaxed text-muted dark:text-navy-text">
    Perbarui metadata organisasi, tajuk utama, atau kontak di bawah ini untuk menguji tampilan langsung, lalu unduh berkas <code class="font-mono">siteData.js</code>.
  </p>

  <form id="flowbite-site-editor-form" onsubmit={handleApply}>
    <Tabs tabStyle="underline" classes={{ content: 'mt-4 p-0 bg-transparent space-y-4' }}>
      <TabItem open={true} key="brand" title="Identitas Organisasi">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label for="edit-company-name" class="mb-1 text-xs font-semibold">Nama Perusahaan</Label>
            <Input id="edit-company-name" size="sm" bind:value={companyName} class="rounded-md" />
          </div>
          <div>
            <Label for="edit-founded-year" class="mb-1 text-xs font-semibold">Periode / Tahun Berdiri</Label>
            <Input id="edit-founded-year" size="sm" bind:value={foundedYear} class="rounded-md" />
          </div>
          <div>
            <Label for="edit-legal-entity" class="mb-1 text-xs font-semibold">Nama Badan Hukum</Label>
            <Input id="edit-legal-entity" size="sm" bind:value={legalEntity} class="rounded-md" />
          </div>
          <div>
            <Label for="edit-reg-number" class="mb-1 text-xs font-semibold">HAKI &amp; Nomor Registrasi</Label>
            <Input id="edit-reg-number" size="sm" bind:value={registrationNumber} class="rounded-md" />
          </div>
        </div>
      </TabItem>

      <TabItem key="hero" title="Posisi Teknis (Hero)">
        <div class="space-y-4">
          <div>
            <Label for="edit-hero-headline" class="mb-1 text-xs font-semibold">Judul Utama</Label>
            <Input id="edit-hero-headline" size="sm" bind:value={headline} class="rounded-md" />
          </div>
          <div>
            <Label for="edit-hero-sub" class="mb-1 text-xs font-semibold">Deskripsi Teknis</Label>
            <Textarea id="edit-hero-sub" rows={3} bind:value={subheadline} class="w-full rounded-md text-sm" />
          </div>
        </div>
      </TabItem>

      <TabItem key="contact" title="Saluran Kontak">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label for="edit-contact-email" class="mb-1 text-xs font-semibold">Email Resmi</Label>
            <Input id="edit-contact-email" type="email" size="sm" bind:value={email} class="rounded-md" />
          </div>
          <div>
            <Label for="edit-contact-phone" class="mb-1 text-xs font-semibold">Nomor WhatsApp</Label>
            <Input id="edit-contact-phone" size="sm" bind:value={phonePlaceholder} class="rounded-md" />
          </div>
          <div class="sm:col-span-2">
            <Label for="edit-contact-address" class="mb-1 text-xs font-semibold">Domisili &amp; Cakupan Kerja</Label>
            <Textarea id="edit-contact-address" rows={2} bind:value={addressPlaceholder} class="w-full rounded-md text-sm" />
          </div>
        </div>
      </TabItem>
    </Tabs>
  </form>

  {#if statusMessage}
    <Alert color="teal" border class="rounded-md py-2 text-xs">
      {statusMessage}
    </Alert>
  {/if}

  {#snippet footer()}
    <div class="flex flex-wrap items-center gap-2">
      <Button
        size="sm"
        color="alternative"
        onclick={handleResetClick}
        class="rounded-md text-xs cursor-pointer"
      >
        <ArrowsRepeatOutline class="me-1.5 h-3.5 w-3.5" />
        Reset Default
      </Button>
      <Button
        size="sm"
        color="alternative"
        onclick={handleDownload}
        class="rounded-md font-mono text-xs cursor-pointer"
      >
        <DownloadOutline class="me-1.5 h-3.5 w-3.5" />
        Unduh siteData.js
      </Button>
    </div>

    <Button
      type="submit"
      form="flowbite-site-editor-form"
      size="sm"
      color="primary"
      class="rounded-md font-semibold cursor-pointer"
    >
      Terapkan Perubahan
    </Button>
  {/snippet}
</Modal>
