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
<main class="pt-24 pb-xxl">
<!-- Hero Section -->
<section class="px-6 md:px-margin-desktop max-w-container-max mx-auto mb-xxl">
<div class="relative overflow-hidden rounded-xl bg-primary-container text-on-primary-container p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
<div class="flex-1 z-10">
<span class="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm mb-6 uppercase tracking-widest">Empowerment Initiative</span>
<h1 class="font-headline-xl text-headline-xl md:text-5xl mb-6 leading-tight">Elevating Women Through Vocational Mastery</h1>
<p class="font-body-lg text-body-lg text-primary-fixed mb-8 opacity-90">MHC Trust provides comprehensive skills training and financial literacy programs to create sustainable livelihoods for women in underserved communities.</p>
<div class="flex flex-wrap gap-4">
<button class="cta-terracotta px-8 py-3 rounded-lg font-label-md transition-opacity">Apply for Training</button>
<button class="border border-on-primary-container text-on-primary-container px-8 py-3 rounded-lg font-label-md hover:bg-white/10 transition-colors">Learn More</button>
</div>
</div>
<div class="flex-1 w-full md:w-auto relative aspect-video md:aspect-square h-full">
<img alt="Women Empowerment Program" class="relative z-10 w-full h-full object-cover rounded-xl soft-shadow" src="https://lh3.googleusercontent.com/aida/AP1WRLsuE7v8EoVgcqtL6rEaB8qcvbqOzdz2MXDZxjK3_SbSjK9OgSzhlH9fU_O3HseoRbzpLuJlGDvnzbQC8_Mkgnf9t427702LLFM5okQOJz3DMbOpVvLNoFrzJB_doCGOQItCgnam7oP0h88rB9IcUmn44ocRZhoZZxIzjU-duqIimVpq_lhBzs0joIEAzEO3ATC8j9eCXjULcDMtjv9T5c8gpX4-mXi5mgkKRD0HFwNAfnDZtLvjCxNXnJU"/>
</div>
</div>
</section>
<!-- Main Programs Grid -->
<section class="px-6 md:px-margin-desktop max-w-container-max mx-auto mb-xxl">
<div class="text-center mb-12">
<h2 class="font-headline-lg text-headline-lg text-primary mb-4">Our Core Programs</h2>
<div class="w-24 h-1 bg-tertiary mx-auto rounded-full"></div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
<!-- Program 1: Vocational Training -->
<div class="bg-white rounded-xl overflow-hidden soft-shadow border border-outline-variant/30 flex flex-col">
<img alt="Vocational Training" class="w-full h-64 object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLvquFFown3oZkEgCzQ6xCVCztI_QTZhb4urmt6IYI76VVHEHorNPD40IKG4eVKDITwtujms1cQ_kWusrPBX7OWyoA0n8-9vzvuIIc8sLBjONtSKYvIGqv9Hh8VDGNjSDbDXSYDkhxs0LINggqHEDLJwXsOTywHp5elY7p5cRksVMg-WZxKC0b_euUZ9jvcPsXqsOezQ43vp_z-dp2yu-o0xmQMAO1_9afSIyi2OFV9XMcjNL8541-bkBms"/>
<div class="p-8">
<div class="flex items-center gap-3 mb-4">
<div class="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
<span class="material-symbols-outlined" data-icon="precision_manufacturing">precision_manufacturing</span>
</div>
<h3 class="font-headline-md text-headline-md text-primary">Vocational Training</h3>
</div>
<p class="text-on-surface-variant mb-6">Hands-on workshops in textiles, sustainable farming, and digital literacy tailored for local economic demands. Our program ensures women gain industry-standard skills for immediate employment.</p>
<ul class="space-y-3 mb-8">
<li class="flex items-center gap-2 text-on-surface-variant">
<span class="material-symbols-outlined text-secondary text-lg" data-icon="check_circle">check_circle</span>
                                Sewing &amp; Textile Design
                            </li>
<li class="flex items-center gap-2 text-on-surface-variant">
<span class="material-symbols-outlined text-secondary text-lg" data-icon="check_circle">check_circle</span>
                                Sustainable Agriculture
                            </li>
<li class="flex items-center gap-2 text-on-surface-variant">
<span class="material-symbols-outlined text-secondary text-lg" data-icon="check_circle">check_circle</span>
                                Digital &amp; Tech Literacy
                            </li>
