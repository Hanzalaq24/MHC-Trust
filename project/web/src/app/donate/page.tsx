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

<main class="pt-24 flex-grow max-w-container-max mx-auto w-full px-md md:px-lg py-xxl grid grid-cols-1 lg:grid-cols-12 gap-xxl items-start">
<!-- Left: Context & Motivation (Beneficiary Quote & Info) -->
<div class="lg:col-span-5 flex flex-col gap-xl order-2 lg:order-1">
<!-- Heartwarming Quote Card -->
<div class="bg-white p-xl rounded-xl shadow-[0px_4px_20px_rgba(99,54,131,0.08)] relative overflow-hidden">
<div class="absolute top-0 left-0 w-1 h-full bg-primary"></div>
<span class="material-symbols-outlined text-primary-container opacity-20 text-6xl absolute -top-2 -right-2" style="font-variation-settings: 'FILL' 1;">format_quote</span>
<p class="font-body-lg text-body-lg italic text-on-surface-variant mb-md leading-relaxed">
                    "When I lost hope after my surgery, MHC Trust didn't just pay for my medicines—they gave me a community that cared. Today, I am back on my feet and able to support my children."
                </p>
<div class="flex items-center gap-md">
<div class="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center">
<span class="material-symbols-outlined text-primary">person</span>
</div>
<div>
<p class="font-label-md text-label-md text-on-surface">Mrs. Ananya Sharma</p>
<p class="font-label-sm text-label-sm text-outline">Beneficiary, Rural Health Program</p>
</div>
</div>
</div>
<!-- Tax Benefit & Trust Badges -->
<div class="bg-tertiary-fixed rounded-xl p-lg flex flex-col gap-md">
<div class="flex items-start gap-md">
<span class="material-symbols-outlined text-tertiary" style="font-variation-settings: 'FILL' 1;">verified</span>
<div>
<h3 class="font-label-md text-label-md text-on-tertiary-fixed">Tax Benefits (80G)</h3>
<p class="font-body-md text-body-md text-on-tertiary-fixed opacity-90">All donations to MHC Trust are tax-deductible under Section 80G of the Income Tax Act. A receipt will be sent instantly.</p>
</div>
</div>
<div class="pt-md border-t border-tertiary-container/20 flex flex-wrap gap-lg justify-start items-center">
<div class="flex items-center gap-xs text-on-tertiary-fixed/70">
<span class="material-symbols-outlined text-sm">security</span>
<span class="font-label-sm text-label-sm">Secure 256-bit SSL</span>
</div>
<div class="flex items-center gap-xs text-on-tertiary-fixed/70">
<span class="material-symbols-outlined text-sm">transcribe</span>
<span class="font-label-sm text-label-sm">Transparent Reporting</span>
</div>
</div>
</div>
<!-- Impact Visual -->
<div class="hidden lg:block relative rounded-xl overflow-hidden aspect-video">
<div class="w-full h-full bg-cover bg-center" data-alt="A warm and professionally captured photograph of a community healthcare worker smiling while assisting an elderly woman in a bright, clean, and modern medical clinic. The lighting is soft and natural, emphasizing a sense of hope and human connection. The color palette incorporates soft lavender and purple tones in the background to match the MHC Trust brand identity." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBcdfvQ74JOGe6SeQ7zz_QW-pvLRu78oLHBT01qeszwKyH6bYY9Ayb3X0-7KbqRgj85Du56zRP0pJHdoLaVDxBv9aPnhCK6R01mD8qnnXtd78MbQw-DJrjzvzt7rcEM5MusGcHvI341znhFD__K3w2IQ1v-ESD8FTkI0hHg8Sdnfc3lDW1roCnEUScmvo2eBqjwXVGDxR6HgwTQvWdGTFZnXM97RQffVGxKlRsCxwL-EE5yCxIY9_oFn3l4o_9pjscPlSD_W6n8GDI')"></div>
<div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-lg">
<p class="text-white font-headline-md text-headline-md">Your contribution fuels holistic recovery.</p>
</div>
</div>
</div>
<!-- Right: The Donation Flow -->
<div class="lg:col-span-7 flex flex-col gap-lg order-1 lg:order-2">
<div class="bg-white p-lg md:p-xl rounded-xl shadow-[0px_4px_20px_rgba(99,54,131,0.08)] border border-outline-variant/30">
<!-- Progress Stepper -->
<div class="mb-xl">
<div class="flex justify-between items-center mb-sm">
<span class="font-label-md text-label-md text-primary" id="step-indicator">Step 1 of 3: Select Amount</span>
<span class="font-label-sm text-label-sm text-outline" id="step-percent">33% Complete</span>
</div>
<div class="w-full h-2 bg-surface-container rounded-full overflow-hidden">
<div class="h-full progress-gradient transition-all duration-500 w-1/3" id="progress-bar"></div>
</div>
</div>
<form id="donation-form" onsubmit="return false">
<!-- Step 1: Amount -->
<div class="step-transition show-step flex flex-col gap-xl" id="step-1">
<div class="flex flex-col gap-md">
<label class="font-label-md text-label-md text-on-surface-variant">Donation Frequency</label>
<div class="grid grid-cols-2 gap-md">
<button class="freq-btn px-lg py-md rounded-lg border-2 border-primary bg-primary-container/10 text-primary font-label-md" onclick="selectFrequency('one-time', this)" type="button">One-time</button>
<button class="freq-btn px-lg py-md rounded-lg border-2 border-surface-container text-on-surface-variant font-label-md hover:border-outline-variant" onclick="selectFrequency('monthly', this)" type="button">Monthly</button>
</div>
</div>
<div class="flex flex-col gap-md">
<label class="font-label-md text-label-md text-on-surface-variant">Choose an Amount (INR)</label>
<div class="grid grid-cols-2 md:grid-cols-4 gap-md">
<button class="amt-btn p-md rounded-lg border border-outline-variant font-headline-md text-on-surface hover:border-primary hover:bg-surface-container-low transition-all" onclick="selectAmount(1000, this)" type="button">₹1,000</button>
<button class="amt-btn p-md rounded-lg border border-primary bg-primary-container text-on-primary font-headline-md" onclick="selectAmount(2500, this)" type="button">₹2,500</button>
<button class="amt-btn p-md rounded-lg border border-outline-variant font-headline-md text-on-surface hover:border-primary hover:bg-surface-container-low transition-all" onclick="selectAmount(5000, this)" type="button">₹5,000</button>
<button class="amt-btn p-md rounded-lg border border-outline-variant font-headline-md text-on-surface hover:border-primary hover:bg-surface-container-low transition-all" onclick="selectAmount(10000, this)" type="button">₹10k</button>
</div>
<div class="relative mt-md">
<span class="absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant font-body-lg">₹</span>
<input class="w-full pl-xl pr-md py-md rounded-lg border border-outline-variant focus:border-primary focus:ring-0 font-body-lg" oninput="clearAmountSelection()" placeholder="Enter custom amount" type="number"/>
</div>
</div>
<button class="w-full py-md bg-primary text-on-primary font-label-md rounded-lg shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-sm" onclick="goToStep(2)" type="button">
                            Continue to Details
                            <span class="material-symbols-outlined">arrow_forward</span>
