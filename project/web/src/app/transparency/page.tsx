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
<!-- Main Content -->
<main class="flex-grow pt-32 pb-section-gap w-full">
<!-- Hero / Header Section -->
<section class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-16 fade-in-up">
<div class="max-w-3xl">
<span class="text-secondary font-label-caps text-label-caps mb-4 block">ACCOUNTABILITY IN ACTION</span>
<h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6 leading-tight">Transparency Hub</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                At MHC Trust, we believe that <span class="text-on-surface font-semibold underline decoration-secondary/30">radical transparency</span> is not just a policy, but the foundation of our bond with donors and beneficiaries. We share every certification and audit because trust is built on proof.
            </p>
</div>
</section>
<!-- Essential Trust Markers -->
<section class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-24 fade-in-up stagger-1">
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
<div class="p-8 bg-surface-container-low rounded border border-outline-variant/30 flex items-start gap-4">
<span class="material-symbols-outlined text-3xl text-secondary" style="font-variation-settings: 'FILL' 1;">verified</span>
<div>
<h3 class="font-headline-sm text-headline-sm text-primary mb-1">80G Certified</h3>
<p class="text-on-surface-variant text-sm">Tax-exempt contributions for all Indian donors under the Income Tax Act.</p>
</div>
</div>
<div class="p-8 bg-surface-container-low rounded border border-outline-variant/30 flex items-start gap-4">
<span class="material-symbols-outlined text-3xl text-primary" style="font-variation-settings: 'FILL' 1;">account_balance</span>
<div>
<h3 class="font-headline-sm text-headline-sm text-primary mb-1">FCRA Registered</h3>
<p class="text-on-surface-variant text-sm">Compliant with MHA guidelines for receiving and utilizing foreign funds.</p>
</div>
</div>
<div class="p-8 bg-surface-container-low rounded border border-outline-variant/30 flex items-start gap-4">
<span class="material-symbols-outlined text-3xl text-tertiary" style="font-variation-settings: 'FILL' 1;">analytics</span>
<div>
<h3 class="font-headline-sm text-headline-sm text-primary mb-1">Annual Audits</h3>
<p class="text-on-surface-variant text-sm">Independent financial reviews conducted to ensure zero leakage and high impact.</p>
</div>
</div>
</div>
</section>
<!-- Document Collections -->
<section class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop fade-in-up stagger-2">
<div class="space-y-16">
<!-- Category: Tax & Registration -->
<div>
<div class="flex items-center gap-4 mb-8 border-b border-outline-variant pb-4">
<span class="material-symbols-outlined text-primary">app_registration</span>
<h2 class="font-headline-md text-headline-md text-on-surface">Legal &amp; Tax Certifications</h2>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
<!-- Card 1 -->
<div class="glass-card p-6 rounded card-hover-effect flex flex-col">
<div class="flex justify-between items-start mb-6">
<div class="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined">description</span>
</div>
<span class="bg-surface-variant text-on-surface-variant text-[10px] px-2 py-1 rounded font-bold uppercase tracking-widest">VALID 2026</span>
</div>
<h4 class="font-bold text-lg mb-2">80G Certificate</h4>
<p class="text-on-surface-variant text-sm mb-6 flex-grow">Primary certification for 50% tax deduction on donations to MHC Trust.</p>
<div class="flex border-t border-outline-variant/30 pt-4 gap-4">
<button class="flex-1 text-primary font-label-caps text-label-caps flex items-center justify-center gap-2 hover:bg-primary/5 py-2 rounded transition-colors">
<span class="material-symbols-outlined text-lg">visibility</span> View
                            </button>
<button class="flex-1 bg-primary text-on-primary font-label-caps text-label-caps flex items-center justify-center gap-2 py-2 rounded hover:bg-primary/90 transition-colors">
<span class="material-symbols-outlined text-lg">download</span> Get PDF
                            </button>
</div>
</div>
<!-- Card 2 -->
<div class="glass-card p-6 rounded card-hover-effect flex flex-col">
<div class="flex justify-between items-start mb-6">
<div class="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined">assignment_turned_in</span>
</div>
<span class="bg-surface-variant text-on-surface-variant text-[10px] px-2 py-1 rounded font-bold uppercase tracking-widest">LIFETIME</span>
</div>
<h4 class="font-bold text-lg mb-2">12A Registration</h4>
<p class="text-on-surface-variant text-sm mb-6 flex-grow">Foundation registration document ensuring the trust's non-profit status.</p>
<div class="flex border-t border-outline-variant/30 pt-4 gap-4">
<button class="flex-1 text-primary font-label-caps text-label-caps flex items-center justify-center gap-2 hover:bg-primary/5 py-2 rounded transition-colors">
<span class="material-symbols-outlined text-lg">visibility</span> View
                            </button>