</ul>
<button class="w-full border border-tertiary text-tertiary px-6 py-3 rounded-lg font-label-md hover:bg-tertiary hover:text-white transition-colors">Program Details</button>
</div>
</div>
<!-- Program 2: Women Empowerment -->
<div class="bg-white rounded-xl overflow-hidden soft-shadow border border-outline-variant/30 flex flex-col">
<img alt="Women Empowerment" class="w-full h-64 object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLsuE7v8EoVgcqtL6rEaB8qcvbqOzdz2MXDZxjK3_SbSjK9OgSzhlH9fU_O3HseoRbzpLuJlGDvnzbQC8_Mkgnf9t427702LLFM5okQOJz3DMbOpVvLNoFrzJB_doCGOQItCgnam7oP0h88rB9IcUmn44ocRZhoZZxIzjU-duqIimVpq_lhBzs0joIEAzEO3ATC8j9eCXjULcDMtjv9T5c8gpX4-mXi5mgkKRD0HFwNAfnDZtLvjCxNXnJU"/>
<div class="p-8">
<div class="flex items-center gap-3 mb-4">
<div class="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
<span class="material-symbols-outlined" data-icon="female">female</span>
</div>
<h3 class="font-headline-md text-headline-md text-primary">Women Empowerment</h3>
</div>
<p class="text-on-surface-variant mb-6">A holistic approach to leadership, financial independence, and community building. We provide the mentorship and resources needed for women to become leaders in their own right.</p>
<ul class="space-y-3 mb-8">
<li class="flex items-center gap-2 text-on-surface-variant">
<span class="material-symbols-outlined text-secondary text-lg" data-icon="check_circle">check_circle</span>
                                Financial Literacy &amp; Banking
                            </li>
<li class="flex items-center gap-2 text-on-surface-variant">
<span class="material-symbols-outlined text-secondary text-lg" data-icon="check_circle">check_circle</span>
                                Leadership Mentorship
                            </li>
<li class="flex items-center gap-2 text-on-surface-variant">
<span class="material-symbols-outlined text-secondary text-lg" data-icon="check_circle">check_circle</span>
                                Self-Help Group Formation
                            </li>
</ul>
<button class="w-full border border-tertiary text-tertiary px-6 py-3 rounded-lg font-label-md hover:bg-tertiary hover:text-white transition-colors">Program Details</button>
</div>
</div>
</div>
</section>
<!-- Impact & Success Section -->
<section class="bg-surface-container-low py-xxl">
<div class="px-6 md:px-margin-desktop max-w-container-max mx-auto">
<div class="flex flex-col md:flex-row gap-12 items-center">
<div class="w-full md:w-1/2 grid grid-cols-2 gap-4">
<div class="space-y-4">
<div class="bg-primary p-8 rounded-xl text-white">
<span class="text-5xl font-bold block mb-2">500+</span>
<p class="font-label-md text-lg">Women Certified Annually</p>
</div>
<div class="bg-tertiary p-8 rounded-xl text-white">
<span class="text-5xl font-bold block mb-2">85%</span>
<p class="font-label-md text-lg">Income Growth Post-Training</p>
</div>
</div>
<div class="pt-12">
<img alt="Training Success" class="w-full aspect-[3/4] object-cover rounded-xl soft-shadow" src="https://lh3.googleusercontent.com/aida/AP1WRLvquFFown3oZkEgCzQ6xCVCztI_QTZhb4urmt6IYI76VVHEHorNPD40IKG4eVKDITwtujms1cQ_kWusrPBX7OWyoA0n8-9vzvuIIc8sLBjONtSKYvIGqv9Hh8VDGNjSDbDXSYDkhxs0LINggqHEDLJwXsOTywHp5elY7p5cRksVMg-WZxKC0b_euUZ9jvcPsXqsOezQ43vp_z-dp2yu-o0xmQMAO1_9afSIyi2OFV9XMcjNL8541-bkBms"/>
</div>
</div>
<div class="w-full md:w-1/2">
<span class="text-tertiary font-label-caps text-label-caps tracking-[0.2em]">The Ripple Effect</span>
<h2 class="font-headline-xl text-headline-xl text-primary mb-6">Transforming Lives, One Skill at a Time</h2>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-8">Our vocational training is more than just learning a skill—it's about reclaiming agency. When a woman is financially independent, her entire family sees the benefit in health, education, and quality of life.</p>
<!-- Success Story -->
<div class="bg-white p-6 rounded-xl border border-outline-variant/30 soft-shadow">
<span class="material-symbols-outlined text-tertiary-container text-4xl mb-4" data-icon="format_quote">format_quote</span>
<p class="italic text-on-surface-variant mb-6 text-lg">"I never imagined I could run my own workshop. MHC Trust didn't just give me a machine; they gave me the confidence to lead."</p>
<div class="flex items-center gap-4">
<div class="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center font-bold text-primary">AS</div>
<div>
<p class="font-bold text-primary">Anjali Sharma</p>
<p class="text-label-sm opacity-70 uppercase tracking-widest">Master Artisan, Batch 2022</p>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<!-- CTA Section -->
<section class="px-6 md:px-margin-desktop max-w-container-max mx-auto py-xxl">
<div class="bg-primary rounded-xl p-12 text-center text-white relative overflow-hidden">
<div class="absolute top-0 right-0 w-64 h-64 bg-secondary rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px] opacity-40"></div>
<div class="relative z-10 max-w-2xl mx-auto">
<h2 class="font-headline-xl text-headline-xl mb-6">Invest in Her Future</h2>
<p class="font-body-lg text-body-lg mb-8 opacity-90">Your support funds vocational tools, training materials, and expert instructors for the next generation of women leaders.</p>
<div class="flex flex-col md:flex-row justify-center gap-4">
<button class="cta-terracotta px-10 py-4 rounded-lg font-bold hover:scale-105 transition-transform shadow-xl">Sponsor a Training Seat</button>
<button class="bg-white/10 border border-white/20 backdrop-blur-sm px-10 py-4 rounded-lg font-bold hover:bg-white/20 transition-all">Download Program Guide</button>
</div>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-surface-container-low border-t border-outline-variant py-xxl">
<div class="grid grid-cols-1 md:grid-cols-4 gap-gutter px-6 md:px-margin-desktop max-w-container-max mx-auto">
<div class="col-span-1 md:col-span-2">
<div class="font-headline-md text-headline-md text-primary mb-4 flex items-center gap-2">
<span class="material-symbols-outlined" data-icon="diversity_3">diversity_3</span>
                    MHC Trust
                </div>
