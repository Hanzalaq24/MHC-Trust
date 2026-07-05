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
<main class="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-xl">
<!-- Page Header -->
<div class="mb-xl flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
<div>
<h2 class="font-headline-xl text-headline-xl text-primary mb-xs" id="page-title">Patient Assistance Application</h2>
<p class="text-on-surface-variant font-body-lg text-body-lg" id="page-subtitle">Please fill out the form below for medical aid eligibility review.</p>
</div>
<div class="flex gap-sm no-print">
<button class="flex items-center gap-xs px-md py-sm rounded-lg border border-outline text-primary font-label-md hover:bg-surface-container transition-colors" onclick="window.print()">
<span class="material-symbols-outlined text-[20px]">print</span> Print Form
            </button>
</div>
</div>
<form class="space-y-lg" id="application-form" onsubmit="submitForm(event)">
<!-- Section 1: Personal Info & Photo -->
<div class="grid grid-cols-1 lg:grid-cols-12 gap-lg">
<div class="lg:col-span-9 bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-surface-container">
<div class="flex items-center gap-sm mb-md pb-xs border-b border-surface-container">
<span class="material-symbols-outlined text-primary">person</span>
<h3 class="font-headline-md text-headline-md text-primary" data-hi="व्यक्तिगत जानकारी">Personal Information</h3>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-md">
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" data-hi="आवेदक का नाम">Applicant Name</label>
<input class="w-full bg-surface-container-low border border-outline-variant rounded-lg p-md focus:border-primary focus:ring-1 focus:ring-primary transition-all" type="text" id="input-name"/>
</div>
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" data-hi="आधार नंबर">Aadhaar Number</label>
<input class="w-full bg-surface-container-low border border-outline-variant rounded-lg p-md focus:border-primary focus:ring-1 focus:ring-primary transition-all" type="text" id="input-aadhaar"/>
</div>
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" data-hi="मोबाइल नंबर">Mobile Number</label>
<input class="w-full bg-surface-container-low border border-outline-variant rounded-lg p-md focus:border-primary focus:ring-1 focus:ring-primary transition-all" type="tel" id="input-phone"/>
</div>
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" data-hi="पता (एड्रेस)">Residential Address</label>
<textarea class="w-full bg-surface-container-low border border-outline-variant rounded-lg p-md focus:border-primary focus:ring-1 focus:ring-primary transition-all" rows="1" id="input-address"></textarea>
</div>
</div>
</div>
<!-- Photo Upload -->
<div class="lg:col-span-3">
<div class="border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center p-xl bg-surface-container-lowest h-full min-h-[220px] group hover:border-primary transition-colors cursor-pointer relative overflow-hidden text-center shadow-sm">
<span class="material-symbols-outlined text-outline-variant group-hover:text-primary text-[48px] mb-md transition-colors">add_a_photo</span>
<p class="font-label-md text-on-surface-variant" data-hi="पासपोर्ट फोटो">Passport Size Photo</p>
<p class="text-label-sm text-outline mt-xs" data-hi="(यहाँ क्लिक करें)">(Click to upload)</p>
<input class="absolute inset-0 opacity-0 cursor-pointer" type="file"/>
</div>
</div>
</div>
<!-- Section 2: Medical Context -->
<div class="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-surface-container">
<div class="flex items-center gap-sm mb-md pb-xs border-b border-surface-container">
<span class="material-symbols-outlined text-secondary">clinical_notes</span>
<h3 class="font-headline-md text-headline-md text-secondary" data-hi="ऑफिस आने का कारण">Reason for Assistance</h3>
</div>
<textarea class="w-full bg-surface-container-low border border-outline-variant rounded-lg p-md focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="Describe the medical condition or assistance required..." rows="4" id="input-medical"></textarea>
</div>
<!-- Section 3 & 4: Composition and Status -->
<div class="grid grid-cols-1 lg:grid-cols-2 gap-lg">
<!-- Family Composition -->
<div class="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-surface-container">
<div class="flex items-center gap-sm mb-md pb-xs border-b border-surface-container">
<span class="material-symbols-outlined text-primary">groups</span>
<h3 class="font-headline-md text-headline-md text-primary" data-hi="परिवार की संरचना">Family Composition</h3>
</div>
<div class="grid grid-cols-4 gap-md items-end">
<div class="space-y-xs">
<label class="text-label-sm text-on-surface-variant font-label-md" data-hi="जवान">Adults</label>
<input class="w-full bg-surface-container-low border border-outline-variant rounded-lg p-sm" type="number" id="input-adults" oninput="calculateTotal()"/>
</div>
<div class="space-y-xs">
<label class="text-label-sm text-on-surface-variant font-label-md" data-hi="महिलाएं">Women</label>
<input class="w-full bg-surface-container-low border border-outline-variant rounded-lg p-sm" type="number" id="input-women" oninput="calculateTotal()"/>
</div>
<div class="space-y-xs">
<label class="text-label-sm text-on-surface-variant font-label-md" data-hi="बच्चे">Children</label>
<input class="w-full bg-surface-container-low border border-outline-variant rounded-lg p-sm" type="number" id="input-children" oninput="calculateTotal()"/>
</div>
<div class="space-y-xs bg-surface-container rounded-lg p-sm flex flex-col items-center">
<span class="text-label-sm text-on-surface-variant font-bold" data-hi="कुल">Total</span>
<span class="text-headline-md font-bold text-primary" id="total-members">0</span>
</div>
</div>
</div>
<!-- Financial Status -->
<div class="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-surface-container">
<div class="flex items-center gap-sm mb-md pb-xs border-b border-surface-container">
<span class="material-symbols-outlined text-tertiary">account_balance_wallet</span>
<h3 class="font-headline-md text-headline-md text-tertiary" data-hi="वित्तीय स्थिति">Financial Status</h3>
</div>
<div class="space-y-md">
<div class="flex justify-between items-center bg-surface-container-low p-md rounded-lg">
<label class="text-label-md font-label-md" data-hi="कमाने वाले कितने हैं?">Earning Members</label>
<input class="w-20 bg-white border border-outline-variant rounded-lg p-sm text-center" type="number" id="input-earning"/>
</div>
<div class="flex justify-between items-center bg-surface-container-low p-md rounded-lg">
<label class="text-label-md font-label-md" data-hi="मासिक आय (₹)">Monthly Income (₹)</label>
<input class="w-32 bg-white border border-outline-variant rounded-lg p-sm text-center" type="number" id="input-income"/>
</div>
</div>
</div>
</div>
<!-- Section 5: Housing & Welfare -->
<div class="grid grid-cols-1 lg:grid-cols-2 gap-lg">
<div class="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-surface-container border-t-4 border-t-tertiary">
<h4 class="font-label-md text-tertiary uppercase tracking-wider mb-md" data-hi="आवास की जानकारी">Housing Information</h4>
<div class="flex flex-wrap gap-lg mb-md">
<label class="flex items-center gap-sm cursor-pointer">
<input class="w-5 h-5 text-tertiary focus:ring-tertiary" name="housing" type="radio" value="owned" id="housing-owned"/>
<span class="font-body-md" data-hi="अपना घर">Owned</span>
</label>
<label class="flex items-center gap-sm cursor-pointer">
<input class="w-5 h-5 text-tertiary focus:ring-tertiary" name="housing" type="radio" value="rented" id="housing-rented"/>
<span class="font-body-md" data-hi="किराये का">Rented</span>
</label>
</div>
<div class="flex items-center justify-between pt-md border-t border-surface-container">
<label class="text-label-md font-label-md" data-hi="किराया (₹) (यदि किराये पर हो)">Monthly Rent (₹)</label>
<input class="w-32 bg-surface-container-low border border-outline-variant rounded-lg p-sm text-center" type="number" id="input-rent"/>
</div>
</div>
<div class="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-surface-container border-t-4 border-t-secondary">
<h4 class="font-label-md text-secondary uppercase tracking-wider mb-md" data-hi="कल्याण पात्रता">Welfare Eligibility</h4>
<div class="space-y-md">
<div class="flex justify-between items-center">
<label class="font-body-md" data-hi="ज़कात योग्य?">Zakat Eligibility</label>
<div class="flex gap-sm" id="zakat-buttons">
<button class="px-lg py-sm rounded-lg border border-outline-variant text-label-sm font-label-md hover:bg-surface-container-high transition-colors" data-hi="हाँ" type="button" onclick="setWelfareActive(this)">Yes</button>
<button class="px-lg py-sm rounded-lg border border-outline-variant text-label-sm font-label-md hover:bg-surface-container-high transition-colors" data-hi="नहीं" type="button" onclick="setWelfareActive(this)">No</button>
</div>
</div>
<div class="flex justify-between items-center pt-md border-t border-surface-container">
<label class="font-body-md" data-hi="पहले MHC से मदद मिली है?">Previous MHC Aid?</label>
<div class="flex gap-sm" id="prev-aid-buttons">
<button class="px-lg py-sm rounded-lg border border-outline-variant text-label-sm font-label-md hover:bg-surface-container-high transition-colors" data-hi="हाँ" type="button" onclick="setWelfareActive(this)">Yes</button>
<button class="px-lg py-sm rounded-lg border border-outline-variant text-label-sm font-label-md hover:bg-surface-container-high transition-colors" data-hi="नहीं" type="button" onclick="setWelfareActive(this)">No</button>
</div>
</div>
</div>
</div>
</div>
<!-- Office Use Section -->
<div class="bg-surface-container-high p-lg rounded-xl border border-surface-container mt-xxl print-padding shadow-inner">
<div class="flex items-center gap-sm mb-lg border-b border-outline-variant pb-sm">
<span class="material-symbols-outlined text-on-surface-variant">admin_panel_settings</span>
<h3 class="font-headline-md text-headline-md text-on-surface" data-hi="केवल कार्यालय उपयोग के लिए">For Office Use Only</h3>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-lg">
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" data-hi="अनुमोदन स्थिति">Approval Status</label>
<div class="grid grid-cols-2 gap-sm">
<button class="py-md rounded-lg bg-[#00875A] text-white font-bold text-label-md hover:brightness-110 shadow-sm" data-hi="स्वीकृत" type="button">PASSED</button>
<button class="py-md rounded-lg bg-[#DE350B] text-white font-bold text-label-md hover:brightness-110 shadow-sm" data-hi="अस्वीकृत" type="button">REJECT</button>
</div>
</div>
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" data-hi="अधिकारी का नाम">Officer Name</label>
<input class="w-full bg-white border border-outline-variant rounded-lg p-md shadow-sm" type="text"/>
</div>
<div class="space-y-xs">
<label class="font-label-md text-label-md text-on-surface-variant" data-hi="हस्ताक्षर और तिथि">Signature &amp; Date</label>
<div class="w-full h-[58px] bg-white border border-outline-variant rounded-lg border-dashed flex items-center justify-center shadow-sm">
<span class="text-outline-variant text-label-sm italic" data-hi="यहाँ हस्ताक्षर करें">Official Seal &amp; Sign</span>
</div>
</div>
</div>
</div>
<!-- Submit Button -->
<div id="form-message" class="hidden"></div>
<div class="flex justify-end pt-xl no-print">
<button class="bg-primary text-on-primary px-xxl py-md rounded-lg font-headline-md text-headline-md hover:shadow-xl transform active:scale-95 transition-all shadow-lg min-w-[280px]" data-hi="आवेदन जमा करें" type="submit" id="submit-btn">
                Submit Application
            </button>