<button class="flex-1 bg-primary text-on-primary font-label-caps text-label-caps flex items-center justify-center gap-2 py-2 rounded hover:bg-primary/90 transition-colors">
<span class="material-symbols-outlined text-lg">download</span> Get PDF
                            </button>
</div>
</div>
<!-- Card 3 -->
<div class="glass-card p-6 rounded card-hover-effect flex flex-col">
<div class="flex justify-between items-start mb-6">
<div class="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined">assured_workload</span>
</div>
<span class="bg-surface-variant text-on-surface-variant text-[10px] px-2 py-1 rounded font-bold uppercase tracking-widest">MHA REG</span>
</div>
<h4 class="font-bold text-lg mb-2">FCRA Approval</h4>
<p class="text-on-surface-variant text-sm mb-6 flex-grow">Authorization for international wire transfers and foreign contributions.</p>
<div class="flex border-t border-outline-variant/30 pt-4 gap-4">
<button class="flex-1 text-primary font-label-caps text-label-caps flex items-center justify-center gap-2 hover:bg-primary/5 py-2 rounded transition-colors">
<span class="material-symbols-outlined text-lg">visibility</span> View
                            </button>
<button class="flex-1 bg-primary text-on-primary font-label-caps text-label-caps flex items-center justify-center gap-2 py-2 rounded hover:bg-primary/90 transition-colors">
<span class="material-symbols-outlined text-lg">download</span> Get PDF
                            </button>
</div>
</div>
</div>
</div>
<!-- Category: Financial Accountability -->
<div>
<div class="flex items-center gap-4 mb-8 border-b border-outline-variant pb-4">
<span class="material-symbols-outlined text-primary">monitoring</span>
<h2 class="font-headline-md text-headline-md text-on-surface">Annual Impact Reports</h2>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
<!-- Report 1 -->
<div class="glass-card p-6 rounded card-hover-effect flex flex-col border-l-4 border-l-secondary">
<div class="flex justify-between items-start mb-6">
<div class="w-10 h-10 rounded bg-secondary/10 flex items-center justify-center text-secondary">
<span class="material-symbols-outlined">menu_book</span>
</div>
<span class="text-secondary font-label-caps text-[10px] py-1 font-bold">LATEST</span>
</div>
<h4 class="font-bold text-lg mb-2">Annual Report 2023-24</h4>
<p class="text-on-surface-variant text-sm mb-6 flex-grow">A detailed audit of our 1.2M beneficiaries and ₹14Cr fund allocation.</p>
<div class="flex border-t border-outline-variant/30 pt-4 gap-4">
<button class="flex-1 text-primary font-label-caps text-label-caps flex items-center justify-center gap-2 hover:bg-primary/5 py-2 rounded transition-colors">
<span class="material-symbols-outlined text-lg">open_in_new</span> Full Report
                            </button>
<button class="flex-1 bg-secondary text-on-primary font-label-caps text-label-caps flex items-center justify-center gap-2 py-2 rounded hover:bg-secondary/90 transition-colors">
<span class="material-symbols-outlined text-lg">download</span> PDF
                            </button>
</div>
</div>
<!-- Report 2 -->
<div class="glass-card p-6 rounded card-hover-effect flex flex-col">
<div class="flex justify-between items-start mb-6">
<div class="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined">history</span>
</div>
</div>
<h4 class="font-bold text-lg mb-2">Annual Report 2022-23</h4>
<p class="text-on-surface-variant text-sm mb-6 flex-grow">Fiscal transparency report for the previous year of operations.</p>
<div class="flex border-t border-outline-variant/30 pt-4 gap-4">
<button class="flex-1 text-primary font-label-caps text-label-caps flex items-center justify-center gap-2 hover:bg-primary/5 py-2 rounded transition-colors">
<span class="material-symbols-outlined text-lg">visibility</span> View
                            </button>
<button class="flex-1 bg-surface-container-high text-on-surface font-label-caps text-label-caps flex items-center justify-center gap-2 py-2 rounded hover:bg-surface-variant transition-colors">
<span class="material-symbols-outlined text-lg">download</span> PDF
                            </button>
</div>
</div>
<!-- DARPAN -->
<div class="glass-card p-6 rounded card-hover-effect flex flex-col">
<div class="flex justify-between items-start mb-6">
<div class="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined">token</span>
</div>
</div>
<h4 class="font-bold text-lg mb-2">NITI Aayog Darpan</h4>
<p class="text-on-surface-variant text-sm mb-6 flex-grow">Unique identification generated via NGO Darpan portal for government collaboration.</p>
<div class="flex border-t border-outline-variant/30 pt-4 gap-4">
<button class="flex-1 text-primary font-label-caps text-label-caps flex items-center justify-center gap-2 hover:bg-primary/5 py-2 rounded transition-colors">
<span class="material-symbols-outlined text-lg">visibility</span> View ID
                            </button>
