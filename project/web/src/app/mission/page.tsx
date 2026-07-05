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
<main class="pt-20">
<!-- Hero Section -->
<section class="relative min-h-[70vh] flex items-center overflow-hidden bg-primary py-xxl">
<div class="absolute inset-0 z-0">
<div class="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent z-10"></div>
<img alt="Community Support" class="w-full h-full object-cover opacity-40" src="https://lh3.googleusercontent.com/aida/AP1WRLttH3PSnC3Z-7ENHKS2wR8iijM9kYY0l-D3U94tRb8smFn1Sv2lLaz9lp0X-cjGuNJItsIZie8bWofoPzM84VN-gyUp8XWTnPk6r4X6UkKqwOsA_7OPefiKdHEjAI8DAKwzzcpbreq98L5Y8oK9kbCUypB-0mQp1bC0Af89c_bK-j4qB_cIMdug9OwvXBcoEx9Ix1sLmZNriqbNioZymL7IsAde0jfLB4MXnXPf_1ojh4f4dPwRhZMxVRY"/>
</div>
<div class="relative z-20 px-6 md:px-margin-desktop max-w-container-max mx-auto w-full">
<div class="max-w-3xl">
<div class="flex items-center gap-2 mb-6">
<span class="h-px w-12 bg-primary-fixed"></span>
<span class="text-primary-fixed font-label-md text-label-md tracking-widest uppercase">MHC Trust Evolution</span>
</div>
<h1 class="font-headline-xl text-headline-xl md:text-5xl text-white leading-tight mb-8">Redefining Philanthropy Through Compassionate Professionalism</h1>
<p class="font-body-lg text-body-lg text-white/90 max-w-xl leading-relaxed">
                    We are dedicated to bridging the gap between privilege and basic human rights. At MHC Trust, we don't just provide relief; we build sustainable pathways for empowerment and growth.
                </p>
<div class="mt-10 flex flex-wrap gap-4">
<button class="bg-white text-primary px-8 py-4 rounded-full font-bold shadow-xl hover:scale-105 transition-transform">Explore Our Impact</button>
<button class="border border-white/40 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors">Our Annual Report</button>
</div>
</div>
</div>
</section>
<!-- The Mission -->
<section class="py-xxl px-6 md:px-margin-desktop max-w-container-max mx-auto">
<div class="flex flex-col md:flex-row gap-xl items-center">
<div class="w-full md:w-1/2">
<h2 class="font-headline-lg text-headline-lg text-primary mb-8">The Core Mandate</h2>
<p class="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mb-8">
                    Our mission is to foster an inclusive society where every individual has access to quality healthcare, holistic education, and dignified social welfare. We operate with radical transparency and deep-rooted empathy.
                </p>
<div class="space-y-4">
<div class="flex items-start gap-4 p-4 rounded-xl hover:bg-surface-container transition-colors">
<span class="material-symbols-outlined text-primary bg-primary-fixed p-2 rounded-lg">verified</span>
<div>
<h4 class="font-label-md text-label-md text-primary font-bold">Sustainable Impact</h4>
<p class="text-on-surface-variant text-sm mt-1">Focusing on long-term solutions rather than temporary fixes.</p>
</div>
</div>
<div class="flex items-start gap-4 p-4 rounded-xl hover:bg-surface-container transition-colors">
<span class="material-symbols-outlined text-primary bg-primary-fixed p-2 rounded-lg">account_balance_wallet</span>
<div>
<h4 class="font-label-md text-label-md text-primary font-bold">Ethical Stewardship</h4>
<p class="text-on-surface-variant text-sm mt-1">100% of public donations are directly applied to our programs.</p>
</div>
</div>
</div>
</div>
<div class="w-full md:w-1/2 relative">
<div class="aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
<img alt="Medical Checkup" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLu4aKsj17JHZUE7CA44P6gvhYNZ9jj_BTfXhKJv6rg_aZL3lagIUxtyeDF5uSimXxiBxde_EtfYysJjJ70Y4TQ5KQZgTJe3XbnbC_DzQ4go1HFZa7GbwhGvBAqrlHG6E66uE8Lz8p5uJw4Z6Nk2bK3TEDLRMomrJ4UxYNT_6kGqculjnviRHdz6IZduroVlYqP7ahJbJT6z-R0AydgHhxXgagRHSf0KjtTxLgPOFuhStXPMAVA1IFSuiuE"/>
</div>
<div class="absolute -bottom-8 -right-4 md:-right-8 glass-panel p-8 rounded-2xl shadow-xl max-w-[280px]">
<div class="flex items-center gap-2 text-primary mb-2">
<span class="material-symbols-outlined font-bold">groups</span>
<span class="font-bold">Community Reach</span>
</div>
<p class="font-headline-md text-headline-md text-primary">15,000+</p>
<p class="text-on-surface-variant text-sm font-medium">Individuals served through our integrated health and education camps this year.</p>
</div>
</div>
</div>
</section>
<!-- The Three Core Pillars -->
<section class="bg-surface-container-low py-xxl px-6 md:px-margin-desktop">
<div class="max-w-container-max mx-auto">
<div class="text-center mb-16">
<h2 class="font-headline-lg text-headline-lg text-primary mb-4">Our Three Core Pillars</h2>
<p class="text-on-surface-variant max-w-2xl mx-auto text-lg">A focused, three-pronged approach to breaking the cycle of poverty.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
<!-- Pillar 1: Healthcare -->
<div class="pillar-card bg-white p-10 rounded-2xl shadow-[0px_8px_30px_rgba(99,54,131,0.06)] flex flex-col items-center text-center">
<div class="w-20 h-20 bg-primary-fixed rounded-2xl flex items-center justify-center text-primary mb-8">
<span class="material-symbols-outlined text-4xl" style="font-variation-settings: 'FILL' 1;">medical_services</span>
</div>
<h3 class="font-headline-md text-headline-md text-primary mb-4">Healthcare</h3>
<p class="text-on-surface-variant leading-relaxed mb-6">
                        Providing specialized medical camps, mobile clinics, and subsidizing critical surgeries for underprivileged families with a focus on maternal and neonatal care.
                    </p>