</div>
</form>
</main>
<footer class="bg-inverse-surface text-inverse-on-surface py-xxl no-print mt-xxl">
<div class="max-w-container-max mx-auto px-gutter flex flex-col items-center gap-lg">
<div class="flex items-center gap-sm">
<span class="material-symbols-outlined text-primary-fixed-dim text-headline-md">medical_services</span>
<span class="font-headline-md text-headline-md font-bold">MHC Trust</span>
</div>
<div class="flex flex-wrap justify-center gap-xl">
<a class="text-body-md hover:text-secondary-container transition-colors" href="#">Privacy Policy</a>
<a class="text-body-md hover:text-secondary-container transition-colors" href="#">Terms of Service</a>
<a class="text-body-md hover:text-secondary-container transition-colors" href="#">Financial Transparency</a>
<a class="text-body-md hover:text-secondary-container transition-colors" href="#">Contact Us</a>
<a class="text-body-md hover:text-secondary-container transition-colors" href="#">Safeguarding</a>
</div>
<div class="flex items-center gap-md py-md border-y border-white/10 w-full justify-center opacity-60">
<span class="material-symbols-outlined text-sm">location_on</span>
<p class="text-label-md text-center">
                Room No. 4, Plot No. 33, S.No. 40, Shahadat Manzil, Surat - 394 210
            </p>
