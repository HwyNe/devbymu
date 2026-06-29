// devbymu app.js - Vanilla JavaScript for Template Selection & Interactions

const templates = [
  {
    id: 'prestige',
    name: 'Prestige',
    type: '5-sayfa',
    cat: 'Kurumsal',
    desc: 'Güçlü kurumsal imaj, hizmet detayları ve entegre blog yapısı.',
    pages: ['Ana Sayfa', 'Hakkımızda', 'Hizmetler', 'Blog', 'İletişim'],
    color: '#2563EB',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600',
    demo: '/demos/prestige/index.html'
  },
  {
    id: 'lezzet',
    name: 'Lezzet',
    type: '5-sayfa',
    cat: 'Restoran / Kafe',
    desc: 'Detaylı menü, mekan galerisi, rezervasyon ve akıllı ulaşım.',
    pages: ['Ana Sayfa', 'Menü', 'Galeri', 'Rezervasyon', 'İletişim'],
    color: '#D97706',
    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600',
    demo: '/demos/lezzet/index.html'
  },
  {
    id: 'muayene',
    name: 'Muayene',
    type: '5-sayfa',
    cat: 'Klinik / Sağlık',
    desc: 'Hekim kadrosu, tedavi detayları ve akıllı randevu formu.',
    pages: ['Ana Sayfa', 'Hekimler', 'Hizmetler', 'Blog', 'İletişim'],
    color: '#059669',
    img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600',
    demo: '/demos/muayene/index.html'
  },
  {
    id: 'usta',
    name: 'Usta',
    type: '1-sayfa',
    cat: 'Esnaf / Tamirci',
    desc: 'Hızlı iletişim, WhatsApp butonu ve referanslar tek sayfada.',
    pages: ['Ana Sayfa'],
    color: '#EA580C',
    img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600',
    demo: '/demos/usta/index.html'
  },
  {
    id: 'modern',
    name: 'Modern',
    type: '1-sayfa',
    cat: 'Ajans / Portfolyo / Tanıtım',
    desc: 'Kişisel portfolyo, freelancer veya modern dijital hizmet tanıtımı için pürüzsüz tek sayfa.',
    pages: ['Ana Sayfa'],
    color: '#7C3AED',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    demo: '/demos/elektrik/index.html'
  },
  {
    id: 'nova',
    name: 'Nova Pro',
    type: '10-sayfa',
    cat: 'Gelişmiş Kurumsal Portal',
    desc: 'Detaylı ürün/hizmet kataloğu, geniş galeri, referanslar ve sertifikalar içeren 10 bölümlü statik kurumsal tanıtım.',
    pages: ['Ana Sayfa', 'Katalog', 'Hizmetler', 'Galeri', 'Belgeler', 'Referanslar', 'Hakkımızda', 'Blog', 'SSS', 'İletişim'],
    color: '#EC4899',
    img: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=600',
    demo: '/demos/nova/index.html'
  }
];

let activeFilter = 'all';

// Initialize functions on page load
document.addEventListener('DOMContentLoaded', () => {
  renderTemplates();
  initFormInteractions();
  initThemeInteractions();
});

