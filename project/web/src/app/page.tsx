const HTML = `<!-- Navigation -->
<nav class="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-outline-variant/30">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-4 flex items-center justify-between">
<a class="flex items-center gap-2" href="/">
<img alt="MHC Trust Logo" class="h-10 w-auto" src="/images/logo.svg"/>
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
<button class="px-6 py-2.5 rounded-lg bg-tertiary text-on-tertiary font-bold text-sm shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all">
                Donate Now
            </button>
<button class="lg:hidden text-primary">
<span class="material-symbols-outlined text-3xl">menu</span>
</button>
</div>
</div>
</nav>
<main class="pt-20">
<!-- Strategic Hero -->
<section class="relative min-h-[85vh] flex items-center overflow-hidden">
<div class="absolute inset-0 z-0">
<img alt="Hero - Child Education" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLttH3PSnC3Z-7ENHKS2wR8iijM9kYY0l-D3U94tRb8smFn1Sv2lLaz9lp0X-cjGuNJItsIZie8bWofoPzM84VN-gyUp8XWTnPk6r4X6UkKqwOsA_7OPefiKdHEjAI8DAKwzzcpbreq98L5Y8oK9kbCUypB-0mQp1bC0Af89c_bK-j4qB_cIMdug9OwvXBcoEx9Ix1sLmZNriqbNioZymL7IsAde0jfLB4MXnXPf_1ojh4f4dPwRhZMxVRY"/>
<div class="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent"></div>
</div>
<div class="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full">
<div class="max-w-2xl reveal-up active">
<span class="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold tracking-widest uppercase mb-6">Established 2014</span>
<h1 class="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
                    Empowering Lives Through <span class="text-tertiary">Compassion</span>.
                </h1>
<p class="text-lg md:text-xl text-white/90 mb-10 font-medium leading-relaxed">
                    MHC Trust is a dedicated non-profit organization focused on providing quality healthcare, transformative education, and sustainable empowerment to underserved communities.
                </p>
<div class="flex flex-wrap gap-4">
<button class="px-8 py-4 bg-tertiary text-white rounded-lg font-bold text-lg hover:bg-tertiary/90 shadow-xl transition-all">
                        Support Our Mission
                    </button>
<button class="px-8 py-4 bg-white text-primary rounded-lg font-bold text-lg hover:bg-surface-container-low transition-all flex items-center gap-2">
                        Watch Our Story
                        <span class="material-symbols-outlined">play_circle</span>
</button>
</div>
</div>
</div>
</section>
<!-- Mission Pillars -->
<section class="py-section-gap px-margin-mobile md:px-margin-desktop bg-white">
<div class="max-w-container-max mx-auto">
<div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
<div class="reveal-up">
<h2 class="text-4xl font-extrabold text-primary mb-6">Our Mission for a Better Tomorrow</h2>
<p class="text-on-surface-variant text-lg mb-8 leading-relaxed">
                        We believe that every individual deserves a life of dignity. Our comprehensive approach addresses the root causes of poverty and inequality through focused interventions in three core areas.
                    </p>
<div class="space-y-6">
<div class="flex gap-4">
<div class="h-12 w-12 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined">medical_services</span>
</div>
<div>
<h3 class="font-bold text-lg text-primary mb-1">Healthcare Access</h3>
<p class="text-on-surface-variant">Providing critical medical aid and surgeries to those who cannot afford specialized care.</p>
</div>
</div>
<div class="flex gap-4">
<div class="h-12 w-12 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined">school</span>
</div>
<div>
<h3 class="font-bold text-lg text-primary mb-1">Quality Education</h3>
<p class="text-on-surface-variant">Empowering the next generation with resources, scholarships, and modern learning tools.</p>
</div>
</div>
<div class="flex gap-4">
<div class="h-12 w-12 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined">groups</span>
</div>
<div>
<h3 class="font-bold text-lg text-primary mb-1">Social Empowerment</h3>
<p class="text-on-surface-variant">Creating sustainable livelihoods and community support systems for lasting change.</p>
</div>
</div>
</div>
</div>
<div class="reveal-up delay-200">
<img alt="Community Support" class="rounded-2xl shadow-2xl w-full aspect-square object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLsXLaWVXamgkVr4hPzvR4Ow7i9u3DfaAZU8KOKMA6xwV9qY_bGeXtHhr4g6IxfR47sOa2mlL8XGkKCxGUgmwnu0AmeBcvysU8IVo-SioPd96fjxO5n_bbI67vz-bpBRdmIoEWQ3WhXQRjWBta0Zc0xfGjBbEJMPCZxrKEo-l-PhKzNHtvvuu6E1gGzG_5WBSQfEhxOG2441mYCBZGS_G9E5hnva3_KD5SGp9ZanOhyzaLvDUkTuaABelg"/>
</div>
</div>
<!-- Impact Counters -->
<div class="grid grid-cols-2 md:grid-cols-4 gap-8 reveal-up">
<div class="p-8 rounded-2xl bg-surface-container-low text-center border border-outline-variant/30">
<div class="text-4xl md:text-5xl font-black text-primary mb-2 count-up" data-target="15000">0</div>
<div class="text-sm font-bold text-secondary uppercase tracking-widest">Lives Impacted</div>
</div>
<div class="p-8 rounded-2xl bg-surface-container-low text-center border border-outline-variant/30">
<div class="text-4xl md:text-5xl font-black text-primary mb-2 count-up" data-target="42">0</div>
<div class="text-sm font-bold text-secondary uppercase tracking-widest">Active Cases</div>
</div>
<div class="p-8 rounded-2xl bg-surface-container-low text-center border border-outline-variant/30">
<div class="text-4xl md:text-5xl font-black text-primary mb-2 count-up" data-target="120">0</div>
<div class="text-sm font-bold text-secondary uppercase tracking-widest">Villages Reached</div>
</div>
<div class="p-8 rounded-2xl bg-surface-container-low text-center border border-outline-variant/30">
<div class="text-4xl md:text-5xl font-black text-primary mb-2">80G</div>
<div class="text-sm font-bold text-secondary uppercase tracking-widest">Tax Exempt</div>
</div>
</div>
</div>
</section>
<!-- Live Cases Preview -->
<section class="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-low">
<div class="max-w-container-max mx-auto">
<div class="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 reveal-up">
<div class="max-w-xl">
<h2 class="text-4xl font-extrabold text-primary mb-4">Urgent Cases Needing Support</h2>
<p class="text-on-surface-variant text-lg leading-relaxed">Your contribution can be the difference between despair and hope. Every rupee counts towards saving a life.</p>
</div>
<a class="flex items-center gap-2 font-bold text-secondary hover:text-primary transition-colors group" href="/live-cases">
                    View All Live Cases 
                    <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</a>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
<!-- Case 1 -->
<div class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-outline-variant/20 reveal-up">
<div class="h-56 relative overflow-hidden">
<img alt="Pediatric Surgery" class="w-full h-full object-cover transition-transform duration-500 hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJK6Z8-IHf6pJUCt7Y_5Zk64-xIUW9hcuTZ3x-dOElLsKQTj54AMEcFTCFyw2VeRBUunAxKcmF0-hjlx4wZE-WBiUCJslD7Sr72tjZv4KECOeHmgRxLfIPT0C7axkyFTm7bDwa85ROY7O5YwzBIR1inY-9EDcg-qMgMjkcj0IkWUY7OAqIPV-s9zVYDQ1SRSQxJGM4fCi5gWqqDNJb6ZHn4BTs6KNR4sAj9B5aUhLCKMOdLoRZh-80m7c8pRkbhbDadxaII78YHy0"/>
<div class="absolute top-4 right-4 bg-tertiary text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Critical</div>
</div>
<div class="p-6">
<h3 class="text-xl font-bold text-primary mb-3">Pediatric Heart Surgery Fund</h3>
<p class="text-sm text-on-surface-variant mb-6 line-clamp-2">Support 5-year-old Aarav's critical heart surgery. Every contribution brings him closer to a healthy life.</p>
<div class="space-y-2 mb-6">
<div class="flex justify-between text-xs font-bold text-on-surface-variant">
<span>₹4,50,000 raised</span>
<span>90%</span>
</div>
<div class="w-full bg-surface-container-highest rounded-full h-2">
<div class="bg-secondary h-full rounded-full" style="width: 90%"></div>
</div>
<p class="text-xs text-outline font-medium text-right">Goal: ₹5,00,000</p>
</div>
<button class="w-full py-3 bg-tertiary text-white rounded-lg font-bold hover:bg-tertiary/90 transition-colors">Donate to Case</button>
</div>
</div>
<!-- Case 2 -->
<div class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-outline-variant/20 reveal-up delay-100">
<div class="h-56 relative overflow-hidden bg-primary/5 flex items-center justify-center">
<span class="material-symbols-outlined text-6xl text-primary/20">school</span>
</div>
<div class="p-6">
<h3 class="text-xl font-bold text-primary mb-3">Rural Education Initiative</h3>
<p class="text-sm text-on-surface-variant mb-6 line-clamp-2">Providing essential learning materials and infrastructure support to primary schools in remote villages.</p>
<div class="space-y-2 mb-6">
<div class="flex justify-between text-xs font-bold text-on-surface-variant">
<span>₹1,20,000 raised</span>
<span>60%</span>
</div>
<div class="w-full bg-surface-container-highest rounded-full h-2">
<div class="bg-secondary h-full rounded-full" style="width: 60%"></div>
</div>
<p class="text-xs text-outline font-medium text-right">Goal: ₹2,00,000</p>
</div>
<button class="w-full py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors">Donate to Case</button>
</div>
</div>
<!-- Case 3 -->
<div class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-outline-variant/20 reveal-up delay-200">
<div class="h-56 relative overflow-hidden bg-primary/5 flex items-center justify-center">
<span class="material-symbols-outlined text-6xl text-primary/20">water_drop</span>
</div>
<div class="p-6">
<h3 class="text-xl font-bold text-primary mb-3">Clean Water Project</h3>
<p class="text-sm text-on-surface-variant mb-6 line-clamp-2">Installing a community water purification plant to serve 500+ families with safe drinking water.</p>
<div class="space-y-2 mb-6">
<div class="flex justify-between text-xs font-bold text-on-surface-variant">
<span>₹80,000 raised</span>
<span>25%</span>
</div>
<div class="w-full bg-surface-container-highest rounded-full h-2">
<div class="bg-secondary h-full rounded-full" style="width: 25%"></div>
</div>
<p class="text-xs text-outline font-medium text-right">Goal: ₹3,20,000</p>
</div>
<button class="w-full py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors">Donate to Case</button>
</div>
</div>
</div>
</div>
</section>
</main>
<!-- Professional Footer -->
<footer class="bg-primary text-white py-section-gap">
<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
<div class="col-span-1 lg:col-span-1">
<img alt="MHC Trust Logo" class="h-10 w-auto mb-6 brightness-0 invert" src="/images/logo.svg"/>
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
<!-- Floating Action -->
<a class="fixed bottom-8 right-8 z-50 h-14 w-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform animate-bounce" href="https://wa.me/919411948783">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">chat</span>
</a>
<script>
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Count up animation
                const counters = entry.target.querySelectorAll('.count-up');
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 2000;
                    const step = target / (duration / 16);
                    let current = 0;
                    
                    const update = () => {
                        current += step;
                        if (current < target) {
                            counter.innerText = Math.ceil(current).toLocaleString();
                            requestAnimationFrame(update);
                        } else {
                            counter.innerText = target.toLocaleString();
                        }
                    };
                    update();
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
</script>`;

export default function Page() {
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HTML }} />;
}