</div>
<p class="text-label-sm text-inverse-on-surface/40 text-center">
            © 2024 MHC Trust. All rights reserved. Registered Charity No. 12345678
        </p>
</div>
</footer>
<script>
    function toggleMobileMenu() {
        const drawer = document.getElementById('mobile-drawer');
        drawer.classList.toggle('hidden');
    }

    const API_URL = 'http://localhost:4000';

    function calculateTotal() {
        const adults = parseInt(document.getElementById('input-adults').value) || 0;
        const women = parseInt(document.getElementById('input-women').value) || 0;
        const children = parseInt(document.getElementById('input-children').value) || 0;
        document.getElementById('total-members').innerText = adults + women + children;
    }
    
    function setWelfareActive(button) {
        const parent = button.parentElement;
        parent.querySelectorAll('button').forEach(btn => {
            btn.classList.remove('bg-primary', 'text-on-primary');
        });
        button.classList.add('bg-primary', 'text-on-primary');
    }

    function switchLanguage(lang) {
        const isHindi = lang === 'hi';
        
        // Buttons toggle
        document.getElementById('lang-en').classList.toggle('bg-primary', !isHindi);
        document.getElementById('lang-en').classList.toggle('text-on-primary', !isHindi);
        document.getElementById('lang-hi').classList.toggle('bg-primary', isHindi);
        document.getElementById('lang-hi').classList.toggle('text-on-primary', isHindi);

        // Translate Content
        const title = document.getElementById('page-title');
        const subtitle = document.getElementById('page-subtitle');
        
        if (isHindi) {
            title.innerText = "रोगी सहायता आवेदन";
            subtitle.innerText = "चिकित्सा सहायता पात्रता समीक्षा के लिए कृपया नीचे दिया गया फॉर्म भरें।";
        } else {
            title.innerText = "Patient Assistance Application";
            subtitle.innerText = "Please fill out the form below for medical aid eligibility review.";
        }

        // Translate placeholders of textareas
        document.querySelectorAll('textarea[placeholder]').forEach(ta => {
            if(isHindi) {
                ta.placeholder = "चिकित्सा स्थिति या आवश्यक सहायता का वर्णन करें...";
            } else {
                ta.placeholder = "Describe the medical condition or assistance required...";
            }
        });

        // Translate elements with data-hi
        document.querySelectorAll('[data-hi]').forEach(el => {
            const enVal = el.getAttribute('data-en') || el.innerText;
            if (!el.getAttribute('data-en')) el.setAttribute('data-en', enVal);
            el.innerText = isHindi ? el.getAttribute('data-hi') : el.getAttribute('data-en');
        });
    }

    async function submitForm(e) {
        e.preventDefault();
        const btn = document.getElementById('submit-btn');
        const msg = document.getElementById('form-message');
        
        const name = document.getElementById('input-name').value.trim();
        if (!name) {
            msg.className = 'bg-[#DE350B]/10 text-[#DE350B] p-4 rounded-lg mb-4';
            msg.innerText = 'Please enter applicant name';
            msg.classList.remove('hidden');
            return;
        }

        const housingEl = document.querySelector('input[name="housing"]:checked');
        
        const payload = {
            applicant_name: name,
            aadhaar: document.getElementById('input-aadhaar').value.trim(),
            phone: document.getElementById('input-phone').value.trim(),
            address: document.getElementById('input-address').value.trim(),
            medical_reason: document.getElementById('input-medical').value.trim(),
            family_adults: parseInt(document.getElementById('input-adults').value) || 0,
            family_women: parseInt(document.getElementById('input-women').value) || 0,
            family_children: parseInt(document.getElementById('input-children').value) || 0,
            earning_members: parseInt(document.getElementById('input-earning').value) || 0,
            monthly_income: parseFloat(document.getElementById('input-income').value) || 0,
            housing_type: housingEl ? housingEl.value : null,
            monthly_rent: parseFloat(document.getElementById('input-rent').value) || 0,
            zakat_eligible: document.querySelector('#zakat-buttons .bg-primary')?.innerText === 'Yes',
            prev_mhc_aid: document.querySelector('#prev-aid-buttons .bg-primary')?.innerText === 'Yes'
        };

        btn.disabled = true;
        btn.innerText = 'Submitting...';

        try {
            const res = await fetch(API_URL + '/api/cases', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Submission failed');

            msg.className = 'bg-[#00875A]/10 text-[#00875A] p-4 rounded-lg mb-4';
            msg.innerText = 'Application submitted successfully! Case #' + data.case.id + ' has been created. Our team will review it shortly.';
            msg.classList.remove('hidden');
            document.getElementById('application-form').reset();
            document.getElementById('total-members').innerText = '0';
        } catch (err) {
            msg.className = 'bg-[#DE350B]/10 text-[#DE350B] p-4 rounded-lg mb-4';
            msg.innerText = 'Error: ' + err.message;
            msg.classList.remove('hidden');
        } finally {
            btn.disabled = false;
            btn.innerText = 'Submit Application';
        }
    }
</script>
`;

export default function Page() {
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HTML }} />;
}