<a class="mt-auto text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all" href="#">
                        Learn More <span class="material-symbols-outlined">arrow_forward</span>
</a>
</div>
<!-- Pillar 2: Education -->
<div class="pillar-card bg-primary p-10 rounded-2xl shadow-xl flex flex-col items-center text-center text-white">
<div class="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-8 border border-white/20">
<span class="material-symbols-outlined text-4xl" style="font-variation-settings: 'FILL' 1;">school</span>
</div>
<h3 class="font-headline-md text-headline-md mb-4">Education</h3>
<p class="text-white/80 leading-relaxed mb-6">
                        Bridging the digital divide and providing vocational training to ensure the youth are prepared for the modern workforce through our "Future-Ready" program.
                    </p>
<a class="mt-auto text-white font-bold flex items-center gap-2 hover:gap-4 transition-all" href="#">
                        View Programs <span class="material-symbols-outlined">arrow_forward</span>
</a>
</div>
<!-- Pillar 3: Empowerment -->
<div class="pillar-card bg-white p-10 rounded-2xl shadow-[0px_8px_30px_rgba(99,54,131,0.06)] flex flex-col items-center text-center">
<div class="w-20 h-20 bg-secondary-fixed rounded-2xl flex items-center justify-center text-secondary mb-8">
<span class="material-symbols-outlined text-4xl" style="font-variation-settings: 'FILL' 1;">diversity_3</span>
</div>
<h3 class="font-headline-md text-headline-md text-primary mb-4">Empowerment</h3>
<p class="text-on-surface-variant leading-relaxed mb-6">
                        Legal aid, women's empowerment initiatives, and building community-led cooperatives to ensure financial independence and social justice.
                    </p>
<a class="mt-auto text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all" href="#">
                        Discover More <span class="material-symbols-outlined">arrow_forward</span>
</a>
</div>
</div>
</div>
</section>
<!-- Foundational Values -->
<section class="py-xxl px-6 md:px-margin-desktop max-w-container-max mx-auto text-center">
<h2 class="font-headline-lg text-headline-lg text-primary mb-16">The Values That Guide Us</h2>
<div class="grid grid-cols-1 md:grid-cols-3 gap-12">
<div class="space-y-4">
<div class="mx-auto w-12 h-1 bg-primary mb-6"></div>
<h4 class="font-headline-md text-headline-md text-primary">Integrity</h4>
<p class="text-on-surface-variant leading-relaxed">Radical transparency in all financial dealings, with annual public audits and 80G certification compliance.</p>
</div>
<div class="space-y-4">
<div class="mx-auto w-12 h-1 bg-primary mb-6"></div>
<h4 class="font-headline-md text-headline-md text-primary">Inclusivity</h4>
<p class="text-on-surface-variant leading-relaxed">Serving humanity without prejudice to religion, caste, or background. We believe in universal dignity.</p>
</div>
<div class="space-y-4">
<div class="mx-auto w-12 h-1 bg-primary mb-6"></div>
<h4 class="font-headline-md text-headline-md text-primary">Agility</h4>
<p class="text-on-surface-variant leading-relaxed">The professional capacity to respond rapidly to emerging humanitarian crises with strategic precision.</p>
</div>
</div>
</section>
<!-- Call to Action -->
<section class="mb-xxl px-6 md:px-margin-desktop max-w-container-max mx-auto">
<div class="bg-primary-container rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
<div class="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
<div class="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
<h2 class="font-headline-xl text-headline-xl text-on-primary-container mb-6 relative z-10">Join the Evolution of Giving</h2>
<p class="text-on-primary-container/80 max-w-2xl mx-auto mb-10 text-lg relative z-10">
                Your partnership fuels our mission. Together, we can create a world where professionalism and compassion work hand in hand.
            </p>
