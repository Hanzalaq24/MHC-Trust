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
<main>
<!-- Hero Section -->
<section class="relative h-[60vh] flex items-center justify-center overflow-hidden bg-primary-container">
<div class="absolute inset-0 opacity-20">
<img alt="" class="w-full h-full object-cover grayscale brightness-50" src="https://lh3.googleusercontent.com/aida/AP1WRLu5sTiYVxgv3LHvU6NKY2KtphFABI4-InnMa2Rqo1nXfo730ZUGVMTmiUgjwcO940vpcisVZns8g1lJeJ5QPYYvZqr-MaA8kA2Tf8lln02p6G_xkAkKg6C5sMJdF_Se3k-O5fodSW1ik76H-1HaZ671imDVyeDMDPEmnbKu5PcAdbUfBX8yFcWR5aXdgFpLFeZ5ZChuBd8XMVyYHE_YMU9BT3X4LWDXiAgxQsBnAi5KkF64_2ruvjknJQ"/>
</div>
<div class="relative z-10 text-center px-gutter max-w-4xl">
<span class="inline-block py-xs px-md bg-secondary-container text-on-secondary-container rounded-full font-label-sm text-label-sm mb-md uppercase tracking-widest">About Our Mission</span>
<h1 class="font-headline-xl text-headline-xl text-on-primary-container mb-lg">Empowering Communities Through Holistic Healthcare &amp; Trust</h1>
<p class="font-body-lg text-body-lg text-on-primary-container/90 max-w-2xl mx-auto">Founded on the principles of medical precision and human warmth, we are more than just a trust; we are a lifeline.</p>
</div>
</section>
<!-- Our Journey Section -->
<section class="py-xxl bg-surface">
<div class="max-w-container-max mx-auto px-gutter">
<div class="grid grid-cols-1 lg:grid-cols-2 gap-xxl items-center">
<div class="space-y-lg">
<h2 class="font-headline-lg text-headline-lg text-primary">Our Journey</h2>
<div class="w-16 h-1 terracotta-gradient rounded-full"></div>
<p class="text-on-surface-variant font-body-lg leading-relaxed">Starting as a small community initiative in 2010, MHC Trust was born from a simple observation: quality healthcare should not be a privilege. What began with a single volunteer doctor and a mobile clinic has evolved into a multi-disciplinary trust reaching thousands.</p>
<!-- Timeline Narrative -->
<div class="space-y-xl mt-xl">
<div class="flex gap-lg">
<div class="flex flex-col items-center">
<div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold z-10">2010</div>
<div class="w-0.5 h-full bg-outline-variant/30 -mt-2"></div>
</div>
<div class="pb-xl">
<h4 class="font-headline-md text-headline-md text-on-surface mb-xs">The First Clinic</h4>
<p class="text-on-surface-variant font-body-md">Opening our doors with a focus on maternal health in underserved rural districts.</p>
</div>
</div>
<div class="flex gap-lg">
<div class="flex flex-col items-center">
<div class="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-on-secondary font-bold z-10">2015</div>
<div class="w-0.5 h-full bg-outline-variant/30 -mt-2"></div>
</div>
<div class="pb-xl">
<h4 class="font-headline-md text-headline-md text-on-surface mb-xs">Expanding Horizons</h4>
<p class="text-on-surface-variant font-body-md">Launched vocational training and nutritional support programs to build self-sustaining communities.</p>
</div>
</div>
<div class="flex gap-lg">
<div class="flex flex-col items-center">
<div class="w-10 h-10 rounded-full bg-tertiary flex items-center justify-center text-on-tertiary font-bold z-10">2023</div>
</div>
<div>
<h4 class="font-headline-md text-headline-md text-on-surface mb-xs">Digital Transformation</h4>
<p class="text-on-surface-variant font-body-md">Implementing telemedicine services to bridge the gap for remote villages.</p>
</div>
</div>
</div>
</div>
<div class="relative group">
<div class="absolute -top-4 -left-4 w-full h-full bg-primary-container/10 rounded-xl -z-10 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
<img alt="Smiling children representing the community MHC Trust serves" class="rounded-xl shadow-2xl w-full h-auto object-cover border-4 border-surface aspect-[4/5]" src="https://lh3.googleusercontent.com/aida/AP1WRLs9kFvRiXOz-nV6slkkKqj5ARtDNnol9NbZJMLesT-kwEYeq0_GNPh7k52mo1npaGURWx7Pw6gP4UiMi68TuIPnFq7M66NvA9ZaF2aixQ2riRLjhm_h0D1RU1cPL2tO4gjV8caWoenOkWdsy3kfeRjv_-XgwkAzb4I5tVerlsCfvjPjtZFeGOYsEjfzrMGSrKfFPJW1maBZMvm4i9HHhZS49xyDZQLhOKnwFkehLRBgPmLOT7R55ULdvSc"/>
</div>
</div>
</div>
</section>
<!-- Why We Do What We Do - Redesigned with Quote -->
<section class="py-xxl bg-surface-container-low relative overflow-hidden">
<div class="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
<div class="max-w-container-max mx-auto px-gutter text-center mb-xxl">
<h2 class="font-headline-lg text-headline-lg text-primary mb-md">Why We Do What We Do</h2>
<div class="max-w-3xl mx-auto">
<span class="material-symbols-outlined text-secondary text-5xl mb-md opacity-30">format_quote</span>
<p class="font-headline-md text-headline-md text-on-surface italic leading-relaxed">
                        "The measure of a society is not how many people are successful, but how many people we carry forward with us. At MHC Trust, we don't just treat illnesses; we restore dignity."
                    </p>