<button class="flex-1 bg-surface-container-high text-on-surface font-label-caps text-label-caps flex items-center justify-center gap-2 py-2 rounded hover:bg-surface-variant transition-colors">
<span class="material-symbols-outlined text-lg">download</span> PDF
                            </button>
</div>
</div>
</div>
</div>
</div>
</section>
<!-- Final Transparency Commitment -->
<section class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-24 fade-in-up stagger-3">
<div class="bg-primary text-on-primary p-12 rounded relative overflow-hidden">
<div class="relative z-10 flex flex-col md:flex-row items-center gap-8 justify-between">
<div class="max-w-xl text-center md:text-left">
<h2 class="font-headline-md text-headline-md mb-4">Have questions about our finances?</h2>
<p class="opacity-90">We welcome inquiries from our donors. If you need specific audit details or have questions about fund utilization, our compliance team is here to help.</p>
</div>
<button class="bg-on-primary text-primary font-label-caps text-label-caps px-8 py-4 rounded hover:bg-surface-bright transition-colors whitespace-nowrap shadow-lg">
                    Contact Compliance Officer
                </button>
</div>
<!-- Decorative icon -->
<span class="material-symbols-outlined absolute -right-8 -bottom-8 text-[200px] opacity-10 pointer-events-none" style="font-variation-settings: 'FILL' 1;">shield_person</span>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-surface-container-low border-t border-outline-variant w-full py-16">
<div class="grid grid-cols-1 md:grid-cols-4 gap-12 px-margin-desktop max-w-container-max mx-auto">
<div class="flex flex-col gap-6">
<img alt="MHC Trust Logo" class="h-10 w-auto object-contain" src="/images/logo.svg"/>
<p class="font-body-md text-body-md text-on-surface-variant">Empowering change through radical transparency and compassionate professional care since 2014.</p>
<p class="text-xs text-outline">© 2024 MHC Trust. All rights reserved. Registered Public Charitable Trust.</p>
</div>
<div class="flex flex-col gap-4">
<h5 class="font-label-caps text-label-caps text-on-surface">LEGALS</h5>
<a class="text-on-surface-variant hover:text-primary transition-colors text-sm" href="#">Privacy Policy</a>
<a class="text-on-surface-variant hover:text-primary transition-colors text-sm" href="#">Terms of Service</a>
<a class="text-on-surface-variant hover:text-primary transition-colors text-sm" href="#">Disclaimer</a>
</div>
<div class="flex flex-col gap-4">
<h5 class="font-label-caps text-label-caps text-on-surface">QUICK LINKS</h5>
<a class="text-primary font-semibold text-sm underline" href="/transparency">Transparency Reports</a>
<a class="text-on-surface-variant hover:text-primary transition-colors text-sm" href="/programs">Programs</a>
<a class="text-on-surface-variant hover:text-primary transition-colors text-sm" href="/live-cases">Success Stories</a>
</div>
<div class="flex flex-col gap-4">
<h5 class="font-label-caps text-label-caps text-on-surface">CONTACT</h5>
<p class="text-on-surface-variant text-sm">compliance@mhctrust.org</p>
<p class="text-on-surface-variant text-sm">+91 98765 43210</p>
<div class="flex gap-4 mt-2">
<span class="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">facebook</span>
<span class="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">alternate_email</span>
</div>
</div>
</div>
</footer>
<!-- BottomNavBar (Mobile) -->
<nav class="md:hidden bg-white/90 backdrop-blur-xl border-t border-outline-variant fixed bottom-0 w-full z-50 flex justify-around items-center px-4 py-3">
<a class="flex flex-col items-center justify-center text-on-surface-variant" href="/">
<span class="material-symbols-outlined">home</span>
<span class="text-[10px] font-bold mt-1 uppercase">Home</span>
</a>
<a class="flex flex-col items-center justify-center text-primary" href="/transparency">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">analytics</span>
<span class="text-[10px] font-bold mt-1 uppercase">Trust</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant" href="#">
<span class="material-symbols-outlined">volunteer_activism</span>
<span class="text-[10px] font-bold mt-1 uppercase">Donate</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant" href="/live-cases">
<span class="material-symbols-outlined">menu</span>
<span class="text-[10px] font-bold mt-1 uppercase">Menu</span>
</a>
</nav>
<script>
    function toggleMobileMenu() {
        const drawer = document.getElementById('mobile-drawer');
        drawer.classList.toggle('hidden');
    }

    document.addEventListener('DOMContentLoaded', () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.fade-in-up').forEach(el => {
            observer.observe(el);
        });
    });
</script>
`;

export default function Page() {
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HTML }} />;
}