<div class="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
<button class="bg-primary text-on-primary font-bold px-12 py-5 rounded-full hover:scale-105 transition-all shadow-lg">Become a Monthly Donor</button>
<button class="border-2 border-primary text-primary font-bold px-12 py-5 rounded-full hover:bg-primary/5 transition-all">Volunteer Your Expertise</button>
</div>
</div>
</section>
</main>
<footer class="bg-surface-container-low border-t border-outline-variant/30 py-xxl w-full">
<div class="grid grid-cols-1 md:grid-cols-4 gap-gutter px-6 md:px-margin-desktop max-w-container-max mx-auto">
<div class="md:col-span-1">
<div class="font-headline-md text-headline-md text-primary mb-6">MHC Trust</div>
<p class="text-on-surface-variant font-body-md text-body-md leading-relaxed">
                Empowering the new generation through compassionate professionalism and strategic humanitarian action.
            </p>
</div>
<div>
<h5 class="font-label-md text-label-md text-primary uppercase tracking-wider mb-8">Navigation</h5>
<ul class="flex flex-col gap-4">
<li><a class="text-on-surface-variant hover:text-primary transition-all" href="/mission">Our Mission</a></li>
<li><a class="text-on-surface-variant hover:text-primary transition-all" href="/live-cases">Impact Stories</a></li>
<li><a class="text-on-surface-variant hover:text-primary transition-all" href="#">Transparency</a></li>
<li><a class="text-on-surface-variant hover:text-primary transition-all" href="#">Careers</a></li>
</ul>
</div>
<div>
<h5 class="font-label-md text-label-md text-primary uppercase tracking-wider mb-8">Programs</h5>
<ul class="flex flex-col gap-4">
<li><a class="text-on-surface-variant hover:text-primary transition-all" href="#">Medical Outreach</a></li>
<li><a class="text-on-surface-variant hover:text-primary transition-all" href="#">Digital Literacy</a></li>
<li><a class="text-on-surface-variant hover:text-primary transition-all" href="#">Legal Aid Center</a></li>
<li><a class="text-on-surface-variant hover:text-primary transition-all" href="#">Emergency Relief</a></li>
</ul>
</div>
<div>
<h5 class="font-label-md text-label-md text-primary uppercase tracking-wider mb-8">Newsletter</h5>
<p class="text-sm text-on-surface-variant mb-6">Receive monthly updates on our impact.</p>
<div class="flex gap-2">
<input class="bg-white border border-outline-variant rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-primary focus:outline-none" placeholder="Email address" type="email"/>
<button class="bg-primary text-on-primary p-2 rounded-lg"><span class="material-symbols-outlined">send</span></button>
</div>
<p class="text-on-surface-variant font-label-sm text-label-sm mt-8 opacity-60">80G Certified NGO. Reg No: IV-293/2014</p>
</div>
</div>
<div class="mt-16 border-t border-outline-variant/30 pt-8 text-center px-6 md:px-margin-desktop max-w-container-max mx-auto">
<p class="text-on-surface-variant font-label-sm text-label-sm opacity-60">© 2024 MHC Trust. Developed for a brighter tomorrow.</p>
</div>
</footer>
<!-- Mobile Navigation (Bottom Bar) -->
<div class="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 md:hidden bg-white/90 backdrop-blur-xl border-t border-outline-variant/20 z-50">
<a class="flex flex-col items-center justify-center text-primary" href="/">
<span class="material-symbols-outlined">home</span>
<span class="text-[10px] mt-1 font-bold">Home</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant" href="#">
<span class="material-symbols-outlined">volunteer_activism</span>
<span class="text-[10px] mt-1 font-bold">Programs</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant" href="#">
<span class="material-symbols-outlined">payments</span>
<span class="text-[10px] mt-1 font-bold">Donate</span>
</a>
<a class="flex flex-col items-center justify-center text-on-surface-variant" href="#">
<span class="material-symbols-outlined">menu</span>
<span class="text-[10px] mt-1 font-bold">More</span>
</a>
</div>
<script>
    function toggleMobileMenu() {
        const drawer = document.getElementById('mobile-drawer');
        drawer.classList.toggle('hidden');
    }

    window.onscroll = function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.classList.add('shadow-md', 'bg-white/95');
            header.classList.remove('bg-white/80');
        } else {
            header.classList.remove('shadow-md', 'bg-white/95');
            header.classList.add('bg-white/80');
        }
    };
</script>
`;

export default function Page() {
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HTML }} />;
}