<div class="mt-md font-label-md text-label-md text-secondary uppercase tracking-widest">— Founding Vision Statement</div>
</div>
</div>
<div class="max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-3 gap-lg">
<div class="bg-surface p-xl rounded-xl border border-outline-variant/30 tonal-shadow flex flex-col gap-md">
<div class="w-12 h-12 bg-primary-container text-on-primary-container rounded-lg flex items-center justify-center">
<span class="material-symbols-outlined">health_and_safety</span>
</div>
<h3 class="font-headline-md text-headline-md text-primary">Assured Care</h3>
<p class="text-on-surface-variant font-body-md">Clinical excellence coupled with genuine human compassion. Every patient is treated as kin.</p>
</div>
<div class="bg-primary p-xl rounded-xl text-on-primary shadow-xl flex flex-col gap-md transform md:-translate-y-4">
<div class="w-12 h-12 bg-on-primary text-primary rounded-lg flex items-center justify-center">
<span class="material-symbols-outlined">diversity_3</span>
</div>
<h3 class="font-headline-md text-headline-md">Radical Inclusivity</h3>
<p class="opacity-90 font-body-md">Service without borders, bias, or barriers. We go where others won't to ensure no one is left behind.</p>
</div>
<div class="bg-surface p-xl rounded-xl border border-outline-variant/30 tonal-shadow flex flex-col gap-md">
<div class="w-12 h-12 bg-tertiary-fixed text-on-tertiary-fixed rounded-lg flex items-center justify-center">
<span class="material-symbols-outlined">eco</span>
</div>
<h3 class="font-headline-md text-headline-md text-primary">Sustainability</h3>
<p class="text-on-surface-variant font-body-md">Building local capacity and training community leaders for long-term health independence.</p>
</div>
</div>
</section>
<!-- Meet our Leadership -->
<section class="py-xxl bg-surface">
<div class="max-w-container-max mx-auto px-gutter">
<div class="flex flex-col md:flex-row justify-between items-end mb-xl gap-md">
<div class="max-w-lg">
<h2 class="font-headline-lg text-headline-lg text-primary">Meet Our Leadership</h2>
<p class="text-on-surface-variant mt-sm">A dedicated group of healthcare professionals, social workers, and community leaders driving change through expertise and empathy.</p>
</div>
<button class="text-secondary font-label-md text-label-md flex items-center gap-xs hover:gap-sm transition-all border border-secondary/20 px-md py-sm rounded-full">
                        View Full Team <span class="material-symbols-outlined">arrow_forward</span>
