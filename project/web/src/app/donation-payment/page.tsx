const HTML = `<!-- Focused Transactional Header -->
<header class="sticky top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-outline-variant/30">
<div class="flex justify-between items-center px-margin-mobile md:px-lg py-4 w-full max-w-container-max mx-auto">
<a href="/" class="flex items-center gap-3">
<div class="bg-primary p-2 rounded-lg">
<span class="material-symbols-outlined text-white" style="font-variation-settings: 'FILL' 1;">volunteer_activism</span>
</div>
<span class="font-headline-md text-headline-md text-primary tracking-tight">MHC Trust</span>
</a>
<div class="flex items-center gap-2 text-on-surface-variant font-label-md">
<span class="material-symbols-outlined text-primary text-[20px]">verified_user</span>
<span class="hidden sm:inline">Secure Transaction</span>
</div>
</div>
</header>
<main class="flex-grow pt-8 pb-xxl px-margin-mobile md:px-lg max-w-container-max mx-auto w-full">
<!-- New Simplified Step Indicator -->
<div class="mb-xl max-w-3xl mx-auto">
<div class="flex items-center justify-between relative">
<div class="flex flex-col items-center gap-2 z-10">
<div class="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-label-sm">1</div>
<span class="font-label-sm text-primary">Amount</span>
</div>
<div class="flex flex-col items-center gap-2 z-10">
<div class="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-label-sm">2</div>
<span class="font-label-sm text-primary">Details</span>
</div>
<div class="flex flex-col items-center gap-2 z-10">
<div class="w-8 h-8 rounded-full border-2 border-primary bg-white text-primary flex items-center justify-center text-label-sm font-bold">3</div>
<span class="font-label-sm text-primary font-bold">Payment</span>
</div>
<!-- Connector Lines -->
<div class="absolute top-4 left-0 w-full h-[2px] bg-outline-variant -z-0">
<div class="h-full bg-primary" style="width: 100%;"></div>
</div>
</div>
</div>
<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter" id="payment-canvas">
<!-- Left Column: Payment Form -->
<div class="lg:col-span-7 space-y-lg">
<section class="bg-white rounded-xl tonal-shadow border border-outline-variant/30 overflow-hidden">
<div class="p-lg border-b border-outline-variant/20">
<h2 class="font-headline-md text-headline-md text-on-surface">Select Payment Method</h2>
</div>
<div class="p-lg space-y-md">
<!-- UPI -->
<div class="payment-method-card group cursor-pointer border-2 border-primary bg-surface-container-low p-md rounded-xl flex items-center gap-4 transition-all" onclick="selectPayment(this)">
<div class="w-12 h-12 rounded-lg bg-surface flex items-center justify-center border border-outline-variant/20">
<span class="material-symbols-outlined text-primary text-3xl" style="font-variation-settings: 'FILL' 1;">qr_code_2</span>
</div>
<div class="flex-1">
<h3 class="font-label-md text-on-surface">UPI Transfer</h3>
<p class="text-label-sm text-on-surface-variant">Instant pay via Google Pay, PhonePe, Paytm</p>
</div>
<div class="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
<div class="w-3 h-3 bg-primary rounded-full"></div>
</div>
</div>
<!-- Card -->
<div class="payment-method-card group cursor-pointer border border-outline-variant p-md rounded-xl flex items-center gap-4 hover:border-primary/50 transition-all" onclick="selectPayment(this)">
<div class="w-12 h-12 rounded-lg bg-surface flex items-center justify-center border border-outline-variant/20">
<span class="material-symbols-outlined text-on-surface-variant text-3xl">credit_card</span>
</div>
<div class="flex-1">
<h3 class="font-label-md text-on-surface">Credit / Debit Card</h3>
<p class="text-label-sm text-on-surface-variant">Visa, Mastercard, RuPay, Amex</p>
</div>
<div class="w-6 h-6 rounded-full border-2 border-outline-variant"></div>
</div>
<!-- Net Banking -->
<div class="payment-method-card group cursor-pointer border border-outline-variant p-md rounded-xl flex items-center gap-4 hover:border-primary/50 transition-all" onclick="selectPayment(this)">
<div class="w-12 h-12 rounded-lg bg-surface flex items-center justify-center border border-outline-variant/20">
<span class="material-symbols-outlined text-on-surface-variant text-3xl">account_balance</span>
</div>
<div class="flex-1">
<h3 class="font-label-md text-on-surface">Net Banking</h3>
<p class="text-label-sm text-on-surface-variant">Secure login to your bank account</p>
</div>
<div class="w-6 h-6 rounded-full border-2 border-outline-variant"></div>
</div>
</div>
<!-- Contextual Input -->
<div class="px-lg pb-lg">
<div class="p-md bg-surface-container-lowest rounded-xl border border-outline-variant/30">
<label class="block">
<span class="text-label-md text-on-surface-variant block mb-2">Enter UPI ID (e.g., name@okicici)</span>
<input class="w-full bg-white border border-outline-variant rounded-lg p-3 focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all outline-none" placeholder="yourname@upi" type="text"/>
</label>
</div>
</div>
</section>
<!-- Prominent Action Button -->
<div class="flex flex-col sm:flex-row gap-lg items-center justify-between pt-4">
<div class="flex items-center gap-2 text-on-surface-variant">
<span class="material-symbols-outlined text-primary">verified_user</span>
<span class="font-label-sm">Secure 256-bit SSL Encryption</span>
</div>
<button class="w-full sm:w-auto px-xxl py-4 bg-[#be5436] hover:bg-[#a6462d] text-white font-headline-md rounded-xl transition-all hover:shadow-lg hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-3" onclick="handlePayment()">
                        Complete Payment
                        <span class="material-symbols-outlined">arrow_forward</span>
</button>
</div>
</div>
<!-- Right Column: Summary & Trust -->
<div class="lg:col-span-5 space-y-gutter">
<!-- Summary Card -->
<div class="bg-primary text-white rounded-xl p-lg tonal-shadow relative overflow-hidden">
<div class="absolute -right-6 -top-6 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
<h3 class="font-headline-md text-headline-md mb-lg">Donation Summary</h3>
<div class="space-y-md border-b border-white/20 pb-md mb-md">
<div class="flex justify-between items-center text-primary-fixed">
<span class="font-label-md opacity-80">Donation Amount</span>
<span class="font-body-md font-bold">₹ 5,000.00</span>
</div>
<div class="flex justify-between items-center text-primary-fixed">
<span class="font-label-md opacity-80">Tax Savings (Approx)</span>
<span class="font-body-md">- ₹ 1,500.00</span>
</div>
</div>
<div class="flex justify-between items-center mb-lg">
<span class="font-headline-md">Total Payable</span>
<span class="font-headline-md">₹ 5,000.00</span>
</div>
<div class="bg-white/10 p-md rounded-lg border border-white/10 backdrop-blur-sm">
<div class="flex items-start gap-3">
<span class="material-symbols-outlined text-tertiary-fixed-dim" style="font-variation-settings: 'FILL' 1;">eco</span>
<div>
<p class="font-label-md text-white">Your Direct Impact</p>
<p class="font-label-sm text-white/80 mt-1">This gift provides nutrition and warm blankets for 10 elderly citizens for a month.</p>
</div>
</div>
</div>
</div>
<!-- 80G Trust Card -->
<div class="bg-surface-container-high p-lg rounded-xl border border-outline-variant/30">
<div class="flex items-center gap-4 mb-3">
<div class="bg-white p-3 rounded-lg shadow-sm">
<span class="material-symbols-outlined text-tertiary text-3xl" style="font-variation-settings: 'FILL' 1;">account_balance_wallet</span>
</div>
<h4 class="font-headline-md text-headline-md text-primary">80G Tax Benefit</h4>
</div>
<p class="font-body-md text-on-surface-variant">
                        MHC Trust is a registered NGO. All donations are eligible for a 50% tax exemption under Section 80G of the IT Act.
                    </p>
<div class="mt-4 flex items-center gap-2 text-primary font-label-md">
<span class="material-symbols-outlined">description</span>
<span>Receipt sent instantly to email</span>
</div>
</div>
<!-- Beneficiary Card -->
<div class="relative overflow-hidden rounded-xl aspect-[16/9] group">
<img class="w-full h-full object-cover" data-alt="A heart-warming documentary style photograph of a smiling elderly man receiving a warm meal and a blanket from a volunteer." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUG3r107Ds_lg5kcCnAV_D1y16o4htos9fTQcXU6Ucyo14o9Fw5VPzBNBcTu0aRxo8n2rj7VQTR9_PZHVLxln1OhB-oRzFsxRsI2IlaWrfZJZCgJxKt8yjrGstemyDNORaB7F9wc1j-i2R0IpbSJNnF3nZHe71ESAZsExECF9QuDk0PvYbbGEKr5dW46fwEXTe7CKphScH5tUit_WOjBHjjsNoIUeiZaj2fqbwz5NfKA6mpjzaS41jR8ay_KzBUX9orvaMVQQmFSQ"/>
<div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent p-lg flex flex-col justify-end">
<p class="text-white font-label-sm italic leading-relaxed">"Your kindness transformed my winter from a struggle into a season of hope."</p>
<p class="text-white/70 font-label-sm mt-2">— Beneficiary, Delhi North</p>
</div>
</div>
</div>
</div>
<!-- Success Screen (Hidden) -->
<div class="hidden max-w-2xl mx-auto text-center py-xxl animate-in fade-in zoom-in duration-500" id="success-screen">
<div class="mb-lg relative inline-block">
<div class="absolute inset-0 bg-[#be5436] blur-2xl rounded-full opacity-20 animate-pulse"></div>
<div class="relative w-24 h-24 bg-[#be5436] rounded-full flex items-center justify-center text-white mx-auto shadow-xl">
<span class="material-symbols-outlined text-5xl" style="font-variation-settings: 'FILL' 1;">celebration</span>
</div>
</div>
<h1 class="font-headline-xl text-headline-xl text-primary mb-md">Thank You for Your Heart!</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-lg mx-auto mb-xl">Your contribution of ₹5,000 has been successfully received. You've just changed lives today.</p>
<div class="grid grid-cols-1 md:grid-cols-2 gap-md mb-xl">
<div class="bg-white p-lg rounded-xl tonal-shadow text-left border border-outline-variant/20">
<div class="flex items-center gap-3 mb-4">
<span class="material-symbols-outlined text-secondary">receipt_long</span>
<h4 class="font-label-md">Transaction Detail</h4>
</div>
<div class="space-y-2 font-label-sm text-on-surface-variant">
<div class="flex justify-between"><span>Ref ID:</span><span class="font-mono">MHC-882947102</span></div>
<div class="flex justify-between"><span>Status:</span><span class="text-[#be5436] font-bold">SUCCESS</span></div>
</div>
</div>
<div class="bg-white p-lg rounded-xl tonal-shadow text-left border border-outline-variant/20 flex flex-col justify-center">
<h4 class="font-label-md mb-3 flex items-center gap-2">
<span class="material-symbols-outlined text-primary">mail</span>
                        Tax Receipt
                    </h4>
<p class="font-label-sm text-on-surface-variant">Your 80G certificate has been sent to your registered email.</p>
</div>
</div>
<div class="flex flex-col sm:flex-row items-center justify-center gap-md">
<button class="w-full sm:w-auto px-xl py-4 bg-primary text-white font-label-md rounded-xl hover:scale-[1.05] transition-transform flex items-center justify-center gap-2 shadow-lg">
<span class="material-symbols-outlined">download</span>
                    Download Receipt PDF
                </button>
<button class="w-full sm:w-auto px-xl py-4 border-2 border-primary text-primary font-label-md rounded-xl hover:bg-primary/5 transition-colors" onclick="window.location.reload()">
                    Done
                </button>
</div>
</div>
</main>
<footer class="bg-surface-container-low py-lg border-t border-outline-variant/30">
<div class="px-margin-mobile md:px-lg max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-md">
<span class="font-label-sm text-on-surface-variant">© 2024 MHC Trust. 80G Certified NGO.</span>
<div class="flex gap-lg">
<a class="text-on-surface-variant hover:text-primary font-label-sm" href="#">Privacy Policy</a>
<a class="text-on-surface-variant hover:text-primary font-label-sm" href="#">Refund Policy</a>
<a class="text-on-surface-variant hover:text-primary font-label-sm" href="#">Support</a>
</div>
</div>
</footer>
<script>
    function toggleMobileMenu() {
        const drawer = document.getElementById('mobile-drawer');
        drawer.classList.toggle('hidden');
    }

        function selectPayment(element) {
            // Reset all cards
            document.querySelectorAll('.payment-method-card').forEach(card => {
                card.classList.remove('border-primary', 'bg-surface-container-low');
                card.classList.add('border-outline-variant');
                const radio = card.querySelector('.w-6.h-6');
                radio.classList.remove('border-primary');
                radio.classList.add('border-outline-variant');
                radio.innerHTML = '';
            });

            // Set active card
            element.classList.remove('border-outline-variant');
            element.classList.add('border-primary', 'bg-surface-container-low');
            const radio = element.querySelector('.w-6.h-6');
            radio.classList.remove('border-outline-variant');
            radio.classList.add('border-primary');
            radio.innerHTML = '<div class="w-3 h-3 bg-primary rounded-full"></div>';
        }

        function handlePayment() {
            const btn = event.currentTarget;
            const originalContent = btn.innerHTML;
            
            btn.innerHTML = \`
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Securing Payment...
            \`;
            btn.disabled = true;

            setTimeout(() => {
                document.getElementById('payment-canvas').classList.add('hidden');
                document.getElementById('success-screen').classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 2000);
        }
    </script>
`;

export default function Page() {
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HTML }} />;
}