</button>
</div>
<!-- Step 2: Donor Details -->
<div class="step-transition hide-step flex flex-col gap-xl" id="step-2">
<div class="grid grid-cols-1 md:grid-cols-2 gap-lg">
<div class="flex flex-col gap-xs">
<label class="font-label-sm text-label-sm text-on-surface-variant">Full Name</label>
<input class="p-md rounded-lg border border-outline-variant focus:border-primary focus:ring-0" placeholder="John Doe" type="text"/>
</div>
<div class="flex flex-col gap-xs">
<label class="font-label-sm text-label-sm text-on-surface-variant">Email Address</label>
<input class="p-md rounded-lg border border-outline-variant focus:border-primary focus:ring-0" placeholder="john@example.com" type="email"/>
</div>
<div class="flex flex-col gap-xs">
<label class="font-label-sm text-label-sm text-on-surface-variant">Phone Number</label>
<input class="p-md rounded-lg border border-outline-variant focus:border-primary focus:ring-0" placeholder="+91 98765 43210" type="tel"/>
</div>
<div class="flex flex-col gap-xs">
<label class="font-label-sm text-label-sm text-on-surface-variant">PAN Number (Optional for Receipt)</label>
<input class="p-md rounded-lg border border-outline-variant focus:border-primary focus:ring-0" placeholder="ABCDE1234F" type="text"/>
</div>
</div>
<div class="flex items-start gap-sm">
<input class="mt-1 rounded border-outline-variant text-primary focus:ring-primary" id="anon" type="checkbox"/>
<label class="font-body-md text-body-md text-on-surface-variant" for="anon">Make this an anonymous donation</label>
</div>
<div class="flex gap-md">
<button class="w-1/3 py-md border border-primary text-primary font-label-md rounded-lg hover:bg-surface-container transition-all" onclick="goToStep(1)" type="button">Back</button>
<button class="w-2/3 py-md bg-primary text-on-primary font-label-md rounded-lg shadow-lg hover:opacity-90 transition-all" onclick="goToStep(3)" type="button">Proceed to Payment</button>
</div>
</div>
<!-- Step 3: Secure Payment -->
<div class="step-transition hide-step flex flex-col gap-xl" id="step-3">
<div class="bg-surface-container-low p-md rounded-lg border border-primary-container/20 flex justify-between items-center">
<div>
<p class="font-label-sm text-label-sm text-on-surface-variant">Amount to Pay</p>
<p class="font-headline-md text-headline-md text-primary">₹2,500.00</p>
</div>
<button class="text-primary font-label-sm underline" onclick="goToStep(1)" type="button">Edit</button>
</div>
<div class="flex flex-col gap-md">
<label class="font-label-md text-label-md text-on-surface-variant">Select Payment Method</label>
<!-- Payment Option 1 -->
<label class="flex items-center justify-between p-md rounded-lg border-2 border-primary bg-primary-container/5 cursor-pointer">
<div class="flex items-center gap-md">
<span class="material-symbols-outlined text-primary">account_balance_wallet</span>
<span class="font-label-md text-label-md">UPI (GPay, PhonePe, etc.)</span>
</div>
<input checked="" class="text-primary focus:ring-primary" name="payment" type="radio"/>
</label>
<!-- Payment Option 2 -->
<label class="flex items-center justify-between p-md rounded-lg border border-outline-variant hover:border-primary transition-all cursor-pointer">
<div class="flex items-center gap-md">
<span class="material-symbols-outlined text-outline">credit_card</span>
<span class="font-label-md text-label-md">Credit / Debit Card</span>
</div>
<input class="text-primary focus:ring-primary" name="payment" type="radio"/>
</label>
<!-- Payment Option 3 -->
<label class="flex items-center justify-between p-md rounded-lg border border-outline-variant hover:border-primary transition-all cursor-pointer">
<div class="flex items-center gap-md">
<span class="material-symbols-outlined text-outline">account_balance</span>
<span class="font-label-md text-label-md">Net Banking</span>
</div>
<input class="text-primary focus:ring-primary" name="payment" type="radio"/>
</label>
</div>
<button class="w-full py-md bg-[#be5436] text-on-primary font-label-md rounded-lg shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-sm" onclick="window.location.href='/donation-payment'" type="button">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">lock</span>
                            Pay Securely ₹2,500
                        </button>
