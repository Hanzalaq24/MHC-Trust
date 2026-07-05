const HTML = `<!-- Navigation -->
<nav class="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-outline-variant/30">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-3 flex items-center justify-between">
<a class="flex items-center gap-2" href="/">
<img alt="MHC Trust Logo" class="h-14 w-auto" src="/images/logo.svg"/>
</a>
<div class="hidden lg:flex items-center gap-8">
<a class="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/mission">Our Mission</a>
<a class="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/programs">Programs</a>
<a class="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/gallery">Impact</a>
<a class="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/live-cases">Stories</a>
<a class="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/transparency">Transparency</a>
<a class="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/about">About Us</a>
<a class="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/form">Apply</a>
</div>
<div class="flex items-center gap-4">
<button onclick="window.location.href='/form'" class="hidden md:block px-6 py-2.5 rounded-lg border-2 border-tertiary text-tertiary font-bold text-sm hover:bg-tertiary hover:text-white transition-all">
                Get Assistance
            </button>
<button onclick="window.location.href='/donate'" class="px-6 py-2.5 rounded-lg bg-tertiary text-on-tertiary font-bold text-sm shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all">
                Donate Now
            </button>
<button onclick="toggleMobileMenu()" class="lg:hidden text-primary">
<span class="material-symbols-outlined text-3xl">menu</span>
</button>
</div>
</div>
</nav>

<!-- Mobile Drawer -->
<div id="mobile-drawer" class="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm hidden transition-all duration-300">
  <div class="fixed top-0 right-0 bottom-0 w-[280px] bg-white p-6 shadow-2xl flex flex-col gap-6">
    <div class="flex justify-between items-center pb-4 border-b border-outline-variant/30">
      <img alt="MHC Trust Logo" class="h-10 w-auto" src="/images/logo.svg"/>
      <button onclick="toggleMobileMenu()" class="text-primary">
        <span class="material-symbols-outlined text-2xl">close</span>
      </button>
    </div>
    <div class="flex flex-col gap-4">
      <a class="text-base font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/mission">Our Mission</a>
      <a class="text-base font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/programs">Programs</a>
      <a class="text-base font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/gallery">Impact</a>
      <a class="text-base font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/live-cases">Stories</a>
      <a class="text-base font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/transparency">Transparency</a>
      <a class="text-base font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/about">About Us</a>
      <a class="text-base font-semibold text-on-surface-variant hover:text-primary transition-colors" href="/form">Apply</a>
    </div>
    <div class="mt-auto flex flex-col gap-3">
      <button onclick="window.location.href='/form'" class="w-full py-2.5 rounded-lg border-2 border-tertiary text-tertiary font-bold text-sm hover:bg-tertiary hover:text-white transition-all">
        Get Assistance
      </button>
      <button onclick="window.location.href='/donate'" class="w-full py-2.5 rounded-lg bg-tertiary text-on-tertiary font-bold text-sm shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all">
        Donate Now
      </button>
    </div>
  </div>
</div>
<main class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-16">
<!-- Header -->
<header class="text-center mb-16 fade-in-up">
<h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">Live Medical &amp; Relief Cases</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">Every contribution is tracked and verified. 100% of your donation reaches the case directly.</p>
<!-- Filter Tabs -->
<div class="flex justify-center border-b border-outline-variant/30 mb-8 overflow-x-auto">
<div class="flex gap-8">
<button class="filter-tab active py-4 px-2 font-label-caps text-label-caps tracking-widest whitespace-nowrap">ALL CASES</button>
<button class="filter-tab py-4 px-2 font-label-caps text-label-caps tracking-widest whitespace-nowrap text-on-surface-variant hover:text-primary">HEALTHCARE</button>
<button class="filter-tab py-4 px-2 font-label-caps text-label-caps tracking-widest whitespace-nowrap text-on-surface-variant hover:text-primary">EDUCATION</button>
<button class="filter-tab py-4 px-2 font-label-caps text-label-caps tracking-widest whitespace-nowrap text-on-surface-variant hover:text-primary">EMERGENCY AID</button>
</div>
</div>
<div class="flex items-center justify-center gap-3 text-primary bg-primary/5 py-3 px-6 rounded-full inline-flex border border-primary/10">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">verified_user</span>
<span class="font-body-md text-body-md font-semibold">Verified Transparency: 100% Direct Allocation</span>
</div>
</header>
<!-- Case Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
<!-- Case Card 1 -->
<article class="bg-surface-container-lowest rounded-xl soft-tinted-shadow hover-lift overflow-hidden fade-in-up">
<div class="h-56 relative group">
<img alt="Urgent medical case" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida/AP1WRLsgKCHuNEVq-ffZmC8HffrsnjaZWaHmGZ-xVFbdMdvA4y-5gt5Xba2CupBoH5OMScHBlD9zMVM7MOmS4rQ0lXYVLGKQvEQRq1SC7n3dTQxR5hbtkF1xHNkqU9GbvV8_cyQVpzpyXRoAQZwXkzL8ZS6xtGeFXNQ2m36w8kmShA34sFz71RG_NyzpZolkQvuKAy7buNzwoIiLr8WFHlK8G6R0wWq2rVUavuE5h5ZP7iI6sGjTnTEk-PCoy98"/>
<div class="absolute top-4 left-4 bg-error text-on-error px-3 py-1 rounded font-label-caps text-[10px] tracking-widest flex items-center gap-1 shadow-lg">
<span class="material-symbols-outlined text-[14px]">bolt</span> URGENT
                </div>
<div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
</div>
<div class="p-6">
<div class="flex items-center gap-2 mb-3">
<span class="bg-primary/10 text-primary px-2 py-0.5 rounded font-label-caps text-[10px]">HEALTHCARE</span>
<span class="text-on-surface-variant/60 font-body-md text-[12px]">Case #MH-821</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-primary mb-3 leading-tight">Critical Care for Infant Resahmi</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-6 line-clamp-2">Born preterm, Baby Resahmi needs specialized NICU care and ongoing respiratory support.</p>
<div class="space-y-4 mb-8">
<div class="flex justify-between items-end">
<div class="flex flex-col">
<span class="font-label-caps text-[10px] text-on-surface-variant">RAISED</span>
<span class="font-headline-sm text-headline-sm text-primary">$4,250</span>
</div>
<div class="flex flex-col text-right">
<span class="font-label-caps text-[10px] text-on-surface-variant">AMOUNT NEEDED</span>
<span class="font-headline-sm text-headline-sm text-on-surface">$12,000</span>
</div>
</div>
<div class="w-full bg-surface-variant rounded-full h-2.5 overflow-hidden">
<div class="progress-bar-gradient h-full rounded-full" style="width: 35.4%;"></div>
</div>
<div class="text-right font-label-caps text-[11px] text-primary font-bold">35% COMPLETED</div>
</div>
<button class="w-full bg-tertiary-container text-on-tertiary-container font-headline-sm text-[18px] py-4 rounded-lg hover:opacity-90 transition-opacity shadow-md flex justify-center items-center gap-2">
<span class="material-symbols-outlined">volunteer_activism</span> Donate to Case
                </button>
</div>
</article>
<!-- Case Card 2 -->
<article class="bg-surface-container-lowest rounded-xl soft-tinted-shadow hover-lift overflow-hidden fade-in-up" style="transition-delay: 0.1s;">
<div class="h-56 relative group">
<img alt="Medical assistance case" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida/AP1WRLu1nCAlUwrzV4oo82DmRrCz3yLOCloQ5NUpoNxt1b6RPPXAQ9gnCe89s741j-oVAkEcb4PLaabb2w85I7NfZhcs-3kGAkChLYOG-mBQt9tlbBDvp5fijXiLkTeGxNaqHp8gMqn2_w6Pg-5uKFnhbsYRS_SEjxrn_St40RbIVIlu5VPEDvfZtlqEi5pojfUugcz9vFwqwRiGoAMeCWJH2_GXJg-TkOQLieyzpq4kSQF-hTbzxBiQOrgZbg"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
</div>
<div class="p-6">
<div class="flex items-center gap-2 mb-3">
<span class="bg-primary/10 text-primary px-2 py-0.5 rounded font-label-caps text-[10px]">HEALTHCARE</span>
<span class="text-on-surface-variant/60 font-body-md text-[12px]">Case #MH-904</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-primary mb-3 leading-tight">Hanshika's Recovery Journey</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-6 line-clamp-2">Post-operative rehabilitation and medicine costs for Hanshika's spinal recovery treatment.</p>
<div class="space-y-4 mb-8">
<div class="flex justify-between items-end">
<div class="flex flex-col">
<span class="font-label-caps text-[10px] text-on-surface-variant">RAISED</span>
<span class="font-headline-sm text-headline-sm text-primary">$6,800</span>
</div>
<div class="flex flex-col text-right">
<span class="font-label-caps text-[10px] text-on-surface-variant">AMOUNT NEEDED</span>
<span class="font-headline-sm text-headline-sm text-on-surface">$8,500</span>
</div>
</div>
<div class="w-full bg-surface-variant rounded-full h-2.5 overflow-hidden">
<div class="progress-bar-gradient h-full rounded-full" style="width: 80%;"></div>
</div>
<div class="text-right font-label-caps text-[11px] text-primary font-bold">80% COMPLETED</div>
</div>
<button class="w-full bg-tertiary-container text-on-tertiary-container font-headline-sm text-[18px] py-4 rounded-lg hover:opacity-90 transition-opacity shadow-md flex justify-center items-center gap-2">
<span class="material-symbols-outlined">volunteer_activism</span> Donate to Case
                </button>
</div>
</article>
<!-- Case Card 3 -->
<article class="bg-surface-container-lowest rounded-xl soft-tinted-shadow hover-lift overflow-hidden fade-in-up" style="transition-delay: 0.2s;">
<div class="h-56 relative group">
<img alt="Emergency medical case" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida/AP1WRLuy3xuQaKKAUysR6hV1l7epezuBXXFQINvhI7TQUzeIyv1Sz4ISTSkpr82-RGzezKKyfWqYFGqpAepDLBxp97LDUzghxNuXrZSN73aTo740DFs3mOfKBLNzFb-4JhPkN1UYhzQxP11NVKjLtOQgH279ujBsSgX0bhhjr_0hm97MVt88wN-aiAjAXt1qpb33PlRZpRhMjGWAXisIhsnkrbmcPwR1vDzh4O1ihd0YZAFlB0vIibIZaN4p_Q"/>
<div class="absolute top-4 left-4 bg-error text-on-error px-3 py-1 rounded font-label-caps text-[10px] tracking-widest flex items-center gap-1 shadow-lg">
<span class="material-symbols-outlined text-[14px]">emergency</span> CRITICAL
                </div>
<div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
</div>
<div class="p-6">
<div class="flex items-center gap-2 mb-3">
<span class="bg-primary/10 text-primary px-2 py-0.5 rounded font-label-caps text-[10px]">HEALTHCARE</span>
<span class="text-on-surface-variant/60 font-body-md text-[12px]">Case #MH-772</span>
</div>
<h3 class="font-headline-sm text-headline-sm text-primary mb-3 leading-tight">Baby of Amandeep Support</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-6 line-clamp-2">Urgent funds needed for intensive neonatal care for Amandeep's newborn baby.</p>
<div class="space-y-4 mb-8">
<div class="flex justify-between items-end">
<div class="flex flex-col">
<span class="font-label-caps text-[10px] text-on-surface-variant">RAISED</span>
<span class="font-headline-sm text-headline-sm text-primary">$1,200</span>
</div>
<div class="flex flex-col text-right">
<span class="font-label-caps text-[10px] text-on-surface-variant">AMOUNT NEEDED</span>
<span class="font-headline-sm text-headline-sm text-on-surface">$5,000</span>
</div>
</div>
<div class="w-full bg-surface-variant rounded-full h-2.5 overflow-hidden">
<div class="progress-bar-gradient h-full rounded-full" style="width: 24%;"></div>
</div>
<div class="text-right font-label-caps text-[11px] text-primary font-bold">24% COMPLETED</div>
</div>
<button class="w-full bg-tertiary-container text-on-tertiary-container font-headline-sm text-[18px] py-4 rounded-lg hover:opacity-90 transition-opacity shadow-md flex justify-center items-center gap-2">
<span class="material-symbols-outlined">volunteer_activism</span> Donate to Case
                </button>
</div>
</article>
</div>
<!-- Quick General Donation -->
<section class="mt-20 fade-in-up">
<div class="glass-panel rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-10 border border-primary/10">
<div class="max-w-md">
<h2 class="font-headline-md text-headline-md text-primary mb-4">Support General Fund</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Contributions to the General Fund are immediately directed to the most urgent life-threatening cases identified by our medical panel.</p>
</div>
<div class="flex flex-wrap justify-center gap-4">
<button class="px-8 py-4 border-2 border-primary/20 rounded-lg text-primary font-bold hover:bg-primary/5 transition-colors">$50</button>
<button class="px-8 py-4 border-2 border-primary bg-primary text-on-primary rounded-lg font-bold shadow-lg">$100</button>
<button class="px-8 py-4 border-2 border-primary/20 rounded-lg text-primary font-bold hover:bg-primary/5 transition-colors">$250</button>
<div class="relative min-w-[150px]">
<span class="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">$</span>
<input class="w-full pl-8 pr-4 py-4 bg-white border border-outline-variant rounded-lg font-body-md focus:ring-primary focus:border-primary" placeholder="Other" type="number"/>
</div>
<button class="bg-tertiary-container text-on-tertiary-container px-10 py-4 rounded-lg font-bold hover:opacity-90 transition-all shadow-md">CONTRIBUTE</button>
</div>
</div>
</section>
</main>
<!-- BottomNavBar (Mobile) -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 md:hidden bg-white/90 backdrop-blur-xl border-t border-outline-variant/30 z-50">
<a class="flex flex-col items-center text-on-surface-variant" href="/">
<span class="material-symbols-outlined">home</span>
<span class="text-[10px] font-label-caps mt-1">Home</span>
</a>
<a class="flex flex-col items-center bg-primary text-on-primary rounded-full w-14 h-14 -mt-8 shadow-xl justify-center" href="#">
<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">favorite</span>
</a>
<a class="flex flex-col items-center text-on-surface-variant" href="#">
<span class="material-symbols-outlined">menu</span>
<span class="text-[10px] font-label-caps mt-1">More</span>
</a>
</nav>
<!-- Footer -->
<footer class="bg-surface-container-low border-t border-outline-variant/30 py-16 px-margin-desktop mb-20 md:mb-0">
<div class="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
<div class="col-span-1 md:col-span-1">
<img alt="MHC Trust Logo" class="h-8 mb-6" src="/images/logo.svg"/>
<p class="font-body-md text-body-md text-on-surface-variant">Empowering lives through transparent medical aid and educational support. 80G Certified NGO.</p>
</div>
<div class="flex flex-col gap-4">
<h4 class="font-label-caps text-label-caps text-primary font-bold">ABOUT</h4>
<a class="text-on-surface-variant hover:text-primary transition-colors" href="/about">Our Mission</a>
<a class="text-on-surface-variant hover:text-primary transition-colors" href="#">Annual Reports</a>
<a class="text-on-surface-variant hover:text-primary transition-colors" href="#">Legal Documentation</a>
</div>
<div class="flex flex-col gap-4">
<h4 class="font-label-caps text-label-caps text-primary font-bold">RESOURCES</h4>
<a class="text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
<a class="text-on-surface-variant hover:text-primary transition-colors" href="#">Refund Policy</a>
<a class="text-on-surface-variant hover:text-primary transition-colors" href="#">Donor Stories</a>
</div>
<div class="flex flex-col gap-4">
<h4 class="font-label-caps text-label-caps text-primary font-bold">CONTACT</h4>
<p class="text-on-surface-variant">support@mhctrust.org</p>
<div class="flex gap-4 mt-2">
<span class="material-symbols-outlined text-primary cursor-pointer hover:scale-110 transition-transform">share</span>
<span class="material-symbols-outlined text-primary cursor-pointer hover:scale-110 transition-transform">mail</span>
<span class="material-symbols-outlined text-primary cursor-pointer hover:scale-110 transition-transform">call</span>
</div>
</div>
</div>
<div class="max-w-container-max mx-auto border-t border-outline-variant/20 mt-12 pt-8 text-center text-on-surface-variant/60 font-label-caps text-[11px]">
        © 2024 MHC TRUST. ALL RIGHTS RESERVED. REGISTERED CHARITY.
    </div>
</footer>
<script>
    function toggleMobileMenu() {
        const drawer = document.getElementById('mobile-drawer');
        drawer.classList.toggle('hidden');
    }

    document.addEventListener("DOMContentLoaded", () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.fade-in-up').forEach(el => {
            observer.observe(el);
        });

        // Simple Tab Toggle Logic
        document.querySelectorAll('.filter-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                document.querySelectorAll('.filter-tab').forEach(t => {
                    t.classList.remove('active');
                    t.classList.add('text-on-surface-variant');
                });
                this.classList.add('active');
                this.classList.remove('text-on-surface-variant');
            });
        });
    });
</script>
`;

export default function Page() {
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HTML }} />;
}
