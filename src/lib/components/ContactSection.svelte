<script>
  let { contact, selectedScope = $bindable('') } = $props();

  let senderName = $state('');
  let senderEmail = $state('');
  let summaryText = $state('');
  let feedbackMsg = $state('');
  let feedbackIsError = $state(false);

  // Keep selectedScope synchronized with active language options if unset or switched
  $effect(() => {
    const opts = contact.form.scopeOptions ?? [];
    if (opts.length > 0 && (!selectedScope || !opts.includes(selectedScope))) {
      selectedScope = opts[0];
    }
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !summaryText.trim()) {
      feedbackIsError = true;
      feedbackMsg = contact.form.validationError;
      return;
    }

    feedbackIsError = false;
    feedbackMsg = contact.form.successNote;

    const subject = encodeURIComponent(`[PT PHI Integrasi] ${senderName.trim()} — ${selectedScope}`);
    const body = encodeURIComponent(
      `${contact.form.nameLabel}: ${senderName.trim()}\n${contact.form.emailLabel}: ${senderEmail.trim()}\n${contact.form.scopeLabel}: ${selectedScope}\n\n${contact.form.summaryLabel}:\n${summaryText.trim()}`
    );

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }
</script>

<!-- Full-Bleed Contact Section Over the Shared Parallax Backdrop (No Navy Box Shape) -->
<section id="contact" class="relative z-10 scroll-mt-20 overflow-hidden py-16 sm:py-20 lg:py-24">
  <!-- Subtle left-side readability gradient matching Hero -->
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/40 to-ink/15"
  ></div>

  <div class="relative z-10 mx-auto w-full max-w-[1440px] px-[18px] sm:px-8 lg:px-14">
    <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <!-- Left Column (5 cols): Direct Typography & 2x2 Contact Grid Over Parallax -->
      <div class="min-w-0 text-white lg:col-span-5">
        <h2
          class="text-[28px] leading-[1.16] font-bold tracking-[-0.015em] text-white sm:text-[34px] lg:text-[40px]"
        >
          {contact.title}
        </h2>

        <p class="mt-4 text-[14.5px] leading-[1.62] text-ice-light lg:text-[15.5px]">
          {contact.desc}
        </p>

        <!-- Clean Non-Overlapping 2x2 Contact Channels Grid -->
        <dl class="mt-7 grid grid-cols-1 gap-x-6 gap-y-5 border-t border-white/20 pt-6 sm:grid-cols-2">
          {#each contact.details as row}
            <div class="min-w-0">
              <dt class="text-[12px] font-bold tracking-[0.01em] text-ice">
                {row.label}
              </dt>
              <dd class="mt-1 text-[13.5px] leading-[1.45] font-medium break-words text-white lg:text-[14px]">
                {#if row.type === 'email'}
                  <a
                    href="mailto:{row.value}"
                    class="inline-block py-0.5 underline-offset-4 transition-colors hover:text-ice-light hover:underline"
                  >
                    {row.value}
                  </a>
                {:else if row.type === 'phone'}
                  <a
                    href="https://wa.me/{contact.whatsappDigits}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-block py-0.5 underline-offset-4 transition-colors hover:text-ice-light hover:underline"
                  >
                    {row.value}
                  </a>
                {:else}
                  <span class="inline-block py-0.5">{row.value}</span>
                {/if}
              </dd>
            </div>
          {/each}
        </dl>
      </div>

      <!-- Right Column (7 cols): Clean Structured White Consultation Form Card -->
      <div class="min-w-0 lg:col-span-7">
        <div
          class="w-full rounded-[20px] border border-white/70 bg-white p-6 text-ink shadow-[0_24px_60px_rgba(3,4,94,0.28)] sm:p-8 lg:p-9"
        >
          <form onsubmit={handleSubmit} class="flex flex-col gap-4">
            <!-- Balanced 2-Column Top Inputs -->
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="min-w-0">
                <label for="phi-name" class="mb-1.5 block text-[12.5px] font-bold text-ink">
                  {contact.form.nameLabel}
                </label>
                <input
                  id="phi-name"
                  type="text"
                  bind:value={senderName}
                  placeholder={contact.form.namePlaceholder}
                  class="h-[44px] w-full rounded-[10px] border border-line bg-canvas px-3.5 text-[13.5px] text-ink placeholder:text-subtle focus:border-brand-blue focus:bg-white focus:ring-1 focus:ring-brand-blue focus:outline-none"
                />
              </div>

              <div class="min-w-0">
                <label for="phi-email" class="mb-1.5 block text-[12.5px] font-bold text-ink">
                  {contact.form.emailLabel}
                </label>
                <input
                  id="phi-email"
                  type="email"
                  bind:value={senderEmail}
                  placeholder={contact.form.emailPlaceholder}
                  class="h-[44px] w-full rounded-[10px] border border-line bg-canvas px-3.5 text-[13.5px] text-ink placeholder:text-subtle focus:border-brand-blue focus:bg-white focus:ring-1 focus:ring-brand-blue focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label for="phi-scope" class="mb-1.5 block text-[12.5px] font-bold text-ink">
                {contact.form.scopeLabel}
              </label>
              <select
                id="phi-scope"
                bind:value={selectedScope}
                class="h-[44px] w-full rounded-[10px] border border-line bg-canvas px-3.5 text-[13.5px] text-ink focus:border-brand-blue focus:bg-white focus:ring-1 focus:ring-brand-blue focus:outline-none"
              >
                {#each contact.form.scopeOptions as opt}
                  <option value={opt} class="bg-white text-ink">{opt}</option>
                {/each}
              </select>
            </div>

            <div>
              <label for="phi-summary" class="mb-1.5 block text-[12.5px] font-bold text-ink">
                {contact.form.summaryLabel}
              </label>
              <textarea
                id="phi-summary"
                rows="3"
                bind:value={summaryText}
                placeholder={contact.form.summaryPlaceholder}
                class="min-h-[90px] w-full rounded-[10px] border border-line bg-canvas px-3.5 py-2.5 text-[13.5px] leading-[1.5] text-ink placeholder:text-subtle focus:border-brand-blue focus:bg-white focus:ring-1 focus:ring-brand-blue focus:outline-none"
              ></textarea>
            </div>

            {#if feedbackMsg}
              <p
                role="status"
                class="rounded-[10px] border px-3.5 py-2 text-[12.5px] font-medium {feedbackIsError
                  ? 'border-red-300 bg-red-50 text-red-800'
                  : 'border-line bg-surface text-ink'}"
              >
                {feedbackMsg}
              </p>
            {/if}

            <button
              type="submit"
              class="mt-1 inline-flex h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-brand-blue px-6 text-[14.5px] font-bold text-white transition-colors hover:bg-royal focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              {contact.form.submitLabel}
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>
