(() => {
  'use strict';

  const WHATSAPP = '919092820567';
  const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  const pad = (n) => String(n).padStart(2, '0');

  const PRODUCTS = [
    {
      name: 'Coco Peat',
      img: 'assets/img/product-block.jpg',
      isPhoto: true,
      cat: 'media',
      badge: 'Low EC & High EC',
      line: 'Natural growing medium pressed into easy-to-store blocks and briquettes.',
      highlights: [
        ['Sizes', '5 kg Block & 650 g Briquette'],
        ['Hydrated Yield', '70–75 L / 5 kg · 8–10 L / brick']
      ],
      desc: '100% natural growing medium made from coconut husk. Available washed (Low EC < 0.5 mS/cm) for nurseries and unwashed (High EC) for field soil conditioning.',
      specs: [
        ['Grades', 'Low EC (< 0.5 mS/cm) & High EC'],
        ['Formats', '5 kg blocks, 650 g briquettes, discs, shrink-wrapped'],
        ['Expansion', '70–75 Litres / 5 kg · 8–10 Litres / 650 g'],
        ['Bundles', '625 bundles × 4 = 2,500 · 1,250 × 4 = 5,000 blocks'],
        ['Pallets', '220 blocks per pallet (10 or 20 pallets)']
      ]
    },
    {
      name: 'Coco Chips',
      img: 'assets/img/coco-chips.jpg',
      isPhoto: false,
      cat: 'media',
      badge: 'Custom Cuts',
      line: 'Chunky coconut husk cuts for healthy root aeration and fast drainage.',
      highlights: [
        ['Ideal For', 'Orchids, Soil Mix & Bedding'],
        ['Formats', 'Compressed blocks or loose cut']
      ],
      desc: 'Compressed husk blocks cut into uniform chip sizes to your requirements. Increases air porosity and water holding capacity in potting mixes.',
      specs: [
        ['Formats', 'Compressed blocks cut to buyer dimensions'],
        ['Uses', 'Soil conditioner, potting mixes, orchids, animal bedding'],
        ['Pallets', '220 blocks per pallet · 10 or 20 pallets per load']
      ]
    },
    {
      name: 'Coir Fibre',
      img: 'assets/img/coir-fibre.jpg',
      isPhoto: false,
      cat: 'fibre',
      badge: 'Brown & White',
      line: 'Clean natural fibre extracted from coconut husk in strapped bales.',
      highlights: [
        ['Types', 'Brown & White Coir Fibre'],
        ['Packing', 'Compressed hydraulic bales']
      ],
      desc: 'Tough natural fibre supplied in brown and white grades for making mats, brushes, ropes, upholstery, and mattresses.',
      specs: [
        ['Types', 'Brown coir fibre, white coir fibre'],
        ['Packing', 'Hydraulically compressed strapped bales'],
        ['Per 40 ft', '180–198 bales (20–22 tons)']
      ]
    },
    {
      name: 'Geo Textiles',
      img: 'assets/img/geo-textiles.jpg',
      isPhoto: false,
      cat: 'fibre',
      badge: '300–900 GSM',
      line: 'Woven coir netting that stabilizes slopes, banks, and roadsides naturally.',
      highlights: [
        ['Grades', '300, 700 & 900 GSM'],
        ['Roll Weight', '40 kg or 70 kg per roll']
      ],
      desc: '100% biodegradable woven coir mesh made from hand-twisted or machine-spun yarn to prevent soil erosion on embankments and hillsides.',
      specs: [
        ['Common Grades', '300 GSM, 700 GSM, 900 GSM'],
        ['Roll Weight', '40 kg or 70 kg per roll (±5%)'],
        ['Per 40 ft HC', '110 rolls'],
        ['Packing', 'White polythene covered']
      ]
    },
    {
      name: 'Coir Mats',
      img: 'assets/img/coir-mats.jpg',
      isPhoto: false,
      cat: 'garden',
      badge: 'Custom Sizes',
      line: 'Hard-wearing, absorbent natural bristle mats for homes and entrances.',
      highlights: [
        ['Material', 'Natural Coir Bristle'],
        ['Sizes', 'Made to buyer order']
      ],
      desc: 'Durable, weather-resistant natural coir mats crafted in custom dimensions, colours, and clean border patterns.',
      specs: [
        ['Sizes & Designs', 'Tailored to buyer specification'],
        ['Properties', 'Absorbent & weather-resistant natural bristle'],
        ['Packing', 'White polythene covered']
      ]
    },
    {
      name: 'Garden Articles',
      img: 'assets/img/garden-articles.jpg',
      isPhoto: false,
      cat: 'garden',
      badge: 'Pots & Moss Poles',
      line: 'Biodegradable coir pots, planters, and plant support poles.',
      highlights: [
        ['Range', 'Coir Pots, Planters & Poles'],
        ['Benefit', '100% Natural & Biodegradable']
      ],
      desc: 'Eco-friendly gardening essentials crafted from natural coir fibre that retain moisture around roots and transplant directly into soil.',
      specs: [
        ['Range', 'Coir pots, planters, moss poles & garden supports'],
        ['Sizes', 'As per buyer requirement and specification']
      ]
    },
    {
      name: 'Grow Bags',
      img: 'assets/img/grow-bags.jpg',
      isPhoto: false,
      cat: 'media',
      badge: '5 L · 10 L · Hydro',
      line: 'Ready-to-plant bags filled with washed coco peat for clean greenhouse crops.',
      highlights: [
        ['Sizes', '5 Litre, 10 Litre & Hydro Slabs'],
        ['Use', 'Polyhouses & Hydroponics']
      ],
      desc: 'Open-top and slab grow bags pre-filled with custom coco peat and chip blends to protect vegetables and berries from soil-borne diseases.',
      specs: [
        ['Sizes', '5 litre, 10 litre, and hydroponic grow bags'],
        ['Uses', 'Horticulture, hydroponics, greenhouse cultivation']
      ]
    },
    {
      name: 'Needle Felt',
      img: 'assets/img/needle-felt.jpg',
      isPhoto: false,
      cat: 'fibre',
      badge: 'Non-Woven',
      line: 'Non-woven coir mat rolls for lawns, mulch beds, and slope protection.',
      highlights: [
        ['Material', '100% Needle-Punched Coir'],
        ['Use', 'Lawns & Soil Erosion Control']
      ],
      desc: 'Dense non-woven fabric made from 100% coir fibre that holds soil steady, suppresses weeds, and keeps lawn turf moist.',
      specs: [
        ['Material', '100% coir fibre, needle-punched'],
        ['Uses', 'Soil erosion control, lawn development, plant growth']
      ]
    }
  ];

  // Render Clear Product Cards
  const grid = document.getElementById('productGrid');
  if (grid) {
    grid.innerHTML = PRODUCTS.map((p, i) => `
      <article class="p-card" data-cat="${p.cat}">
        <div class="p-media">
          <img src="${p.img}" alt="${p.name}" class="${p.isPhoto ? 'is-photo' : ''}" loading="lazy">
          <span class="p-badge">${p.badge}</span>
        </div>
        <div class="p-body">
          <h3>${pad(i + 1)}. ${p.name}</h3>
          <p class="p-desc">${p.line}</p>
          <ul class="p-highlights">
            ${p.highlights.map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`).join('')}
          </ul>
          <div class="p-actions">
            <a class="btn btn--gold" href="${waLink(`Hi Kathir CocoPeat, please share today’s price for ${p.name}.`)}" target="_blank" rel="noopener">Enquire on WhatsApp</a>
            <button class="btn btn--line" type="button" data-spec="${i}">Full Specs</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  // Category Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.p-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      cards.forEach((c) => {
        c.hidden = !(target === 'all' || c.dataset.cat === target);
      });
    });
  });

  // Full Specs Modal
  const modal = document.getElementById('modal');
  function openSpecs(i) {
    const p = PRODUCTS[i];
    if (!p || !modal) return;
    const mImg = document.getElementById('modalImg');
    if (mImg) {
      mImg.src = p.img;
      mImg.alt = p.name;
      mImg.classList.toggle('is-photo', p.isPhoto);
    }
    document.getElementById('modalNo').textContent = `${pad(i + 1)} · ${p.badge}`;
    document.getElementById('modalTitle').textContent = p.name;
    document.getElementById('modalDesc').textContent = p.desc;
    document.getElementById('modalSpecs').innerHTML = p.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    document.getElementById('modalWa').href = waLink(`Hi Kathir CocoPeat, I would like a quote for ${p.name}.`);
    modal.showModal();
  }

  if (grid) {
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-spec]');
      if (btn) openSpecs(Number(btn.dataset.spec));
    });
  }
  if (modal) {
    document.getElementById('modalClose')?.addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  }

  // Quantity Helper
  const SIZES = {
    low5: { label: '5 kg Block (Low EC — Washed)', kg: 5, litres: 72 },
    high5: { label: '5 kg Block (High EC — Unwashed)', kg: 5, litres: 67 },
    briq650: { label: '650 g Briquette (Compact Brick)', kg: 0.65, litres: 9 }
  };
  const estProduct = document.getElementById('estProduct');
  const estQty = document.getElementById('estQty');
  const estWeight = document.getElementById('estWeight');
  const estVolume = document.getElementById('estVolume');
  const estWaBtn = document.getElementById('estWhatsappBtn');
  const qPills = document.querySelectorAll('.q-pill');

  function updateHelper() {
    if (!estProduct || !estQty || !estWeight || !estVolume || !estWaBtn) return;
    const spec = SIZES[estProduct.value] || SIZES.low5;
    let qty = parseInt(estQty.value, 10);
    if (!Number.isFinite(qty) || qty < 1) qty = 1;

    const totalKg = qty * spec.kg;
    const totalLitres = qty * spec.litres;
    const fKg = totalKg.toLocaleString('en-IN', { maximumFractionDigits: 1 });
    const fLitres = totalLitres.toLocaleString('en-IN');

    estWeight.textContent = `${fKg} kg`;
    estVolume.textContent = `~${fLitres} Litres`;

    qPills.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.qty) === qty));

    estWaBtn.href = waLink([
      'Hi Kathir CocoPeat,',
      `Please share price for ${qty.toLocaleString('en-IN')} pieces of ${spec.label}.`,
      `Total weight: ${fKg} kg (~${fLitres} Litres hydrated).`
    ].join('\n'));
  }

  if (estProduct && estQty) {
    estProduct.addEventListener('change', updateHelper);
    estQty.addEventListener('input', updateHelper);
    qPills.forEach((p) => p.addEventListener('click', () => {
      estQty.value = p.dataset.qty || '500';
      updateHelper();
    }));
    updateHelper();
  }

  // Populate Select & Quick Quote Form
  const qProduct = document.getElementById('qProduct');
  if (qProduct) {
    qProduct.insertAdjacentHTML('beforeend', PRODUCTS.map((p) => `<option value="${p.name}">${p.name}</option>`).join('') + '<option value="Multiple products">Multiple products</option>');
  }

  const form = document.getElementById('quoteForm');
  const copyBtn = document.getElementById('copyBtn');
  const statusEl = document.getElementById('formStatus');

  function setStatus(msg, isError = false) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.classList.toggle('is-error', isError);
  }

  function buildMessage() {
    const name = (document.getElementById('qName')?.value || '').trim();
    const city = (document.getElementById('qCity')?.value || '').trim();
    const product = (document.getElementById('qProduct')?.value || '').trim();
    const details = (document.getElementById('qMessage')?.value || '').trim();

    if (!name || !city || !product) {
      setStatus('Please enter your name, city, and product.', true);
      if (!name) document.getElementById('qName')?.focus();
      else if (!city) document.getElementById('qCity')?.focus();
      else document.getElementById('qProduct')?.focus();
      return null;
    }

    setStatus('');
    return [
      'Hi Kathir CocoPeat, I would like a quote.',
      `Name: ${name}`,
      `City / State: ${city}`,
      `Product: ${product}`,
      details ? `Details: ${details}` : null
    ].filter(Boolean).join('\n');
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = buildMessage();
      if (!text) return;
      window.open(waLink(text), '_blank', 'noopener');
      setStatus('Opening WhatsApp with your message.');
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = buildMessage();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        setStatus('Message copied. You can paste it into WhatsApp.');
      } catch {
        setStatus('Could not copy automatically. Please tap "Send on WhatsApp".', true);
      }
    });
  }

  // Mobile Menu
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  }
})();