<p class="text-on-surface-variant max-w-sm mb-6">Empowering communities through compassionate professionalism and professional skill building since 2012.</p>
<div class="flex gap-4">
<a class="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary soft-shadow hover:text-tertiary transition-colors" href="#">
<span class="material-symbols-outlined text-xl" data-icon="facebook">social_leaderboard</span>
</a>
<a class="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary soft-shadow hover:text-tertiary transition-colors" href="#">
<span class="material-symbols-outlined text-xl" data-icon="share">share</span>
</a>
</div>
</div>
<div>
<h4 class="font-label-caps text-label-caps text-primary mb-6">Quick Links</h4>
<ul class="space-y-4">
<li><a class="text-on-surface-variant hover:text-primary transition-colors" href="#">Legal</a></li>
<li><a class="text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
<li><a class="text-on-surface-variant hover:text-primary transition-colors" href="#">Annual Reports</a></li>
<li><a class="text-on-surface-variant hover:text-primary transition-colors" href="#">Careers</a></li>
</ul>
</div>
<div>
<h4 class="font-label-caps text-label-caps text-primary mb-6">Contact Us</h4>
<ul class="space-y-4">
<li class="flex items-center gap-3 text-on-surface-variant">
<span class="material-symbols-outlined text-secondary" data-icon="mail">mail</span>
                        info@mhctrust.org
                    </li>
<li class="flex items-center gap-3 text-on-surface-variant">
<span class="material-symbols-outlined text-secondary" data-icon="call">call</span>
                        +91 94119 48783
                    </li>
<li class="flex items-center gap-3 text-on-surface-variant">
<span class="material-symbols-outlined text-secondary" data-icon="location_on">location_on</span>
                        New Delhi, India
                    </li>
</ul>
</div>
</div>
<div class="max-w-container-max mx-auto px-6 md:px-margin-desktop mt-12 pt-8 border-t border-outline-variant/30 text-center">
<p class="text-label-sm text-on-surface-variant opacity-70">© 2024 MHC Trust. All rights reserved. 80G Certified NGO.</p>
</div>
</footer>
<!-- Mobile Bottom Nav -->
<nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 md:hidden bg-white/80 backdrop-blur-xl shadow-[0_-10px_30px_rgba(53,103,96,0.15)] z-50 rounded-t-xl">
<a class="flex flex-col items-center justify-center text-on-surface-variant" href="/">
<span class="material-symbols-outlined" data-icon="home">home</span>
<span class="font-label-caps text-[10px] mt-1">Home</span>
</a>
<a class="flex flex-col items-center justify-center cta-terracotta rounded-full w-12 h-12 -translate-y-4 shadow-lg" href="#">
<span class="material-symbols-outlined" data-icon="favorite" style="font-variation-settings: 'FILL' 1;">favorite</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant" href="#">
<span class="material-symbols-outlined" data-icon="chat">chat</span>
<span class="font-label-caps text-[10px] mt-1">WhatsApp</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant" href="#">
<span class="material-symbols-outlined" data-icon="menu">menu</span>
<span class="font-label-caps text-[10px] mt-1">Menu</span>
</a>
</nav>
<script>
    function toggleMobileMenu() {
        const drawer = document.getElementById('mobile-drawer');
        drawer.classList.toggle('hidden');
    }

        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 50) {
                header.classList.add('py-2');
                header.classList.remove('py-4');
            } else {
                header.classList.add('py-4');
                header.classList.remove('py-2');
            }
        });
    </script>
`;

export default function Page() {
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HTML }} />;
}
