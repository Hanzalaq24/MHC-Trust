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

<main class="max-w-container-max mx-auto px-6 md:px-margin-desktop pt-32 pb-xxl bg-surface">
<!-- Hero & Intro -->
<section class="mb-12 text-center max-w-3xl mx-auto">
<span class="inline-block bg-surface-container-high text-primary px-4 py-1.5 rounded-full font-label-sm uppercase mb-4 tracking-wider text-xs">Our Journey in Frames</span>
<h1 class="text-4xl md:text-5xl font-extrabold mb-4 text-on-surface tracking-tight">Visualizing Change &amp; Compassion</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">Explore the moments that define our mission. From remote medical camps to community workshops, witness the tangible impact of MHC Trust across the nation.</p>
</section>

<!-- Filters Section -->
<section class="mb-12 flex flex-col md:flex-row items-center justify-between gap-md border-b border-outline-variant/30 pb-6">
<div class="flex flex-wrap items-center gap-3" id="filter-container">
<button class="px-5 py-2.5 rounded-lg font-semibold bg-primary text-white transition-all shadow-sm text-sm filter-btn" data-filter="all">All Moments</button>
<button class="px-5 py-2.5 rounded-lg font-semibold text-on-surface-variant hover:text-primary transition-all text-sm filter-btn" data-filter="medical">Medical Camps</button>
<button class="px-5 py-2.5 rounded-lg font-semibold text-on-surface-variant hover:text-primary transition-all text-sm filter-btn" data-filter="workshops">Community Workshops</button>
<button class="px-5 py-2.5 rounded-lg font-semibold text-on-surface-variant hover:text-primary transition-all text-sm filter-btn" data-filter="outreach">Rural Outreach</button>
<button class="px-5 py-2.5 rounded-lg font-semibold text-on-surface-variant hover:text-primary transition-all text-sm filter-btn" data-filter="training">Skills Training</button>
</div>
<div class="flex items-center gap-2 text-on-surface-variant font-semibold text-sm">
<span class="material-symbols-outlined text-[18px]">grid_view</span>
<span>24 Items Displayed</span>
</div>
</section>

