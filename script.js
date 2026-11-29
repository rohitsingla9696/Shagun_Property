// 0. MOBILE MENU TOGGLE LOGIC
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn = document.getElementById('mobile-menu-btn');
  const iconOpen = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');

  const isHidden = menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !isHidden);
  iconOpen.classList.toggle('hidden', isHidden);
  iconClose.classList.toggle('hidden', !isHidden);
  btn.setAttribute('aria-expanded', String(isHidden));
}

function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn = document.getElementById('mobile-menu-btn');
  const iconOpen = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');

  menu.classList.add('hidden');
  iconOpen.classList.remove('hidden');
  iconClose.classList.add('hidden');
  btn.setAttribute('aria-expanded', 'false');
}

// 1. PROPERTY LISTINGS ARRAY
const properties = [
  {
    title: "5 BHK Luxury Triplex Bungalow",
    location: "Vaishali Nagar, Jaipur",
    category: "residential",
    price: "₹ 2.25 Cr",
    specs: "175 Sq. Yards • North Facing • Lift & Home Theatre",
    badge: "JDA Approved",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Prime Main-Road Commercial Showroom",
    location: "Gandhipath West, Jaipur",
    category: "commercial",
    price: "₹ 1.85 Cr",
    specs: "2,400 Sq. Ft. • 60' Wide Road • High Footfall",
    badge: "Pre-Leased Option",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "RIICO Industrial Plot & Warehouse",
    location: "Ajmer Road Corridor, Jaipur",
    category: "industrial",
    price: "₹ 3.10 Cr",
    specs: "1,000 Sq. Meters • Heavy Vehicle Access • Clear Title",
    badge: "Industrial Zone",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "4 BHK Independent Designer Villa",
    location: "Nityanand Nagar, Vaishali Nagar",
    category: "residential",
    price: "₹ 1.65 Cr",
    specs: "150 Sq. Yards • Modular Kitchen • 40' Road",
    badge: "Ready to Move",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Corporate Office Floor Plate",
    location: "C-Scheme / Tonk Road, Jaipur",
    category: "commercial",
    price: "₹ 1.40 Cr",
    specs: "1,850 Sq. Ft. • Furnished • Reserved Parking",
    badge: "High ROI",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Gated Township Residential Plot",
    location: "Sirsi Road, Jaipur",
    category: "industrial",
    price: "₹ 58 Lac",
    specs: "200 Sq. Yards • Park Facing • 90% Bank Loanable",
    badge: "JDA & RERA",
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"
  }
];

// 2. RENDER & FILTER PROPERTIES
function renderProperties(filter = 'all') {
  const grid = document.getElementById('property-grid');
  const filtered = filter === 'all' ? properties : properties.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(prop => `
    <div class="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition flex flex-col">
      <div class="relative h-56">
        <img src="${prop.img}" alt="${prop.title}" class="w-full h-full object-cover">
        <span class="absolute top-3 left-3 bg-slate-900/90 text-amber-400 text-xs font-bold px-3 py-1 rounded-full">${prop.badge}</span>
        <span class="absolute bottom-3 right-3 bg-amber-500 text-slate-950 font-extrabold text-sm px-3.5 py-1 rounded-lg shadow">${prop.price}</span>
      </div>
      <div class="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p class="text-xs font-bold text-amber-600 uppercase tracking-wide">${prop.location}</p>
          <h3 class="text-lg font-extrabold text-slate-900 mt-1">${prop.title}</h3>
          <p class="text-sm text-slate-600 mt-2">${prop.specs}</p>
        </div>
        <a href="https://wa.me/919571596542?text=Hi%20Shagun%20Properties,%20I%20am%20interested%20in:%20${encodeURIComponent(prop.title)}" target="_blank" rel="noopener noreferrer"
           class="mt-6 block text-center bg-slate-100 hover:bg-slate-900 text-slate-900 hover:text-white font-bold py-2.5 rounded-lg text-sm transition">
          Enquire on WhatsApp
        </a>
      </div>
    </div>
  `).join('');
}

function filterProperties(category, clickedBtn) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('bg-slate-900', 'text-white');
    btn.classList.add('bg-white', 'text-slate-700');
  });
  if (clickedBtn) {
    clickedBtn.classList.remove('bg-white', 'text-slate-700');
    clickedBtn.classList.add('bg-slate-900', 'text-white');
  }
  renderProperties(category);
}

// 3. EMI CALCULATOR LOGIC
function calculateEMI() {
  const P = parseFloat(document.getElementById('loan-amount').value);
  const annualRate = parseFloat(document.getElementById('interest-rate').value);
  const years = parseInt(document.getElementById('loan-tenure').value);

  document.getElementById('loan-amount-label').innerText = '₹ ' + P.toLocaleString('en-IN');
  document.getElementById('interest-rate-label').innerText = annualRate + '%';
  document.getElementById('loan-tenure-label').innerText = years + ' Years';

  const r = annualRate / 12 / 100;
  const n = years * 12;
  const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayable = emi * n;
  const totalInterest = totalPayable - P;

  document.getElementById('emi-result').innerText = '₹ ' + Math.round(emi).toLocaleString('en-IN');
  document.getElementById('total-interest').innerText = '₹ ' + Math.round(totalInterest).toLocaleString('en-IN');
  document.getElementById('total-payment').innerText = '₹ ' + Math.round(totalPayable).toLocaleString('en-IN');
}

// 4. WHATSAPP LEAD FORM SUBMISSION
function sendWhatsAppInquiry(e) {
  e.preventDefault();
  const name = document.getElementById('lead-name').value;
  const phone = document.getElementById('lead-phone').value;
  const type = document.getElementById('lead-type').value;
  const msg = document.getElementById('lead-msg').value;

  const text = `New Website Inquiry:%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Looking for:* ${type}%0A*Details:* ${msg}`;
  window.open(`https://wa.me/919571596542?text=${text}`, '_blank');
}

// Initialize on load
renderProperties();
calculateEMI();