<p class="text-center font-label-sm text-label-sm text-outline">
                            By clicking Pay, you agree to our <a class="underline" href="#">Terms of Service</a> and <a class="underline" href="#">Refund Policy</a>.
                        </p>
</div>
</form>
</div>
<!-- Impact Summary -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-lg">
<div class="bg-surface-container rounded-xl p-md flex items-center gap-md">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
<span class="material-symbols-outlined text-on-primary-container text-lg" style="font-variation-settings: 'FILL' 1;">health_and_safety</span>
</div>
<p class="font-label-sm text-label-sm text-on-surface">Provides basic medication for 2 families for a month.</p>
</div>
<div class="bg-surface-container rounded-xl p-md flex items-center gap-md">
<div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
<span class="material-symbols-outlined text-on-secondary-container text-lg" style="font-variation-settings: 'FILL' 1;">psychology</span>
</div>
<p class="font-label-sm text-label-sm text-on-surface">Covers one session of specialized mental healthcare.</p>
</div>
</div>
</div>
</main>
<!-- Footer (Shared Component) -->
<footer class="mt-xxl bg-surface-container-high rounded-t-xl w-full border-t border-outline-variant/10">
<div class="grid grid-cols-1 md:grid-cols-4 gap-lg px-lg py-xxl max-w-container-max mx-auto">
<div class="flex flex-col gap-md">
<div class="text-headline-md font-headline-md text-primary font-bold">MHC Trust</div>
<p class="font-body-md text-body-md text-on-surface-variant">© 2024 MHC Trust. Committed to holistic healthcare and transparent care.</p>
</div>
<div class="flex flex-col gap-sm">
<h4 class="font-label-md text-label-md text-primary mb-sm font-semibold">Explore</h4>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all" href="/transparency">Transparency Report</a>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all" href="#">Privacy Policy</a>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all" href="#">Terms of Service</a>
</div>
<div class="flex flex-col gap-sm">
<h4 class="font-label-md text-label-md text-primary mb-sm font-semibold">Resources</h4>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all" href="#">Annual Review</a>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all" href="#">Support Hub</a>
</div>
<div class="flex flex-col gap-sm">
<h4 class="font-label-md text-label-md text-tertiary font-bold mb-sm">Crisis Support</h4>
<a class="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all" href="#">Emergency Contact</a>
<p class="text-on-surface-variant opacity-70 font-label-sm mt-md">Registered NGO: 1234/MH/2012</p>
</div>
</div>
</footer>
<script>
    function toggleMobileMenu() {
        const drawer = document.getElementById('mobile-drawer');
        drawer.classList.toggle('hidden');
    }

        let currentStep = 1;

        function goToStep(step) {
            // Hide all steps
            document.getElementById('step-1').classList.remove('show-step');
            document.getElementById('step-1').classList.add('hide-step');
            document.getElementById('step-2').classList.remove('show-step');
            document.getElementById('step-2').classList.add('hide-step');
            document.getElementById('step-3').classList.remove('show-step');
            document.getElementById('step-3').classList.add('hide-step');

            // Show target step
            const target = document.getElementById('step-' + step);
            target.classList.remove('hide-step');
            setTimeout(() => target.classList.add('show-step'), 50);

            // Update Stepper
            currentStep = step;
            const indicator = document.getElementById('step-indicator');
            const percentText = document.getElementById('step-percent');
            const progress = document.getElementById('progress-bar');

            if(step === 1) {
                indicator.innerText = "Step 1 of 3: Select Amount";
                percentText.innerText = "33% Complete";
                progress.style.width = "33%";
            } else if(step === 2) {
                indicator.innerText = "Step 2 of 3: Donor Details";
                percentText.innerText = "66% Complete";
                progress.style.width = "66%";
            } else {
                indicator.innerText = "Step 3 of 3: Secure Payment";
                percentText.innerText = "100% Complete";
                progress.style.width = "100%";
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function selectAmount(val, el) {
            const btns = document.querySelectorAll('.amt-btn');
            btns.forEach(btn => {
                btn.classList.remove('border-primary', 'bg-primary-container', 'text-on-primary');
                btn.classList.add('border-outline-variant', 'text-on-surface');
            });
            el.classList.add('border-primary', 'bg-primary-container', 'text-on-primary');
            el.classList.remove('border-outline-variant', 'text-on-surface');
            document.querySelector('input[type="number"]').value = '';
        }

        function clearAmountSelection() {
            const btns = document.querySelectorAll('.amt-btn');
            btns.forEach(btn => {
                btn.classList.remove('border-primary', 'bg-primary-container', 'text-on-primary');
                btn.classList.add('border-outline-variant', 'text-on-surface');
            });
        }

        function selectFrequency(type, el) {
            const btns = document.querySelectorAll('.freq-btn');
            btns.forEach(btn => {
                btn.classList.remove('border-primary', 'bg-primary-container/10', 'text-primary');
                btn.classList.add('border-surface-container', 'text-on-surface-variant');
            });
            el.classList.add('border-primary', 'bg-primary-container/10', 'text-primary');
            el.classList.remove('border-surface-container', 'text-on-surface-variant');
        }
    </script>
`;

export default function Page() {
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HTML }} />;
}
