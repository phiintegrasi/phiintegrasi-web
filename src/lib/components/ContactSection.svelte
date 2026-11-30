<script>
  import { Button, Input, Label, Select, Textarea, Alert } from 'flowbite-svelte';
  import { WhatsappSolid, ArrowRightOutline } from 'flowbite-svelte-icons';

  let { brand, contact, footer } = $props();

  let senderName = $state('');
  let senderEmail = $state('');
  let senderScope = $state('Jaringan Enterprise, Klaster Server HA & Aplikasi Backend');
  let briefText = $state('');
  let inlineNotice = $state('');

  const waDigits = $derived(String(contact.phonePlaceholder ?? '').replace(/[^0-9]/g, ''));

  const scopeOptions = $derived([
    contact.form.scopeDefault,
    'Aplikasi Web, Desktop & Mobile',
    'Perangkat Keras IoT & AI On-Premise',
    'Integrasi Protokol OCPP / Smart Mobility'
  ]);

  function handleInlineSubmit(e) {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !briefText.trim()) {
      inlineNotice = 'Mohon lengkapi nama, email, dan ringkasan kebutuhan teknis.';
      return;
    }
    const subject = encodeURIComponent(`[Diskusi Arsitektur PHI Integrasi] ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Nama / Organisasi: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\nCakupan: ${senderScope}\n\nRingkasan Kebutuhan Teknis:\n${briefText.trim()}`
    );
    inlineNotice = 'Membuka klien email dengan draf pesan terstruktur...';
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }
</script>

<!-- Konsultasi Arsitektur & Footer -->
<section id="kontak" class="bg-navy text-paper">
  <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <div class="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
      <!-- Informasi Kontak Teknis -->
      <div class="lg:col-span-5">
        <p class="font-mono text-xs font-bold uppercase tracking-wider text-navy-accent">
          {contact.eyebrow}
        </p>
        <h2 class="mt-4 text-3xl font-bold leading-[1.18] tracking-tight text-paper">
          {contact.title}
        </h2>
        <p class="mt-4 text-[15px] leading-relaxed text-navy-text">
          {contact.subtitle}
        </p>

        <dl class="mt-8 space-y-2">
          {#each contact.details as detail}
            <div class="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <dt class="w-36 shrink-0 text-[13.5px] font-bold text-navy-accent">{detail.key}</dt>
              <dd class="text-[13.5px] text-paper">
                {#if detail.type === 'email'}
                  <a href="mailto:{detail.value}" class="underline underline-offset-4 hover:text-navy-accent">
                    {detail.value}
                  </a>
                {:else if detail.type === 'phone'}
                  <a
                    href="https://wa.me/{waDigits}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="underline underline-offset-4 hover:text-navy-accent"
                  >
                    {detail.value}
                  </a>
                {:else}
                  {detail.value}
                {/if}
              </dd>
            </div>
          {/each}
        </dl>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <Button
            size="sm"
            href="https://wa.me/{waDigits}"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-md bg-primary-600 font-semibold hover:bg-primary-500"
          >
            <WhatsappSolid class="me-2 h-4 w-4" />
            Hubungi via WhatsApp
          </Button>
        </div>
      </div>

      <!-- Formulir Diskusi Kebutuhan Sistem -->
      <div class="rounded-md border border-navy-line bg-navy-card p-7 sm:p-8 lg:col-span-7">
        <form onsubmit={handleInlineSubmit} class="space-y-4">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label for="contact-name" class="mb-1.5 text-[13.5px] font-bold text-paper">
                {contact.form.nameLabel}
              </Label>
              <Input
                id="contact-name"
                type="text"
                size="sm"
                bind:value={senderName}
                placeholder={contact.form.namePlaceholder}
                class="rounded-md border-navy-line bg-navy text-paper placeholder-navy-text"
              />
            </div>

            <div>
              <Label for="contact-email" class="mb-1.5 text-[13.5px] font-bold text-paper">
                {contact.form.emailLabel}
              </Label>
              <Input
                id="contact-email"
                type="email"
                size="sm"
                bind:value={senderEmail}
                placeholder={contact.form.emailPlaceholder}
                class="rounded-md border-navy-line bg-navy text-paper placeholder-navy-text"
              />
            </div>
          </div>

          <div>
            <Label for="contact-scope" class="mb-1.5 text-[13.5px] font-bold text-paper">
              {contact.form.scopeLabel}
            </Label>
            <Select
              id="contact-scope"
              size="sm"
              bind:value={senderScope}
              class="rounded-md border-navy-line bg-navy text-paper"
            >
              {#each scopeOptions as option}
                <option value={option}>{option}</option>
              {/each}
            </Select>
          </div>

          <div>
            <Label for="contact-brief" class="mb-1.5 text-[13.5px] font-bold text-paper">
              {contact.form.briefLabel}
            </Label>
            <Textarea
              id="contact-brief"
              rows={4}
              bind:value={briefText}
              placeholder={contact.form.briefPlaceholder}
              class="w-full rounded-md border-navy-line bg-navy text-sm text-paper placeholder-navy-text"
            />
          </div>

          {#if inlineNotice}
            <Alert color="blue" border class="rounded-md py-2 text-xs">
              {inlineNotice}
            </Alert>
          {/if}

          <Button
            type="submit"
            color="none"
            class="w-full rounded-md bg-primary-400 font-bold text-navy hover:bg-primary-300 cursor-pointer"
          >
            {contact.form.submitLabel}
            <ArrowRightOutline class="ms-2 h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>

    <!-- Baris Hak Cipta & GitHub -->
    <div
      class="mt-12 flex flex-col justify-between gap-6 border-t border-navy-line pt-6 sm:flex-row sm:items-center"
    >
      <div class="flex flex-wrap items-center gap-5">
        <img
          src={brand.logo?.lockupDark ?? '/brand/phi-lockup-dark.svg'}
          alt={brand.logo?.alt ?? brand.companyName}
          width="119"
          height="44"
          loading="lazy"
          class="h-11 w-auto"
        />
        <span class="text-[13.5px] text-navy-text">{footer?.copyright ?? brand.companyName}</span>
      </div>
      <span class="font-mono text-[13px] font-bold text-navy-accent">{footer?.right ?? ''}</span>
    </div>
  </div>
</section>
