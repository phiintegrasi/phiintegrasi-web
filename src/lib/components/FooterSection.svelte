<script>
  import {
    Footer,
    FooterBrand,
    FooterLinkGroup,
    FooterLink,
    FooterCopyright
  } from 'flowbite-svelte';

  let { brand, footer } = $props();
</script>

<!-- Full-Width White Flowbite "Footer with logo" (<Footer footerType="logo">) -->
<div class="relative z-20 border-t border-line bg-white">
  <Footer
    footerType="logo"
    class="mx-auto w-full max-w-[1440px] !rounded-none !border-0 !bg-white !px-[18px] !py-7 !shadow-none sm:!px-8 lg:!px-14 lg:!py-9"
  >
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <FooterBrand
        href="#top"
        src={brand.logo.lockupLight}
        alt={brand.logo.alt}
        aClass="!mb-0 inline-flex items-center"
        imgClass="h-9 w-auto lg:h-12"
      />

      <FooterLinkGroup
        class="!mb-0 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-7"
      >
        {#each footer.links as item}
          <FooterLink
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            class="!me-0"
            classes={{
              link: '!me-0 text-[12.5px] font-bold text-muted transition-colors hover:text-brand-blue lg:text-[14px]'
            }}
          >
            {item.label}
          </FooterLink>
        {/each}
      </FooterLinkGroup>
    </div>

    <hr class="my-5 border-line sm:mx-auto lg:my-6" />

    <div class="hidden sm:block">
      <FooterCopyright
        href="#top"
        by={footer.copyrightBy}
        year={2026}
        copyrightMessage={footer.copyrightMessage}
        class="!block !text-center !text-[13.5px] !text-muted"
        classes={{
          link: 'font-semibold text-muted hover:text-brand-blue hover:underline'
        }}
      />
    </div>

    <div class="sm:hidden">
      <FooterCopyright
        href="#top"
        by={footer.copyrightBy}
        year={2026}
        copyrightMessage={footer.copyrightMessageMobile}
        class="!block !text-center !text-[11.5px] !leading-[1.45] !text-muted"
        classes={{
          link: 'font-semibold text-muted hover:text-brand-blue hover:underline'
        }}
      />
    </div>
  </Footer>
</div>
