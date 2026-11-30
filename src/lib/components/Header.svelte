<script>
  import { Navbar, NavBrand, NavHamburger, NavUl, NavLi, Button } from 'flowbite-svelte';
  import { EditOutline } from 'flowbite-svelte-icons';

  let { brand, nav, headerCtaText, onOpenEditor } = $props();

  const editorEnabled = $derived(
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('edit')
  );
</script>

<!-- Navigasi Utama -->
<header class="sticky top-0 z-40 border-b border-line bg-paper dark:border-navy-line dark:bg-navy">
  <Navbar
    breakpoint="lg"
    fluid={true}
    navContainerClass="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
    class="bg-transparent px-0 py-3"
  >
    <NavBrand href="#home" class="gap-2.5">
      <img
        src={brand.logo?.lockupLight ?? '/brand/phi-lockup-light.svg'}
        alt={brand.logo?.alt ?? brand.companyName}
        width="124"
        height="46"
        class="h-11 w-auto dark:hidden"
      />
      <img
        src={brand.logo?.lockupDark ?? '/brand/phi-lockup-dark.svg'}
        alt={brand.logo?.alt ?? brand.companyName}
        width="124"
        height="46"
        class="hidden h-11 w-auto dark:block"
      />
    </NavBrand>

    <div class="flex items-center gap-2 lg:order-2">
      {#if editorEnabled}
        <Button
          size="sm"
          color="alternative"
          onclick={onOpenEditor}
          class="hidden rounded-md font-mono text-xs sm:inline-flex cursor-pointer"
        >
          <EditOutline class="me-1.5 h-3.5 w-3.5" />
          Editor Data
        </Button>
      {/if}

      <Button
        size="sm"
        color="primary"
        href="#kontak"
        class="rounded-md font-semibold cursor-pointer"
      >
        {headerCtaText}
      </Button>

      <NavHamburger
        name="Buka menu navigasi"
        class="ms-0.5 rounded-md border border-line p-1.5 text-muted hover:bg-surface dark:border-navy-line dark:text-navy-text dark:hover:bg-navy"
      />
    </div>

    <NavUl
      class="lg:order-1"
      classes={{
        ul: 'mt-3 flex flex-col gap-1 rounded-md border border-line bg-paper p-3 lg:mt-0 lg:flex-row lg:items-center lg:gap-5 lg:border-0 lg:bg-transparent lg:p-0 dark:border-navy-line dark:bg-navy-card lg:dark:bg-transparent',
        nonActive: 'text-sm font-medium text-ink hover:text-primary-700 dark:text-navy-text dark:hover:text-white',
        active: 'text-sm font-semibold text-primary-700 dark:text-primary-400'
      }}
    >
      {#each nav as link}
        <NavLi href={link.href}>
          {link.label}
        </NavLi>
      {/each}
    </NavUl>
  </Navbar>
</header>