<!-- Masonry / Columns Grid (Matching Mockup Columns exactly) -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start" id="gallery-grid">
  <!-- Column 1 -->
  <div class="flex flex-col gap-8">
    <!-- Card 1: Doctor Camp -->
    <div class="gallery-card group overflow-hidden bg-white rounded-2xl shadow-[0px_4px_20px_rgba(99,54,131,0.04)] border border-outline-variant/20 transition-all duration-300 hover:shadow-[0px_8px_30px_rgba(99,54,131,0.08)]" data-category="medical">
      <div class="relative overflow-hidden">
        <img class="object-cover w-full aspect-[3/4]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjRHyKGFkHlCEjsupynR9oH7XW_nas49VsM64GhyhxXBIUPMq71jZxIs2n8HJYgGtSe49UrS6Pk3QEF6m9Cj7wYayeavG-1xxj5H-9CGE0J-RNahIPXdoJQxVMPSy5oC-nm6i-QRvTRzZwGiPcf0z9cLRUg9M6XAPlIanv2kijH8zAMzkzeoQi5l2-zLWaFtyTYdopynIeBT3bXFl73sMyHNt4kfZADEdVzwFqskTaLYvqV93vlGyTEFJjnlZ5WsbgPdmxSery20Q"/>
      </div>
      <div class="p-5 bg-white flex justify-between items-center border-t border-outline-variant/10">
        <span class="text-sm font-semibold text-[#80280d]">March 2024</span>
        <span class="material-symbols-outlined text-primary text-xl cursor-pointer hover:scale-110 transition-transform">zoom_in</span>
      </div>
    </div>

    <!-- Card 2: Community Workshops -->
    <div class="gallery-card group overflow-hidden bg-white rounded-2xl shadow-[0px_4px_20px_rgba(99,54,131,0.04)] border border-outline-variant/20 transition-all duration-300 hover:shadow-[0px_8px_30px_rgba(99,54,131,0.08)]" data-category="workshops">
      <div class="relative overflow-hidden">
        <img class="object-cover w-full aspect-[4/5]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEg6TLkkGIcCleS58rqDRRMgBQ2VfMKWfXb45_KdS2qmTzUeOGzrC6UqW2iFmLwelRvm1IuNurhX0UHXJuMtLBfqaSy1Lsq9uTSOd5kjD5xyT_hW_duqNdxBWfEslURdyg6Qx_fKCoJTH528YxDIz2DA6eVkl9cVbD1PqkZohuhGCV86e7bCrAZGjN4wsjkxOQ2n4SkXMETyI6R_CWgouzF1-2xmowKNimg65Zqjq4CONjdKoLytN_dICchbXhoScTzxx8zNGJG1o"/>
      </div>
      <div class="p-5 bg-white flex justify-between items-center border-t border-outline-variant/10">
        <span class="text-sm font-semibold text-[#80280d]">January 2024</span>
        <span class="material-symbols-outlined text-primary text-xl cursor-pointer hover:scale-110 transition-transform">zoom_in</span>
      </div>
    </div>
  </div>

  <!-- Column 2 -->
  <div class="flex flex-col gap-8">
    <!-- Card 3: Rural Outreach (Ambulance) -->
    <div class="gallery-card group overflow-hidden bg-white rounded-2xl shadow-[0px_4px_20px_rgba(99,54,131,0.04)] border border-outline-variant/20 transition-all duration-300 hover:shadow-[0px_8px_30px_rgba(99,54,131,0.08)]" data-category="outreach">
      <div class="relative overflow-hidden">
        <img class="object-cover w-full aspect-[3/2]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNarWczGK_x7N4FfkTnefGZxXEu3MmG0gJcRCi6oqtFxufLH39g75V24vlszuzWkPunIkMEEzandMTvqb1WM43FOOGTowN6AisPIwygFzuB07BTvDEm2Kfnh_LeVSEMjy0PPr7Bd0NiTLwJPwhX7kndJXCYI9uo9IHyLXSX4aQyFa76LVB8gWuWM_gQ7ymt1x9uzz-F02egXPc0mLR1jQqk3JUBoub7b4Tb_mvPXjZzQLeMEFGKxu6nWF40aUI5YayYyXiY6gJ0ZA"/>
      </div>
      <div class="p-5 bg-white flex justify-between items-center border-t border-outline-variant/10">
        <span class="text-sm font-semibold text-[#80280d]">February 2024</span>
        <span class="material-symbols-outlined text-primary text-xl cursor-pointer hover:scale-110 transition-transform">zoom_in</span>
      </div>
    </div>

    <!-- Card 4: Skills Training (First Aid Dummy) -->
    <div class="gallery-card group overflow-hidden bg-white rounded-2xl shadow-[0px_4px_20px_rgba(99,54,131,0.04)] border border-outline-variant/20 transition-all duration-300 hover:shadow-[0px_8px_30px_rgba(99,54,131,0.08)]" data-category="training">
      <div class="relative overflow-hidden">
        <img class="object-cover w-full aspect-square" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCT4Oq12K9CNSKxpFLGfxTR1R4fOZDVmswFnqGaopPhR2_JHpevTSDekFHHZ7VVPElveCQ36T_GSGE3QzGLLa4nM5xe3ih5J-_5Yo_uJsnoCYDvorWHkLOaQtyIOIiCSRSjXJ_dXNKtnh2ueiC_4bfs5cXuuPifUPvL4xo1RSnj9bbw1vX1HyB68yfAzqdSY-Wd4JPXm_wc_52s9isqJssjBi3uB3OfPBqCV9AYQ2aubv8ha8JDSui279Z1TtmrCDb5PxK7lFtUTDc"/>
      </div>
      <div class="p-5 bg-white flex justify-between items-center border-t border-outline-variant/10">
        <span class="text-sm font-semibold text-[#80280d]">December 2023</span>
        <span class="material-symbols-outlined text-primary text-xl cursor-pointer hover:scale-110 transition-transform">zoom_in</span>
      </div>
    </div>
  </div>

  <!-- Column 3 -->
  <div class="flex flex-col gap-8">
    <!-- Card 5: Medical Camps (Child Vaccine) -->
    <div class="gallery-card group overflow-hidden bg-white rounded-2xl shadow-[0px_4px_20px_rgba(99,54,131,0.04)] border border-outline-variant/20 transition-all duration-300 hover:shadow-[0px_8px_30px_rgba(99,54,131,0.08)]" data-category="medical">
      <div class="relative overflow-hidden">
        <img class="object-cover w-full aspect-square" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7InSBZ7_irJJykBLL7EAZcskSH03KyU7RdJuB3YG6vyu0Z2DGJDUfjuSMqH4VvnBPeYVqMsG0m2pfD-L3i1Ci6RQ8SQGaq0Ze9Rrq2TRRQIM-zlnqkOjcVg1iHnccjhBQegQEcIHwKMVa82sD4PHsG8Le4z55DzgzpafFKjfFkVa-kug7S1a7wKZH56C52o7UZzV_9yI8corBVCH0axzmshm2gCMf68c84u_ud39CHobNXJ0YnRPMOo4e4ZNX-sJPRFM4SGiBngc"/>
      </div>
      <div class="p-5 bg-white flex justify-between items-center border-t border-outline-variant/10">
        <span class="text-sm font-semibold text-[#80280d]">November 2023</span>
        <span class="material-symbols-outlined text-primary text-xl cursor-pointer hover:scale-110 transition-transform">zoom_in</span>
      </div>
    </div>

    <!-- Card 6: Community Workshops (Circle Lawn) -->
    <div class="gallery-card group overflow-hidden bg-white rounded-2xl shadow-[0px_4px_20px_rgba(99,54,131,0.04)] border border-outline-variant/20 transition-all duration-300 hover:shadow-[0px_8px_30px_rgba(99,54,131,0.08)]" data-category="workshops">
      <div class="relative overflow-hidden">
        <img class="object-cover w-full aspect-[3/2]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMsrw6WaKX68Zr4Xl9kwt5koxe_wlKLEbXOJOqnPL5rmLmqOrGQ7BqlR6NKJ2-tIKca4oTK_oZTvBexrSBHT4opTjHCwAYCdInOHI8wBj-QD3zDrAMBEk_kgrn8-EG8nAeC7hTOlJBNHp-5wKrq62NlXwRVjzghi_TAKiIt-cBZxwtpk736KJmOcN6PyyCNBeJfvQsNe_nnrXnoEJqK_7WX27IoMw3Mb1kHb_4cyDP7XD4B6yaXqNRlXj7PW9cQ6yVLD20-0oS4F8"/>
      </div>
      <div class="p-5 bg-white flex justify-between items-center border-t border-outline-variant/10">
        <span class="text-sm font-semibold text-[#80280d]">October 2023</span>
        <span class="material-symbols-outlined text-primary text-xl cursor-pointer hover:scale-110 transition-transform">zoom_in</span>
      </div>
    </div>
  </div>