</button>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-xl">
<!-- Team Card 1 -->
<div class="group">
<div class="relative overflow-hidden rounded-xl mb-md">
<img alt="Dr. Aruna Singh - Executive Director" class="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBy4MIvZqbqCGdWuNpBA4bRcxqZo3r4V8QN_eRR9RDf8a44wLwnM31QJztvkzYdF6MG7S74EXqCcWTXXOba_f_8UADCV8nf9s1LOWVq5BbauAt_KDrhWwXjopGknOVQxxfXlCXPlRkXcPsxdlvtHol7q6x1sG-sxPfJ4d0QYEEesvHpMQCwLoMe_D_zY35rdCj_GBSQDDjufRj2Qf4MjhHjkNKMMEpKfVQ4d2W1NIgyY-PiLYrpz53TD4Pgb7LRVRJlvBOtl2IwNNA"/>
<div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-lg">
<div class="space-y-sm">
<p class="text-on-primary font-body-md">Dedicated to pioneering healthcare access in rural areas for over 20 years.</p>
<div class="flex gap-md">
<a class="w-10 h-10 rounded-full bg-on-primary/20 flex items-center justify-center hover:bg-on-primary hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined text-sm">mail</span>
</a>
<a class="w-10 h-10 rounded-full bg-on-primary/20 flex items-center justify-center hover:bg-on-primary hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined text-sm">contact_page</span>
</a>
</div>
</div>
</div>
</div>
<h4 class="font-headline-md text-headline-md text-on-surface">Dr. Aruna Singh</h4>
<p class="text-secondary font-label-md text-label-md uppercase tracking-wide">Executive Director</p>
</div>
<!-- Team Card 2 -->
<div class="group">
<div class="relative overflow-hidden rounded-xl mb-md">
<img alt="Rajesh Varma - Operations Chief" class="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP-fOAD9LXrdekBCgimRjsryLWd2c7CHznIdngnw-4BwHjxcKuYlCsSIvqvKsAWxT6vzMGhIoKHtpdMrPjFceZV2pa0ZejNAH1LPha1ZXMfjafxD3FdQEPTp8OBxHoMMb_6_pAWtSu-__65tdryStIG67otUGZM4-kBbKpU1RVBQ4dqtn9ATbAoABiHs7SlrWV3UORzbu4id7RzxP69IAKYj_OvASBujd-B5hYbEhRNaNz-udYVaGlB5Wa4FKNhWWtg9D7bVYK__U"/>
<div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-lg">
<div class="space-y-sm">
<p class="text-on-primary font-body-md">Ensures our resources reach the frontline effectively and transparently.</p>
<div class="flex gap-md">
<a class="w-10 h-10 rounded-full bg-on-primary/20 flex items-center justify-center hover:bg-on-primary hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined text-sm">mail</span>
</a>
<a class="w-10 h-10 rounded-full bg-on-primary/20 flex items-center justify-center hover:bg-on-primary hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined text-sm">contact_page</span>
</a>
</div>
</div>
</div>
</div>
<h4 class="font-headline-md text-headline-md text-on-surface">Rajesh Varma</h4>
<p class="text-secondary font-label-md text-label-md uppercase tracking-wide">Operations Chief</p>
</div>
<!-- Team Card 3 -->
<div class="group">
<div class="relative overflow-hidden rounded-xl mb-md">
<img alt="Sarah Mitchell - Head of Outreach" class="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9crCsIYinFIWqyvoV_1OUZzS7I0NVB-bbeA2M0i_8egjOLbzIVSCSmYTXto3gkUhQZT5vJaRRBg_XTPDLpoNNsWNfOkNFdVOD_giLiPhLUv_cmdxT0-BrNXLuALCVCIQQ613kOHnkw7wIq_iVfiRqLdi9ArOXPVoOeqZuqZWRu7KKtazw3OVd2uzQju8-nbcrMcSbWcwtvkaxX_G1Za2xeiuNQ8myqb-32Q-Rfq0Ys2oTvg9mwuIZFuUUq1CuHOUC3aKI_bvZHkk"/>
<div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-lg">
<div class="space-y-sm">
<p class="text-on-primary font-body-md">Building bridges between urban expertise and rural needs.</p>
<div class="flex gap-md">
<a class="w-10 h-10 rounded-full bg-on-primary/20 flex items-center justify-center hover:bg-on-primary hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined text-sm">mail</span>
</a>
<a class="w-10 h-10 rounded-full bg-on-primary/20 flex items-center justify-center hover:bg-on-primary hover:text-primary transition-colors" href="#">
<span class="material-symbols-outlined text-sm">contact_page</span>
</a>
</div>
</div>
</div>
</div>
<h4 class="font-headline-md text-headline-md text-on-surface">Sarah Mitchell</h4>
<p class="text-secondary font-label-md text-label-md uppercase tracking-wide">Sarah Mitchell</p>
</div>
</div>
</div>
</section>
<!-- CTA Section -->
<section class="py-xxl bg-primary text-on-primary">
<div class="max-w-3xl mx-auto px-gutter text-center space-y-lg">
<h2 class="font-headline-lg text-headline-lg">Join Our Mission for a Healthier Future</h2>
<p class="font-body-lg text-on-primary/80">Every contribution, whether it's your time or a donation, helps us extend our reach to one more person in need.</p>
<div class="flex flex-col sm:flex-row gap-md justify-center pt-md">
<button class="bg-tertiary text-on-tertiary px-xl py-md rounded-lg font-label-md text-label-md hover:scale-105 transition-transform shadow-lg">Become a Volunteer</button>
<button class="border border-on-primary/30 px-xl py-md rounded-lg font-label-md text-label-md hover:bg-on-primary/10 transition-colors">Support Our Work</button>
</div>
</div>
</section>
</main>
<!-- Footer -->