// Render Template Cards to Grid
function renderTemplates() {
  const grid = document.getElementById('tmplGrid');
  if (!grid) return;

  const filteredList = activeFilter === 'all' 
    ? templates 
    : templates.filter(t => t.type === activeFilter);

  grid.innerHTML = filteredList.map(t => `
    <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col hover:shadow-md transition-all duration-300 group">
      <!-- Browser Mockup Header -->
      <div class="bg-slate-50 px-4 py-3 flex items-center justify-between border-b border-slate-100 shrink-0">
        <div class="flex gap-1.5 items-center">
          <div class="w-2.5 h-2.5 bg-rose-400 rounded-full"></div>
          <div class="w-2.5 h-2.5 bg-amber-400 rounded-full"></div>
          <div class="w-2.5 h-2.5 bg-emerald-400 rounded-full"></div>
        </div>
        <div class="bg-white rounded-md h-5 px-3 flex items-center justify-center text-[10px] text-slate-400 font-mono w-2/3 border border-slate-100">
          demo/${t.id}
        </div>
        <div class="w-6"></div>
      </div>
      
      <!-- Preview Image -->
      <div class="h-44 overflow-hidden relative bg-slate-100 shrink-0">
        <img src="${t.img}" alt="${t.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
        <div class="absolute inset-0 bg-slate-900/5 group-hover:bg-transparent transition-colors duration-300"></div>
      </div>

      <!-- Card Body -->
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-center mb-1.5">
            <span class="text-[10px] font-bold text-indigo-600 tracking-wider uppercase">${t.cat}</span>
            <span class="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-100 px-2 py-0.5 rounded-full font-medium">
              ${t.type === '1-sayfa' ? '1 Sayfa' : t.type === '5-sayfa' ? '5 Sayfa' : '10+ Sayfa'}
            </span>
          </div>
          <h3 class="font-bold text-slate-800 text-lg mb-2 group-hover:text-indigo-600 transition-colors">${t.name}</h3>
          <p class="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2">${t.desc}</p>
          
          <!-- Pages List -->
          <div class="flex flex-wrap gap-1 mb-4">
            ${t.pages.map(p => `<span class="text-[10px] px-2 py-0.5 bg-slate-50 text-slate-500 border border-slate-100 rounded">${p}</span>`).join('')}
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="grid grid-cols-2 gap-2 mt-auto shrink-0">
          <a href="${t.demo}" ${t.demo === '#' ? 'onclick="alert(\'Bu gelişmiş özel paket şablonudur. Doğrudan teklif formu doldurarak projenizi başlatabilirsiniz.\'); return false;"' : 'target="_blank"'} class="text-center bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1">
            Demo Gör <span class="text-[10px]">↗</span>
          </a>
          <button onclick="pickTemplate('${t.id}', '${t.type}')" class="bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border border-indigo-100 font-bold text-xs py-2.5 rounded-lg transition-all">
            Bunu İstiyorum
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Global filter templates trigger
window.filterTemplates = function(filterVal, btnElement) {
  activeFilter = filterVal;
  
  // Reset tabs style
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.classList.remove('bg-slate-900', 'text-white', 'border-slate-900');
    tab.classList.add('bg-white', 'text-slate-600', 'border-slate-200');
  });

  // Activate current tab style
  btnElement.classList.add('bg-slate-900', 'text-white', 'border-slate-900');
  btnElement.classList.remove('bg-white', 'text-slate-600', 'border-slate-200');

  renderTemplates();
};

// Autoselect package & template when button is clicked
window.pickTemplate = function(templateId, type) {
  const pkgSelect = document.getElementById('fpkg');
  const tmplSelect = document.getElementById('ftmpl');
  const contactSection = document.getElementById('contact');

  if (tmplSelect) {
    // find correct option
    for (let i = 0; i < tmplSelect.options.length; i++) {
      if (tmplSelect.options[i].value.toLowerCase().includes(templateId)) {
        tmplSelect.selectedIndex = i;
        break;
      }
    }
  }

  if (pkgSelect) {
    if (type === '1-sayfa') {
      pkgSelect.selectedIndex = 0; // 1 Sayfa (Tek Sayfa) — ₺3.990
    } else if (type === '5-sayfa') {
      pkgSelect.selectedIndex = 1; // Kurumsal (5 Sayfa) — ₺7.990
    } else {
      pkgSelect.selectedIndex = 2; // Pro (10+ Sayfa) — ₺13.990
    }
  }

  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
};

// Setup Form Submission & Validation
function initFormInteractions() {
  const formSubmitBtn = document.getElementById('formSubmitBtn');
  const mainForm = document.getElementById('cForm');
  const successMsg = document.getElementById('successMsg');

  if (formSubmitBtn && mainForm && successMsg) {
    formSubmitBtn.addEventListener('click', (e) => {
      e.preventDefault();

      const pkg = document.getElementById('fpkg').value;
      const tmpl = document.getElementById('ftmpl').value;
      const notes = document.getElementById('fnote').value.trim();

      // Create pre-filled WhatsApp message
      const messageText = `Merhaba, web sitesi teklifi almak istiyorum.

📦 Seçilen Paket: ${pkg}
🎨 Seçilen Şablon: ${tmpl}
📝 Notlar/İstekler: ${notes || 'Belirtilmedi'}`;

      const encodedMessage = encodeURIComponent(messageText);
      const whatsappUrl = `https://wa.me/905427756734?text=${encodedMessage}`;

      // Open WhatsApp in a new tab/window
      window.open(whatsappUrl, '_blank');

      // Hide form, show beautiful success state
      mainForm.classList.add('hidden');
      successMsg.classList.remove('hidden');
    });
  }
}

// Reset form to write a new request
window.resetContactForm = function() {
  const mainForm = document.getElementById('cForm');
  const successMsg = document.getElementById('successMsg');
  
  if (mainForm && successMsg) {
    mainForm.reset();
    successMsg.classList.add('hidden');
    mainForm.classList.remove('hidden');
  }
};

// Extra visual polish/interaction
function initThemeInteractions() {
  // Smooth scroll for all href anchor clicks
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
}