</div>

<!-- Load More / Pagination -->
<div class="mt-16 text-center">
<button class="inline-flex items-center gap-2 px-12 py-3.5 rounded-lg border border-primary text-primary font-semibold hover:bg-primary/5 transition-all">
<span>View More Experiences</span>
<span class="material-symbols-outlined text-lg">arrow_downward</span>
</button>
</div>
</main>

<!-- Footer (Shared Component) -->
<footer class="w-full bg-[#fff0fb] border-t border-outline-variant/20 text-[#231823] font-sans">
  <div class="max-w-container-max mx-auto px-6 md:px-margin-desktop py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
    <!-- Brand / About -->
    <div class="flex flex-col gap-4">
      <div class="text-2xl font-extrabold text-primary">MHC Trust</div>
      <p class="text-sm text-on-surface-variant leading-relaxed">
        Providing holistic healthcare through transparency, medical precision, and human warmth.
      </p>
    </div>

    <!-- Explore -->
    <div class="flex flex-col gap-3 text-sm">
      <h4 class="font-bold text-primary mb-2">Explore</h4>
      <a class="text-on-surface-variant hover:text-primary transition-colors" href="/programs">Programs</a>
      <a class="font-bold text-[#80280d] transition-colors" href="/gallery">Impact</a>
      <a class="text-on-surface-variant hover:text-primary transition-colors" href="#">Annual Review</a>
    </div>

    <!-- Support -->
    <div class="flex flex-col gap-3 text-sm">
      <h4 class="font-bold text-primary mb-2">Support</h4>
      <a class="text-on-surface-variant hover:text-primary transition-colors" href="#">Support Hub</a>
      <a class="text-on-surface-variant hover:text-primary transition-colors" href="/transparency">Transparency Report</a>
      <a class="text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
    </div>

    <!-- Crisis Support -->
    <div class="flex flex-col gap-2 text-sm">
      <h4 class="font-bold text-primary mb-2 flex items-center gap-1.5">
        <span class="text-red-600 font-extrabold text-lg leading-none">*</span>
        Emergency Contact
      </h4>
      <p class="text-on-surface-variant">
        Available 24/7 for urgent medical coordination.
      </p>
    </div>
  </div>

  <!-- Copyright -->
  <div class="border-t border-outline-variant/30 py-6 text-center text-xs text-on-surface-variant">
    © 2024 MHC Trust. Committed to holistic healthcare and transparent care.
  </div>
</footer>

<script>
    function toggleMobileMenu() {
        const drawer = document.getElementById('mobile-drawer');
        drawer.classList.toggle('hidden');
    }

        // Simple Gallery Filter Logic
        const filterBtns = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');
                
                // Update button styles
                filterBtns.forEach(b => {
                    b.classList.remove('bg-primary', 'text-white', 'shadow-sm');
                    b.classList.add('text-on-surface-variant');
                });
                btn.classList.add('bg-primary', 'text-white', 'shadow-sm');
                btn.classList.remove('text-on-surface-variant');

                // Filter items
                galleryItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    const parentColumn = item.parentElement;
                    
                    if (filter === 'all' || category === filter) {
                        item.classList.remove('hidden');
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    } else {
                        item.classList.add('hidden');
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.95)';
                    }
                });
            });
        });
</script>
`;

export default function Page() {
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HTML }} />;
}