<script>
    function toggleMobileMenu() {
        const drawer = document.getElementById('mobile-drawer');
        drawer.classList.toggle('hidden');
    }

        // Simple scroll reveal interaction
        const observerOptions = {
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100', 'translate-y-0');
                    entry.target.classList.remove('opacity-0', 'translate-y-8');
                }
            });
        }, observerOptions);

        document.querySelectorAll('section > div').forEach(section => {
            section.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-8');
            observer.observe(section);
        });
    <footer class="bg-primary text-white py-12">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
<div class="col-span-1 lg:col-span-1">
<img alt="MHC Trust Logo" class="h-14 w-auto mb-6 brightness-0 invert" src="/images/logo.svg"/>
<p class="text-white/70 leading-relaxed mb-6">
                    A registered NGO dedicated to serving humanity through professional healthcare and educational initiatives since 2014.
                </p>
<div class="flex gap-4">
<a class="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-tertiary transition-colors" href="#">
<svg class="w-5 h-5 fill-current" viewbox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
</a>
<a class="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-tertiary transition-colors" href="#">
<svg class="w-5 h-5 fill-current" viewbox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
</a>
</div>
</div>
<div>
<h4 class="font-bold text-lg mb-6">Quick Links</h4>
<ul class="space-y-4 text-white/70">
<li><a class="hover:text-tertiary transition-colors" href="/programs">Our Programs</a></li>
<li><a class="hover:text-tertiary transition-colors" href="/cases">Impact Stories</a></li>
<li><a class="hover:text-tertiary transition-colors" href="/transparency">Transparency Lab</a></li>
<li><a class="hover:text-tertiary transition-colors" href="/transparency">Annual Reports</a></li>
<li><a class="hover:text-tertiary transition-colors" href="/about">Governance</a></li>
</ul>
</div>
<div>
<h4 class="font-bold text-lg mb-6">Contact Support</h4>
<ul class="space-y-4 text-white/70">
<li class="flex items-start gap-3">
<span class="material-symbols-outlined text-tertiary">location_on</span>
<span>123 Development Hub, North Delhi, India 110001</span>
</li>
<li class="flex items-center gap-3">
<span class="material-symbols-outlined text-tertiary">call</span>
<span>+91 94119 48783</span>
</li>
<li class="flex items-center gap-3">
<span class="material-symbols-outlined text-tertiary">mail</span>
<span>care@mhctrust.in</span>
</li>
</ul>
</div>
<div>
<h4 class="font-bold text-lg mb-6">Certifications</h4>
<div class="flex flex-wrap gap-4">
<div class="bg-white/10 p-3 rounded-lg border border-white/20">
<p class="text-[10px] font-bold tracking-widest text-tertiary">80G CERTIFIED</p>
</div>
<div class="bg-white/10 p-3 rounded-lg border border-white/20">
<p class="text-[10px] font-bold tracking-widest text-tertiary">12A REGISTERED</p>
</div>
</div>
<p class="mt-6 text-sm text-white/50 leading-relaxed">
                    Donations to MHC Trust are eligible for tax exemption under section 80G of the Income Tax Act.
                </p>
</div>
</div>
<div class="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
<p class="text-sm text-white/50">© 2026 MHC Trust. Built with transparency and love.</p>
<div class="flex gap-8 text-sm text-white/50">
<a class="hover:text-white transition-colors" href="#">Privacy Policy</a>
<a class="hover:text-white transition-colors" href="#">Terms of Service</a>
<a class="hover:text-white transition-colors" href="#">Refund Policy</a>
</div>
</div>
</div>
</footer>

</script>`;

export default function Page() {
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HTML }} />;
}
