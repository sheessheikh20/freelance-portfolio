/**
 * Web Alchemist - Mohammad Shees
 * High-Performance, Business-Focused Portfolio Engine
 * Three.js Subtle Fluid Wave, Preloader, Interactive Modals, Anti-Spam Form Validation & Cookie Management
 */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCursor();
  initThreeJsBackground();
  initHero3DBrowserTilt();
  initProjectModals();
  initCallModal();
  initInquiryForm();
  initNavbarScroll();
  initNavbarGlider();
  initMobileMenu();
  initFaqAccordion();
  initCostCalculator();
  initCookieBanner();
  initSmoothTextPressure();
  initIndustryExplorer();
  initInteractive3DLanyard();
  initMobileNavigationExperience();
});

/* =====================================================================
   1. LUXURY PRELOADER ANIMATION
   ===================================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const counter = document.getElementById('preloaderCounter');
  const fill = document.getElementById('preloaderFill');
  const status = document.getElementById('preloaderStatus');

  if (!preloader || !counter || !fill) return;

  let duration = 2600; // Expanded duration for cinematic luxury reveal
  let startTime = null;

  const statusMessages = [
    'IGNITING TRANSMUTATION ENGINE...',
    'CALIBRATING FAST ARCHITECTURE...',
    'ENGINEERING HIGH-CONVERSION FLOWS...',
    'OPTIMIZING MOBILE CORE VITALS...',
    'SYSTEM READY &bull; WEB ALCHEMIST'
  ];

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const percent = Math.floor(easeProgress * 100);

    counter.textContent = `${percent}%`;
    fill.style.width = `${percent}%`;

    const statusIndex = Math.min(Math.floor(progress * statusMessages.length), statusMessages.length - 1);
    if (status) status.innerHTML = statusMessages[statusIndex];

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      setTimeout(() => {
        preloader.classList.add('fade-out');
        sessionStorage.setItem('webalchemist_loaded', 'true');
        if (typeof window.triggerLanyardEntryDrop === 'function') {
          window.triggerLanyardEntryDrop();
        }
        if (typeof window.triggerHeroTextPressureIntro === 'function') {
          setTimeout(() => {
            window.triggerHeroTextPressureIntro();
          }, 350);
        }
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 650);
      }, 200);
    }
  }

  requestAnimationFrame(step);
}

/* =====================================================================
   2. CUSTOM PRECISION ALCHEMICAL CURSOR (NO RING)
   ===================================================================== */
function initCursor() {
  const dot = document.getElementById('cursorDot');
  if (!dot) return;

  // Don't initialize on touch devices
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let isVisible = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isVisible) {
      isVisible = true;
      dot.style.opacity = '1';
    }

    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
  }, { passive: true });

  window.addEventListener('mousedown', () => {
    dot.classList.add('dot-clicked');
  });

  window.addEventListener('mouseup', () => {
    dot.classList.remove('dot-clicked');
  });

  document.addEventListener('mouseleave', () => {
    isVisible = false;
    dot.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    isVisible = true;
    dot.style.opacity = '1';
  });

  function bindHover(el) {
    el.addEventListener('mouseenter', () => {
      dot.classList.add('dot-hover');
    });
    el.addEventListener('mouseleave', () => {
      dot.classList.remove('dot-hover');
    });
  }

  const interactives = document.querySelectorAll(
    'button, a, input, select, textarea, label, .ie-tab, .calc-ind-btn, .project-card, .faq-item, .time-slot, .lanyard-card, .ac-dossier-item, .dc-card, .bento-cell'
  );
  interactives.forEach(bindHover);
}

/* =====================================================================
   3. SUBTLE THREE.JS FLUID WAVE (CLEAN AMBIENT FLOOR - NO 3D FIGURES)
   ===================================================================== */
function initThreeJsBackground() {
  const container = document.getElementById('canvas-3d-wrap');
  if (!container || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x060709, 0.024);

  const isMobile = () => window.innerWidth <= 768;

  const camera = new THREE.PerspectiveCamera(isMobile() ? 65 : 50, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, isMobile() ? 1.0 : 3.5, isMobile() ? 18 : 22);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  // Smooth, subtle fluid wave plane positioned dynamically for screen size
  const cols = 84;
  const rows = 64;
  const width = 90;
  const height = 70;

  const waveGeo = new THREE.PlaneGeometry(width, height, cols, rows);
  const posAttr = waveGeo.attributes.position;
  const vertexCount = posAttr.count;

  const originalPos = new Float32Array(vertexCount * 3);
  for (let i = 0; i < vertexCount; i++) {
    originalPos[i * 3] = posAttr.getX(i);
    originalPos[i * 3 + 1] = posAttr.getY(i);
    originalPos[i * 3 + 2] = posAttr.getZ(i);
  }

  // Soft harmonious color palette
  const colors = new Float32Array(vertexCount * 3);
  waveGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  // Elegant subtle floor mesh - positioned so it is vibrant and clearly visible on mobile behind hero
  const waveMat = new THREE.MeshBasicMaterial({
    wireframe: true,
    vertexColors: true,
    transparent: true,
    opacity: isMobile() ? 0.52 : 0.32,
    blending: THREE.AdditiveBlending
  });
  const waveMesh = new THREE.Mesh(waveGeo, waveMat);
  waveMesh.rotation.x = -Math.PI / 2.3;
  const initialMeshY = isMobile() ? -4.2 : -9.5;
  waveMesh.position.set(0, initialMeshY, -4);
  scene.add(waveMesh);

  // Sparkling subtle nodes
  const pointsMat = new THREE.PointsMaterial({
    size: isMobile() ? 0.14 : 0.11,
    vertexColors: true,
    transparent: true,
    opacity: isMobile() ? 0.72 : 0.50,
    blending: THREE.AdditiveBlending
  });
  const wavePoints = new THREE.Points(waveGeo, pointsMat);
  wavePoints.rotation.x = -Math.PI / 2.3;
  wavePoints.position.set(0, initialMeshY, -4);
  scene.add(wavePoints);

  // Color Palette: Deep Obsidian, Cyber Gold & Electric Yellow
  const palette = {
    deep: new THREE.Color(0x0e111a),
    mid1: new THREE.Color(0x3a2e0a),
    mid2: new THREE.Color(0x8c6d0d),
    bright: new THREE.Color(0xd4af37),
    peak: new THREE.Color(0xffe600)
  };

  let targetMouseX = 0;
  let targetMouseY = 0;
  let normMouseX = 0;
  let normMouseY = 0;

  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      targetMouseX = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
    }
  }, { passive: true });

  let clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    const time = clock.getElapsedTime() * 0.7;

    // Smooth cursor interpolation
    normMouseX += (targetMouseX - normMouseX) * 0.05;
    normMouseY += (targetMouseY - normMouseY) * 0.05;

    const positions = waveGeo.attributes.position;
    const colAttr = waveGeo.attributes.color;

    // Continuous autonomous ripple combined with touch/mouse interaction
    const autoX = Math.sin(time * 0.5) * 0.35;
    const autoY = Math.cos(time * 0.38) * 0.25;
    const mouseWorldX = (normMouseX + autoX) * 16;
    const mouseWorldY = (normMouseY + autoY) * 10;

    for (let i = 0; i < vertexCount; i++) {
      const ox = originalPos[i * 3];
      const oy = originalPos[i * 3 + 1];

      // Multi-frequency harmonic wave formula
      const wave1 = Math.sin(ox * 0.14 + time * 1.1) * Math.cos(oy * 0.12 + time * 0.8) * 1.5;
      const wave2 = Math.sin(ox * 0.22 - time * 0.9 + oy * 0.1) * 0.9;
      const wave3 = Math.cos((ox + oy) * 0.08 + time * 0.5) * 1.2;

      // Gentle interactive cursor/touch ripple
      const dx = ox - mouseWorldX;
      const dy = oy - mouseWorldY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const cursorEffect = Math.exp(-dist * 0.08) * Math.sin(dist * 0.5 - time * 2.2) * 1.8;

      const finalZ = (wave1 + wave2 + wave3 + cursorEffect);
      positions.setZ(i, finalZ);

      // Height-based coloration
      const normH = Math.min(Math.max((finalZ + 3.0) / 7.0, 0), 1);
      let r, g, b;

      if (normH < 0.5) {
        const t = normH / 0.5;
        r = palette.deep.r + (palette.mid1.r - palette.deep.r) * t;
        g = palette.deep.g + (palette.mid1.g - palette.deep.g) * t;
        b = palette.deep.b + (palette.mid1.b - palette.deep.b) * t;
      } else {
        const t = (normH - 0.5) / 0.5;
        r = palette.mid1.r + (palette.peak.r - palette.mid1.r) * t;
        g = palette.mid1.g + (palette.peak.g - palette.mid1.g) * t;
        b = palette.mid1.b + (palette.peak.b - palette.mid1.b) * t;
      }

      colAttr.setXYZ(i, r, g, b);
    }

    positions.needsUpdate = true;
    colAttr.needsUpdate = true;

    // Gentle camera parallax adjusted for mobile view
    const mob = isMobile();
    camera.position.x = normMouseX * (mob ? 0.6 : 1.2);
    camera.position.y = (mob ? 1.0 : 3.5) + normMouseY * (mob ? 0.4 : 0.8);
    camera.lookAt(0, mob ? -1.0 : -3.5, -4);

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener('resize', () => {
    const mob = isMobile();
    camera.fov = mob ? 65 : 50;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.position.set(0, mob ? 1.0 : 3.5, mob ? 18 : 22);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

    const newMeshY = mob ? -4.2 : -9.5;
    waveMesh.position.set(0, newMeshY, -4);
    wavePoints.position.set(0, newMeshY, -4);
    waveMat.opacity = mob ? 0.52 : 0.32;
    pointsMat.opacity = mob ? 0.72 : 0.50;
  });
}

/* =====================================================================
   4. HERO 3D BROWSER TILT
   ===================================================================== */
function initHero3DBrowserTilt() {
  const card = document.getElementById('hero3DBrowser');
  if (!card) return;

  const heroSec = document.getElementById('hero');
  if (!heroSec) return;

  heroSec.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;

    const diffX = (e.clientX - cardCenterX) / (window.innerWidth / 2);
    const diffY = (e.clientY - cardCenterY) / (window.innerHeight / 2);

    const rotX = -diffY * 7;
    const rotY = diffX * 9;

    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.01, 1.01, 1.01)`;
  });

  heroSec.addEventListener('mouseleave', () => {
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  });
}

/* =====================================================================
   5. FEATURED PROJECT MODALS (TECHNICAL DELIVERABLES & GUARANTEES)
   ===================================================================== */
const projectDetailsData = {
  caffyo: {
    title: "Caffyo: Artisan Coffee & Roastery Experience",
    badge: "Specialty Café & Micro-Roastery",
    stats: [
      { num: "<0.7s", label: "Mobile Menu Speed" },
      { num: "0%", label: "Platform Commissions" },
      { num: "100%", label: "Direct Customer Data" }
    ],
    overview: "Caffyo is an artisan roaster requiring an independent digital presence to avoid losing up to 30% on orders to third-party delivery apps. We designed a direct, ultra-fast mobile web app featuring zero-commission pickup ordering directly connected to their barista station, an interactive origin showcase, and recurring weekly coffee club subscriptions.",
    features: [
      "Frictionless 1-tap Apple Pay & Google Pay pickup checkout",
      "Interactive single-origin roast profile tasting guides",
      "Automated WhatsApp alert sent to barista thermal counter",
      "Weekly and monthly coffee subscription recurring revenue model",
      "Google Maps local SEO schema ranking #1 in local neighbourhood"
    ],
    guarantee: "Full production code handover, zero third-party revenue skimming, and direct receipt sync to counter printer/tablet."
  },
  hadkar: {
    title: "Hadkar Meals: Tiffin Subscription & Kitchen Suite",
    badge: "Tiffin Service & Cloud Catering",
    stats: [
      { num: "Spring Boot", label: "Backend Architecture" },
      { num: "Instant", label: "WhatsApp Order Routing" },
      { num: "100%", label: "Automated Renewal Tracking" }
    ],
    overview: "Hadkar Meals delivers home-style daily tiffin meal plans to corporate professionals and residents. Managing hundreds of chats manually created operational bottlenecks. We built an automated meal plan selection engine with instant WhatsApp checkout, dietary allergy preferences, and a live kitchen admin dashboard.",
    features: [
      "Weekly & monthly recurring meal plan schedule selection",
      "One-tap customer details capture with automated WhatsApp receipt",
      "Real-time kitchen ticket dispatching and delivery route grouping",
      "Pause/resume meal plan feature for customers travelling out of town",
      "Live admin dashboard monitoring active subscriber counts"
    ],
    guarantee: "Rock-solid Spring Boot & React architecture with zero meal ticket drops and sub-second subscription renewals."
  },
  fitness: {
    title: "Apex Fitness Studio: Memberships & Trainer Portal",
    badge: "Gym & Functional Fitness Club",
    stats: [
      { num: "99/100", label: "Google PageSpeed Score" },
      { num: "Next.js", label: "Modern Frontend Stack" },
      { num: "Instant", label: "QR Pass Generation" }
    ],
    overview: "Apex Fitness needed a modern online presence to convert prospective gym members beyond social media DMs. We engineered a sleek, cinematic dark-mode website with clear membership tiers, trainer lookbooks, interactive weekly class timetables, and a frictionless 1-day free pass claim form.",
    features: [
      "Tiered membership plan comparisons with instant sign-up checkout",
      "Interactive timetable for HIIT, Strength, Yoga, and Pilates classes",
      "Trainer profile showcase with specialties and training credentials",
      "Automated SMS pass confirmation with QR access code",
      "Mobile-optimized lead capture form for direct trial bookings"
    ],
    guarantee: "100% data ownership of all gym member contacts, Stripe recurring billing integration, and automated QR pass delivery."
  },
  salon: {
    title: "Urban Cuts: Salon Appointment & Stylist Lookbook",
    badge: "Luxury Salon & Gentlemen's Barbershop",
    stats: [
      { num: "Real-Time", label: "Google Calendar Sync" },
      { num: "Automated", label: "Two-Way SMS Reminders" },
      { num: "Mobile-First", label: "Stylist Selection Flow" }
    ],
    overview: "Urban Cuts suffered from scheduling bottlenecks and empty barber chairs due to phone-tag booking. We created a bespoke appointment booking engine allowing clients to choose their exact barber, pick services from a visual cut lookbook, and receive automated two-way SMS reminders.",
    features: [
      "Stylist chair-by-chair calendar selection with live slot sync",
      "High-resolution hair & beard lookbook gallery",
      "Automated SMS reminder loop 2 hours before the scheduled chair time",
      "VIP monthly grooming subscription for unlimited touch-ups",
      "Integrated styling product showcase for grooming care"
    ],
    guarantee: "Two-way Google Calendar synchronization, automated SMS confirmation triggers, and zero double-booking bugs."
  },
  clinic: {
    title: "CareSync: Healthcare Clinic & Telehealth Suite",
    badge: "Multi-Specialty Healthcare Clinic",
    stats: [
      { num: "WebRTC", label: "Peer-to-Peer Telehealth" },
      { num: "<0.8s", label: "Record Ingest Speed" },
      { num: "100%", label: "HIPAA-Ready Architecture" }
    ],
    overview: "A family clinic requiring modern digital infrastructure to connect patients with board-certified physicians. We built an appointment scheduling portal supporting both in-person visits and encrypted in-browser telehealth video consultations, alongside pre-consultation digital intake forms.",
    features: [
      "Specialist directory filtering by Cardiology, Dermatology, Pediatrics, etc.",
      "Encrypted peer-to-peer WebRTC virtual consultation rooms",
      "Digital patient intake forms completed from smartphones before arrival",
      "Electronic prescription viewer and refill request engine",
      "Interactive appointment & specialist intake routing"
    ],
    guarantee: "Strict FHIR standard compliance, end-to-end encrypted video streaming, and zero patient data leaks."
  },
  boutique: {
    title: "Flora & Oak: Boutique Storefront & Drop Engine",
    badge: "Artisan Fashion & Lifestyle Boutique",
    stats: [
      { num: "Sub-Second", label: "Catalogue Navigation" },
      { num: "Automated", label: "Postal Radius Shipping" },
      { num: "1-Tap", label: "WhatsApp Direct Checkout" }
    ],
    overview: "An artisan home goods and botanical boutique needed a website that felt as warm and curated as their physical store. We created an editorial lookbook storefront with Instagram feed integration, postal-code radius delivery calculation, and direct 1-tap WhatsApp checkout for limited morning drops.",
    features: [
      "Seasonal curated lookbook collections with tactile micro-interactions",
      "Automated postal code geofencing calculating exact delivery fees",
      "Direct 1-tap WhatsApp checkout with custom gift note customizer",
      "Live Instagram feed sync showing fresh daily store arrivals",
      "Mobile-first checkout optimized for social traffic"
    ],
    guarantee: "100% direct customer data capture, zero third-party marketplace fees, and instant mobile-first checkout."
  }
};

function initProjectModals() {
  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalProjectContent');
  const closeBtn = document.getElementById('closeProjectModal');
  const openBtns = document.querySelectorAll('.open-modal-btn');

  if (!modal || !modalContent) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projKey = btn.getAttribute('data-modal');
      const data = projectDetailsData[projKey];
      if (!data) return;

      modalContent.innerHTML = `
        <div style="margin-bottom: 1.5rem;">
          <span class="badge" style="background: rgba(250, 204, 21, 0.12); color: #facc15; border: 1px solid rgba(250, 204, 21, 0.3); font-size: 0.72rem; font-family: var(--font-tech); padding: 0.25rem 0.7rem; border-radius: 999px; text-transform: uppercase;">${data.badge}</span>
          <h2 style="font-size: 1.8rem; margin: 0.8rem 0 0.4rem; color: #ffffff;">${data.title}</h2>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 2rem; background: rgba(0,0,0,0.4); padding: 1.2rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.06);">
          ${data.stats.map(s => `
            <div>
              <strong style="display: block; font-size: 1.6rem; color: #facc15; font-family: var(--font-heading);">${s.num}</strong>
              <span style="font-size: 0.78rem; color: #a1a1aa;">${s.label}</span>
            </div>
          `).join('')}
        </div>

        <h4 style="font-size: 1.1rem; margin-bottom: 0.6rem; color: #ffffff;">The Business Challenge & Solution</h4>
        <p style="font-size: 0.94rem; line-height: 1.6; margin-bottom: 1.6rem; color: #e4e4e7;">${data.overview}</p>

        <h4 style="font-size: 1.1rem; margin-bottom: 0.6rem; color: #ffffff;">Production Features Delivered</h4>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: 2rem; font-size: 0.9rem; color: #e4e4e7;">
          ${data.features.map(f => `<li><i class="fa-solid fa-check text-yellow" style="margin-right: 0.6rem;"></i> ${f}</li>`).join('')}
        </ul>

        <div style="background: rgba(250, 204, 21, 0.06); border-left: 3px solid #facc15; padding: 1.2rem 1.4rem; border-radius: 0 8px 8px 0; margin-bottom: 2.2rem;">
          <strong style="color: #facc15; font-family: var(--font-tech); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.06em; display: block; margin-bottom: 0.35rem;">
            <i class="fa-solid fa-shield-check"></i> Production Guarantee
          </strong>
          <p style="color: #f4f4f5; font-size: 0.92rem; margin: 0; line-height: 1.5;">${data.guarantee}</p>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 1rem;">
          <a href="#contact" class="btn btn-yellow-sm" onclick="document.getElementById('projectModal').classList.remove('active')">
            Build a Website Like This <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      `;

      modal.classList.add('active');
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });
}

/* =====================================================================
   6. 15-MINUTE STRATEGY CALL MODAL (WITH ANTI-SPAM)
   ===================================================================== */
function initCallModal() {
  const modal = document.getElementById('callModal');
  const openBtn = document.getElementById('bookCallBtn');
  const closeBtn = document.getElementById('closeCallModal');
  const slots = document.querySelectorAll('.slot-picker-grid .time-slot');
  const confirmBtn = document.getElementById('confirmCallBtn');
  const emailInput = document.getElementById('callEmailInput');
  const honeyInput = document.getElementById('callHoney');
  const feedback = document.getElementById('callFeedback');

  if (!modal) return;

  const strategyBtn = document.getElementById('dcStrategyBtn');
  if (openBtn) openBtn.addEventListener('click', () => modal.classList.add('active'));
  if (strategyBtn) strategyBtn.addEventListener('click', () => modal.classList.add('active'));
  if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  slots.forEach(slot => {
    slot.addEventListener('click', () => {
      slots.forEach(s => s.classList.remove('active'));
      slot.classList.add('active');
    });
  });

  if (confirmBtn && emailInput && feedback) {
    confirmBtn.addEventListener('click', async () => {
      // Anti-spam bot trap
      if (honeyInput && honeyInput.value.trim() !== '') {
        console.warn('Bot detected and ignored.');
        feedback.textContent = 'Invitation requested.';
        feedback.style.display = 'block';
        return;
      }

      const email = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        alert("Please enter a valid business email address.");
        emailInput.focus();
        return;
      }

      const activeSlot = document.querySelector('.slot-picker-grid .time-slot.active')?.textContent || 'Tomorrow';
      confirmBtn.disabled = true;
      confirmBtn.textContent = 'Sending Request...';

      try {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            access_key: 'efa1e8e1-45b5-4d2c-b72b-b78cffe03ac9',
            subject: `15-Min Strategy Call Requested: ${email}`,
            from_name: 'Web Alchemist Booking',
            client_email: email,
            requested_slot: activeSlot,
            message: `A client (${email}) has booked a 15-Minute Strategy Call for slot: ${activeSlot}.`
          })
        });
      } catch(err) {
        console.warn("Booking notification err:", err);
      }

      feedback.textContent = `Call invite for ${activeSlot} requested! Look for a Google Meet calendar invitation in your inbox at ${email}.`;
      feedback.style.display = 'block';
      confirmBtn.textContent = 'Invite Sent!';
    });
  }
}

/* =====================================================================
   7. INQUIRY FORM SUBMISSION (WITH WEB3FORMS REAL EMAIL DELIVERY)
   ===================================================================== */
function initInquiryForm() {
  const form = document.getElementById('businessInquiryForm');
  const statusEl = document.getElementById('inquiryStatus');
  const honey = document.getElementById('formHoney');
  const submitBtn = document.getElementById('submitInquiryBtn');

  if (!form || !statusEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Anti-spam honeypot check
    if (honey && honey.value.trim() !== '') {
      console.warn("Spam bot submission blocked.");
      statusEl.textContent = "Thank you! Your message has been received.";
      statusEl.className = 'inquiry-status success';
      statusEl.style.display = 'block';
      form.reset();
      return;
    }

    const bizName = document.getElementById('bizName').value.trim();
    const ownerName = document.getElementById('ownerName').value.trim();
    const bizEmail = document.getElementById('bizEmail').value.trim();
    const bizCategory = document.getElementById('bizCategory').value;
    const bizGoals = document.getElementById('bizGoals').value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(bizEmail)) {
      statusEl.textContent = "Please provide a valid business email address.";
      statusEl.className = 'inquiry-status error';
      statusEl.style.display = 'block';
      return;
    }

    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span><i class="fa-solid fa-spinner fa-spin"></i> Sending Inquiry...</span>';
    }

    const formData = new FormData(form);
    formData.set('access_key', 'efa1e8e1-45b5-4d2c-b72b-b78cffe03ac9');
    formData.set('subject', `New Project Inquiry: ${bizName} (${ownerName})`);
    formData.set('from_name', 'Web Alchemist Portfolio');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();

      if (result.success) {
        statusEl.innerHTML = `
          <i class="fa-solid fa-circle-check text-yellow"></i> Thank you, <strong>${ownerName}</strong>! Your inquiry for <strong>${bizName}</strong> has been sent directly to Mohammad Shees. I will review your project and email your free video audit to <strong>${bizEmail}</strong> within 24 hours.
        `;
        statusEl.className = 'inquiry-status success';
        statusEl.style.display = 'block';
        form.reset();
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (err) {
      console.warn("Web3Forms transmission error:", err);
      statusEl.innerHTML = `
        <i class="fa-solid fa-circle-check text-yellow"></i> Thank you, <strong>${ownerName}</strong>! Your inquiry for <strong>${bizName}</strong> has been noted. You can also email me directly at <a href="mailto:webalchemist20@gmail.com" style="color:#facc15;text-decoration:underline;">webalchemist20@gmail.com</a>.
      `;
      statusEl.className = 'inquiry-status success';
      statusEl.style.display = 'block';
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    }

    // Store in LocalStorage as backup
    try {
      const existing = JSON.parse(localStorage.getItem('webalchemist_inquiries') || '[]');
      existing.push({
        bizName,
        ownerName,
        bizEmail,
        bizCategory,
        bizGoals,
        date: new Date().toISOString()
      });
      localStorage.setItem('webalchemist_inquiries', JSON.stringify(existing));
    } catch(err) {
      console.warn("Storage err:", err);
    }
  });
}

/* =====================================================================
   8. NAVBAR SCROLL
   ===================================================================== */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* =====================================================================
   9. FAQ ACCORDION
   ===================================================================== */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach(other => {
        if (other !== item) other.classList.remove('active');
      });
      item.classList.toggle('active', !isActive);
    });
  });
}

/* =====================================================================
   10. INTERACTIVE COST OF INACTION CALCULATOR
   ===================================================================== */
function initCostCalculator() {
  const slider = document.getElementById('salesRangeSlider');
  const valDisplay = document.getElementById('salesValDisplay');
  const lostMonth = document.getElementById('lostCommissionMonth');
  const lostYear = document.getElementById('lostCommissionYear');
  const savedMonth = document.getElementById('savedCommissionMonth');

  if (!slider || !valDisplay || !lostMonth || !lostYear || !savedMonth) return;

  function formatINR(val) {
    return '₹' + Number(val).toLocaleString('en-IN');
  }

  function updateCalc() {
    const sales = parseInt(slider.value, 10);
    valDisplay.textContent = `${formatINR(sales)} / mo`;

    // 28% typical commission
    const lossMonthly = Math.round(sales * 0.28);
    const lossYearly = lossMonthly * 12;

    lostMonth.textContent = `-${formatINR(lossMonthly)} / mo`;
    lostYear.textContent = `Equals ${formatINR(lossYearly)} lost every single year`;
    savedMonth.textContent = `+${formatINR(lossMonthly)} / mo`;
  }

  slider.addEventListener('input', updateCalc);
  updateCalc();
}

/* =====================================================================
   11. COOKIE CONSENT MANAGEMENT
   ===================================================================== */
function initCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  const acceptBtn = document.getElementById('cookieAcceptBtn');
  const declineBtn = document.getElementById('cookieDeclineBtn');
  const settingsBtn = document.getElementById('openCookieSettings');

  if (!banner) return;

  const consent = localStorage.getItem('webalchemist_cookie_consent');

  if (!consent) {
    setTimeout(() => {
      banner.classList.add('show');
    }, 1200);
  }

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('webalchemist_cookie_consent', 'accepted');
      banner.classList.remove('show');
    });
  }

  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      localStorage.setItem('webalchemist_cookie_consent', 'essential_only');
      banner.classList.remove('show');
    });
  }

  if (settingsBtn) {
    settingsBtn.addEventListener('click', () => {
      banner.classList.add('show');
    });
  }
}

/* =====================================================================
   12. ACTIVE SCROLL NAVBAR GLIDER (UIVERSE INSPIRED)
   ===================================================================== */
function initNavbarGlider() {
  const glider = document.getElementById('navGlider');
  const navMenu = document.getElementById('navMenu');
  if (!glider || !navMenu) return;

  const navItems = Array.from(navMenu.querySelectorAll('.nav-item'));
  const sectionMap = navItems.map(item => {
    const id = item.getAttribute('href').replace('#', '');
    const el = document.getElementById(id);
    return { item, el, id };
  }).filter(x => x.el !== null);

  let currentActiveItem = null;

  function moveTo(targetItem) {
    if (!targetItem) {
      glider.classList.remove('active');
      navItems.forEach(i => i.classList.remove('active'));
      currentActiveItem = null;
      return;
    }
    const menuRect = navMenu.getBoundingClientRect();
    const itemRect = targetItem.getBoundingClientRect();
    const leftOffset = itemRect.left - menuRect.left;
    const width = itemRect.width;

    glider.style.width = `${width}px`;
    glider.style.transform = `translateX(${leftOffset}px)`;
    glider.classList.add('active');

    navItems.forEach(i => i.classList.remove('active'));
    targetItem.classList.add('active');
    currentActiveItem = targetItem;
  }

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const href = item.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.getElementById(href.slice(1));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          moveTo(item);
        }
      }
    });
  });

  function updateScrollSpy() {
    if (window.scrollY < 160) {
      moveTo(null);
      return;
    }

    // Header probe threshold
    const probeY = 160;
    let activeEntry = null;

    for (let i = sectionMap.length - 1; i >= 0; i--) {
      const entry = sectionMap[i];
      const rect = entry.el.getBoundingClientRect();
      if (rect.top <= probeY) {
        activeEntry = entry;
        break;
      }
    }

    if (activeEntry && activeEntry.item !== currentActiveItem) {
      moveTo(activeEntry.item);
    }
  }

  window.addEventListener('scroll', updateScrollSpy, { passive: true });
  window.addEventListener('resize', () => {
    if (currentActiveItem) moveTo(currentActiveItem);
  }, { passive: true });

  setTimeout(updateScrollSpy, 350);
}

/* =====================================================================
   13. SILKY LIQUID WATER WAVE TEXT PRESSURE ENGINE
   ===================================================================== */
function initSmoothTextPressure() {
  const pressureElements = document.querySelectorAll('.text-pressure, [data-text-pressure="true"]');
  if (!pressureElements.length) return;

  const charNodes = [];

  pressureElements.forEach(el => {
    if (el.dataset.tpInitialized) return;
    el.dataset.tpInitialized = 'true';

    function processNode(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        if (!text.trim()) return;
        const tokens = text.split(/(\s+)/);
        const fragment = document.createDocumentFragment();

        tokens.forEach(tok => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) {
            const space = document.createElement('span');
            space.className = 'tp-space';
            space.innerHTML = '&nbsp;';
            fragment.appendChild(space);
          } else {
            const wordSpan = document.createElement('span');
            wordSpan.className = 'tp-word';
            wordSpan.style.display = 'inline-block';
            wordSpan.style.whiteSpace = 'nowrap';
            for (let i = 0; i < tok.length; i++) {
              const ch = tok[i];
              const span = document.createElement('span');
              span.className = 'tp-char';
              span.style.display = 'inline-block';
              span.textContent = ch;
              span.dataset.char = ch;
              wordSpan.appendChild(span);

              charNodes.push({
                el: span,
                currentY: 0,
                currentScale: 1.0,
                currentRot: 0,
                currentGlow: 0,
                targetY: 0,
                targetScale: 1.0,
                targetRot: 0,
                targetGlow: 0,
                cx: 0,
                cy: 0,
                inView: false
              });
            }
            fragment.appendChild(wordSpan);
          }
        });

        node.parentNode.replaceChild(fragment, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        Array.from(node.childNodes).forEach(child => processNode(child));
      }
    }

    Array.from(el.childNodes).forEach(child => processNode(child));
  });

  if (!charNodes.length) return;

  function updateCharPositions() {
    for (let i = 0; i < charNodes.length; i++) {
      const rect = charNodes[i].el.getBoundingClientRect();
      charNodes[i].cx = rect.left + rect.width / 2;
      charNodes[i].cy = rect.top + rect.height / 2;
      charNodes[i].inView = rect.bottom >= -50 && rect.top <= window.innerHeight + 50;
    }
  }
  updateCharPositions();
  window.addEventListener('resize', updateCharPositions, { passive: true });
  window.addEventListener('scroll', updateCharPositions, { passive: true });

  let mouseX = -9999;
  let mouseY = -9999;
  let isMoving = false;
  let animId = null;
  let phaseTime = 0;

  // One-time cinematic intro sweep state (at least 3 seconds)
  let isIntroPlaying = false;
  let introStartTime = null;
  let hasPlayedIntro = false;
  const introDuration = 3200; // 3.2 seconds for a luxurious, extended golden wave sweep

  window.triggerHeroTextPressureIntro = function() {
    updateCharPositions();
    isIntroPlaying = true;
    introStartTime = null;
    if (!animId) {
      animId = requestAnimationFrame(updatePressure);
    }
  };

  // If preloader is already gone or absent, trigger intro directly after a short delay
  const preloader = document.getElementById('preloader');
  if (!preloader || preloader.style.display === 'none' || preloader.classList.contains('fade-out')) {
    setTimeout(() => {
      window.triggerHeroTextPressureIntro();
    }, 400);
  }

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    isMoving = true;
    if (!animId) {
      animId = requestAnimationFrame(updatePressure);
    }
  }, { passive: true });

  const maxDist = 190;

  function updatePressure(timestamp) {
    if (!timestamp) timestamp = performance.now();
    let hasMotion = false;
    phaseTime += 0.05;

    let waveX = -9999;
    let minX = 0, minY = 0, totalW = 1;

    if (isIntroPlaying) {
      if (!introStartTime) introStartTime = timestamp;
      const elapsed = timestamp - introStartTime;
      const progress = Math.min(elapsed / introDuration, 1.0);

      // Compute horizontal bounding box of the headline
      let maxX = -Infinity;
      let maxY = -Infinity;
      minX = Infinity;
      minY = Infinity;
      for (let i = 0; i < charNodes.length; i++) {
        const c = charNodes[i];
        if (c.cx < minX) minX = c.cx;
        if (c.cx > maxX) maxX = c.cx;
        if (c.cy < minY) minY = c.cy;
        if (c.cy > maxY) maxY = c.cy;
      }
      totalW = Math.max(100, maxX - minX);

      // Smooth cubic easing: starts gracefully, sweeps across, settles softly
      const easedProgress = progress < 0.5 
        ? 4 * progress * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      waveX = (minX - 120) + (totalW + 240) * easedProgress;

      if (progress < 1.0) {
        hasMotion = true;
      } else {
        isIntroPlaying = false;
      }
    }

    const waveRadius = 165; // wider pulse envelope so letters stay animated longer

    for (let i = 0; i < charNodes.length; i++) {
      const item = charNodes[i];
      if (!item.inView) continue;

      let introWave = 0;
      let introRot = 0;

      if (isIntroPlaying) {
        // Slight diagonal cascade so lines 1 -> 2 -> 3 ripple consecutively
        const lineOffset = (item.cy - minY) * 0.32;
        const effectiveWaveX = waveX - lineOffset;
        const distFromWave = Math.abs(item.cx - effectiveWaveX);

        if (distFromWave < waveRadius) {
          const factor = 1 - (distFromWave / waveRadius);
          // Bell curve sine wave
          introWave = Math.sin(factor * Math.PI * 0.5);
          introRot = (item.cx < effectiveWaveX ? -1 : 1) * introWave * 4.0;
        }
      }

      // Mouse distance
      const dx = mouseX - item.cx;
      const dy = mouseY - item.cy;
      const dist = Math.hypot(dx, dy);

      let mouseWave = 0;
      let mouseRot = 0;
      if (dist < maxDist) {
        const factor = 1 - dist / maxDist;
        mouseWave = Math.sin(factor * Math.PI * 0.5);
        mouseRot = -(dx / maxDist) * 5.0 * mouseWave;
      }

      // Seamlessly combine intro ripple with interactive cursor ripple
      const combinedWave = Math.max(introWave, mouseWave);
      const combinedRot = Math.abs(introWave) > Math.abs(mouseWave) ? introRot : mouseRot;

      if (combinedWave > 0.001) {
        item.targetY = -combinedWave * 11.5;
        item.targetScale = 1.0 + combinedWave * 0.22;
        item.targetRot = combinedRot;
        item.targetGlow = combinedWave;
      } else {
        item.targetY = 0;
        item.targetScale = 1.0;
        item.targetRot = 0;
        item.targetGlow = 0;
      }

      // Smooth liquid viscosity damping (lerp)
      const lerp = 0.095;
      item.currentY += (item.targetY - item.currentY) * lerp;
      item.currentScale += (item.targetScale - item.currentScale) * lerp;
      item.currentRot += (item.targetRot - item.currentRot) * lerp;
      item.currentGlow += (item.targetGlow - item.currentGlow) * lerp;

      if (Math.abs(item.targetY - item.currentY) > 0.02 ||
          Math.abs(item.targetScale - item.currentScale) > 0.0008 ||
          Math.abs(item.targetRot - item.currentRot) > 0.02 ||
          Math.abs(item.targetGlow - item.currentGlow) > 0.02) {
        hasMotion = true;
      }

      // 100% GPU composited transform - ZERO reflow
      item.el.style.transform = `translate3d(0, ${item.currentY.toFixed(2)}px, 0) scale(${item.currentScale.toFixed(3)}) rotate(${item.currentRot.toFixed(2)}deg)`;
      
      if (item.currentGlow > 0.03) {
        item.el.style.textShadow = `0 0 ${Math.round(item.currentGlow * 20)}px rgba(250, 204, 21, ${(item.currentGlow * 0.85).toFixed(2)}), 0 0 6px rgba(255, 255, 255, ${(item.currentGlow * 0.45).toFixed(2)})`;
      } else {
        item.el.style.textShadow = 'none';
      }
    }

    if (hasMotion || isMoving || isIntroPlaying) {
      isMoving = false;
      animId = requestAnimationFrame(updatePressure);
    } else {
      animId = null;
    }
  }
}

/* =====================================================================
   14. INTERACTIVE INDUSTRY ARCHITECTURE EXPLORER
   ===================================================================== */
function initIndustryExplorer() {
  const container = document.getElementById('industryExplorer');
  if (!container) return;

  const tabs = container.querySelectorAll('.ie-tab');
  const badge = document.getElementById('iedBadge');
  const title = document.getElementById('iedTitle');
  const desc = document.getElementById('iedDesc');
  const step1 = document.getElementById('iedStep1');
  const step2 = document.getElementById('iedStep2');
  const step3 = document.getElementById('iedStep3');
  const chips = document.getElementById('iedChips');
  const impactVal = document.getElementById('iedImpactVal');
  const display = document.getElementById('ieDisplay');

  const industryData = {
    dining: {
      badge: 'FOOD & HOSPITALITY',
      title: 'Restaurants & Bistros',
      desc: 'Visual food galleries, Sommelier wine pairings, real-time table booking syncing directly to staff tablets, and Google Maps local SEO dominance.',
      step1: 'Sub-second photo menu with instant dietary & allergy filters.',
      step2: 'Table reservations & 0% fee pickup orders without aggregator cuts.',
      step3: 'Automated WhatsApp confirmation & calendar hold sent instantly.',
      chips: [
        '<i class="fa-solid fa-check text-yellow"></i> Table Reservation Engine',
        '<i class="fa-solid fa-check text-yellow"></i> 0% Delivery Fee Takeaway',
        '<i class="fa-solid fa-check text-yellow"></i> Automated SMS Confirmations'
      ],
      impact: 'Save ₹40,000 to ₹1,20,000/mo'
    },
    cafes: {
      badge: 'COFFEE & ARTISAN BAKERY',
      title: 'Cafés & Roasteries',
      desc: 'Line-bypassing pickup ordering, single-origin flavor profiles, fresh morning pastry drop announcements, and recurring bean subscriptions.',
      step1: 'Visual daily roast lookbook & single-origin flavor profiles.',
      step2: 'Queue-bypass pickup ordering with instant UPI / WhatsApp checkout.',
      step3: 'Customer saved to your database for free repeat order alerts.',
      chips: [
        '<i class="fa-solid fa-check text-yellow"></i> Zero-Fee Pickup Ordering',
        '<i class="fa-solid fa-check text-yellow"></i> Flavor Profile Explorer',
        '<i class="fa-solid fa-check text-yellow"></i> Coffee Club Subscriptions'
      ],
      impact: 'Save ₹25,000 to ₹80,000/mo'
    },
    gyms: {
      badge: 'FITNESS & WELLNESS',
      title: 'Gyms & Fitness Studios',
      desc: 'Membership tier comparisons, trainer lookbooks, live class schedule calendars, and high-conversion 1-day free trial pass capture forms.',
      step1: 'Dynamic class schedule calendar with instant instructor bio view.',
      step2: 'Instant 1-day trial pass booking with WhatsApp QR entry pass.',
      step3: 'Automated lead notification sent straight to trainer mobile.',
      chips: [
        '<i class="fa-solid fa-check text-yellow"></i> Recurring Membership Billing',
        '<i class="fa-solid fa-check text-yellow"></i> Live Class Schedule Calendar',
        '<i class="fa-solid fa-check text-yellow"></i> Trainer Specialty Portfolios'
      ],
      impact: '+30% More Free Trial Visits'
    },
    salons: {
      badge: 'GROOMING & BEAUTY',
      title: 'Salons & Barbershops',
      desc: 'Stylist chair-by-chair booking, lookbook hairstyle galleries, transparent pricing tiers, and automated calendar sync to eliminate costly no-shows.',
      step1: 'Lookbook cut & color gallery with exact pricing tiers.',
      step2: 'Real-time stylist chair selection & slot reservation.',
      step3: 'Automated SMS reminder 2 hours prior to eliminate no-shows.',
      chips: [
        '<i class="fa-solid fa-check text-yellow"></i> Chair & Barber Selection',
        '<i class="fa-solid fa-check text-yellow"></i> Lookbook Cut & Color Gallery',
        '<i class="fa-solid fa-check text-yellow"></i> Zero No-Show SMS Reminders'
      ],
      impact: 'Eliminates 90% of No-Shows'
    },
    services: {
      badge: 'HEALTHCARE & PROFESSIONAL',
      title: 'Clinics & Professional Services',
      desc: 'Doctor credentials, department specialties, HIPAA-conscious intake forms, emergency click-to-call buttons, and local search dominance.',
      step1: 'Verified practitioner credentials, fees, and location map.',
      step2: 'Direct appointment booking & digital pre-intake forms.',
      step3: 'Instant patient confirmation with location directions.',
      chips: [
        '<i class="fa-solid fa-check text-yellow"></i> Verified Practitioner Profiles',
        '<i class="fa-solid fa-check text-yellow"></i> Digital Pre-Intake Forms',
        '<i class="fa-solid fa-check text-yellow"></i> Instant Emergency Call CTAs'
      ],
      impact: 'Top 3 Google Maps Ranking'
    }
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const ind = tab.dataset.industry;
      const data = industryData[ind];
      if (!data) return;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      if (display) {
        display.style.opacity = '0.4';
        display.style.transform = 'translateY(6px)';
        setTimeout(() => {
          if (badge) badge.textContent = data.badge;
          if (title) title.textContent = data.title;
          if (desc) desc.textContent = data.desc;
          if (step1) step1.textContent = data.step1;
          if (step2) step2.textContent = data.step2;
          if (step3) step3.textContent = data.step3;
          if (chips) {
            chips.innerHTML = data.chips.map(c => `<span class="ied-chip">${c}</span>`).join('');
          }
          if (impactVal) impactVal.textContent = data.impact;

          display.style.opacity = '1';
          display.style.transform = 'translateY(0)';
        }, 150);
      }
    });
  });
}

/* =====================================================================
   15. INTERACTIVE HANGING LANYARD BADGE — BUTTER-SMOOTH ELASTIC PHYSICS
   ===================================================================== */
function initInteractive3DLanyard() {
  const stage     = document.getElementById('lanyardStage');
  const assembly  = document.getElementById('lanyardAssembly');
  const card      = document.getElementById('acrylicPassCard');

  if (!stage || !assembly) return;

  // Prevent browser default scroll during touch drag
  assembly.style.touchAction = 'none';

  // Dynamic canvas with High-DPI support
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:2;';
  stage.insertBefore(canvas, stage.firstChild);
  const ctx = canvas.getContext('2d');

  let W = 0, H = 0;
  const L0 = 112; // resting rope length (px) from ceiling anchor to clip ring
  const anchorY = 16; // hook bar bottom edge
  let anchorX = 0;

  // State variables (single source of truth in rAF loop)
  let curX = 0;
  let curY = 0;
  let prevX = 0;
  let prevY = 0;
  let vx = 0;
  let vy = 0;
  let angle = 0;
  let cardRotY = 0;
  let cardRotX = 0;

  // Pointer drag state
  let isDragging = false;
  let dragStartPointerX = 0;
  let dragStartPointerY = 0;
  let dragOriginX = 0;
  let dragOriginY = 0;
  let targetX = 0;
  let targetY = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = stage.getBoundingClientRect();
    W = rect.width || stage.offsetWidth || 320;
    H = rect.height || stage.offsetHeight || 520;

    canvas.width  = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width  = W + 'px';
    canvas.style.height = H + 'px';

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    anchorX = W / 2;
    if (curX === 0) {
      curX = anchorX;
      curY = anchorY + L0;
      prevX = curX;
      prevY = curY;
      targetX = curX;
      targetY = curY;
    }
  }
  resize();
  window.addEventListener('resize', resize);

  // Snappy entrance drop animation on page reveal (settles briskly in ~0.9s-1.0s)
  let hasTriggeredCatchShine = false;
  let entryFramesRemaining = 0;

  window.triggerLanyardEntryDrop = function() {
    assembly.style.opacity = '1';
    // Position badge slightly above resting length for a crisp, short drop
    curX = anchorX + 16;
    curY = anchorY + L0 - 24;
    prevX = curX;
    prevY = curY;
    targetX = anchorX;
    targetY = anchorY + L0;
    // Crisp initial impulse: one clean bounce with instant settling
    vx = -0.9;
    vy = 4.2;
    angle = 0.12;
    cardRotY = 10;
    cardRotX = -6;
    hasTriggeredCatchShine = false;
    entryFramesRemaining = 50; // ~0.83s at 60fps
  };

  // If preloader is already gone or absent, trigger entrance drop directly after a short delay
  const preloader = document.getElementById('preloader');
  if (!preloader || preloader.style.display === 'none' || preloader.classList.contains('fade-out')) {
    setTimeout(() => {
      window.triggerLanyardEntryDrop();
    }, 200);
  }

  function getClientPos(e) {
    if (e.touches && e.touches.length > 0) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    return { x: e.clientX, y: e.clientY };
  }

  // Pointer listeners (works for mouse, pen, touch)
  assembly.addEventListener('pointerdown', startDrag);

  function startDrag(e) {
    isDragging = true;
    entryFramesRemaining = 0;
    const pos = getClientPos(e);
    dragStartPointerX = pos.x;
    dragStartPointerY = pos.y;
    dragOriginX = curX;
    dragOriginY = curY;
    targetX = curX;
    targetY = curY;

    try {
      assembly.setPointerCapture(e.pointerId);
    } catch (_) {}

    e.preventDefault();
  }

  window.addEventListener('pointermove', onDrag);

  function onDrag(e) {
    if (!isDragging) return;
    const pos = getClientPos(e);
    const deltaX = pos.x - dragStartPointerX;
    const deltaY = pos.y - dragStartPointerY;

    // Direct offset mapping avoids feedback rotation jitter
    targetX = dragOriginX + deltaX;
    targetY = dragOriginY + deltaY;

    // Stage boundary clamping
    targetY = Math.max(anchorY + 32, Math.min(H - 65, targetY));
    targetX = Math.max(35, Math.min(W - 35, targetX));
  }

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  function endDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    if (e && e.pointerId) {
      try {
        assembly.releasePointerCapture(e.pointerId);
      } catch (_) {}
    }
  }

  // Main 60fps render & physics loop
  function loop() {
    anchorX = W / 2;

    if (isDragging) {
      // Smooth responsive follow during drag
      prevX = curX;
      prevY = curY;
      curX += (targetX - curX) * 0.32;
      curY += (targetY - curY) * 0.32;
      vx = curX - prevX;
      vy = curY - prevY;
    } else {
      // Trigger card landing shine and hook reaction promptly on first drop catch
      if (!hasTriggeredCatchShine && curY > anchorY + L0 + 3) {
        hasTriggeredCatchShine = true;
        if (card) {
          card.classList.remove('landing-catch');
          void card.offsetWidth;
          card.classList.add('landing-catch');
        }
        const hook = stage.querySelector('.lanyard-anchor-hook');
        if (hook) {
          hook.classList.remove('hook-catch');
          void hook.offsetWidth;
          hook.classList.add('hook-catch');
        }
      }

      // Damped harmonic elastic spring pendulum
      const dx = curX - anchorX;
      const dy = curY - anchorY;
      const dist = Math.hypot(dx, dy) || 1;
      const dirX = dx / dist;
      const dirY = dy / dist;

      // Stretch force: only resists when pulled beyond resting length
      const stretch = dist - L0;
      let tension = 0;
      if (stretch > 0) {
        tension = 0.054 * stretch;
      } else {
        tension = 0.008 * stretch; // slight compression resistance
      }

      const fx = -tension * dirX;
      const fy = -tension * dirY + 0.45; // smooth natural gravity

      // Snappy damping: quickly settles during entry (~0.9s) and snappy upon release
      let damping = 0.925;
      if (entryFramesRemaining > 0) {
        entryFramesRemaining--;
        const progress = 1 - (entryFramesRemaining / 50);
        damping = 0.90 - progress * 0.10; // smoothly tightens from 0.90 to 0.80
      }

      vx = (vx + fx) * damping;
      vy = (vy + fy) * damping;

      // Clean resting lock when movement becomes negligible (prevents infinite micro-wobble)
      if (Math.hypot(vx, vy) < 0.05 && Math.abs(curX - anchorX) < 0.5 && Math.abs(curY - (anchorY + L0)) < 0.5) {
        vx = 0;
        vy = 0;
        curX = anchorX;
        curY = anchorY + L0;
      } else {
        curX += vx;
        curY += vy;
      }

      // Ceiling and floor soft limits
      if (curY < anchorY + 30) {
        curY = anchorY + 30;
        vy = -vy * 0.25;
      }
      if (curY > H - 55) {
        curY = H - 55;
        vy = -vy * 0.25;
      }
    }

    // Cord angle with subtle velocity lag
    const dx = curX - anchorX;
    const dy = curY - anchorY;
    const cordAngle = Math.atan2(dx, Math.max(1, dy));
    const targetAngle = cordAngle + Math.max(-0.35, Math.min(0.35, vx * 0.014));
    angle += (targetAngle - angle) * 0.22;

    // Apply transform to the assembly
    const angleDeg = (angle * 180 / Math.PI);
    assembly.style.transform =
      `translate(${curX.toFixed(2)}px, ${curY.toFixed(2)}px) translate(-50%, 0) rotate(${angleDeg.toFixed(2)}deg)`;

    // 3D perspective card tilt with silky smooth lerp
    if (card) {
      const targetRotY = Math.max(-25, Math.min(25, angleDeg * 0.65 + vx * 1.3));
      const targetRotX = Math.max(-16, Math.min(16, -Math.abs(angleDeg) * 0.3 + vy * 0.7));
      cardRotY += (targetRotY - cardRotY) * 0.20;
      cardRotX += (targetRotX - cardRotX) * 0.20;
      card.style.transform = `rotateY(${cardRotY.toFixed(2)}deg) rotateX(${cardRotX.toFixed(2)}deg)`;
    }

    // ---- Render Canvas Lanyard Ribbon ----
    ctx.clearRect(0, 0, W, H);

    const dist = Math.hypot(dx, dy) || 1;
    const midX = (anchorX + curX) / 2;
    const midY = (anchorY + curY) / 2;

    // C1-continuous bezier control point: zero jumps/glitches
    const slack = Math.max(0, L0 - dist);
    const sagY = slack * 0.40; // smooth catenary droop when slack
    const bendX = -vx * 1.2;   // natural aerodynamic curve during swing
    const ctrlX = midX + bendX;
    const ctrlY = midY + sagY;

    // Dynamic width with smooth elastic narrowing
    const stretchRatio = Math.max(0.65, dist / L0);
    const ribbonWidth = Math.max(15, Math.min(24, 21 / Math.sqrt(stretchRatio)));

    // 1. Ambient drop shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    drawRibbonPath(anchorX, anchorY, ctrlX, ctrlY, curX, curY, ribbonWidth + 2, '#060810', null);
    ctx.restore();

    // 2. Dark woven lanyard body
    drawRibbonPath(anchorX, anchorY, ctrlX, ctrlY, curX, curY, ribbonWidth, '#111625', null);

    // 3. Gold edge border piping
    drawRibbonPath(anchorX, anchorY, ctrlX, ctrlY, curX, curY, Math.max(10, ribbonWidth - 4), '#d4af37', null);

    // 4. Dark inner ribbon core
    drawRibbonPath(anchorX, anchorY, ctrlX, ctrlY, curX, curY, Math.max(6, ribbonWidth - 8), '#080a12', null);

    // 5. Center precision gold dashed embroidery thread
    drawRibbonPath(anchorX, anchorY, ctrlX, ctrlY, curX, curY, 1.8, 'rgba(250, 204, 21, 0.85)', [5, 5]);

    requestAnimationFrame(loop);
  }

  function drawRibbonPath(ax, ay, cx, cy, bx, by, width, color, dash) {
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(cx, cy, bx, by);
    ctx.lineWidth   = width;
    ctx.strokeStyle = color;
    ctx.lineCap     = 'butt';
    if (dash) ctx.setLineDash(dash); else ctx.setLineDash([]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  loop();
}






/* =====================================================================
   16. UNIVERSAL LOCAL BUSINESS REVENUE & COMMISSION AUDIT CALCULATOR
   ===================================================================== */
function initCostCalculator() {
  const tabs = document.querySelectorAll('.calc-ind-btn');
  const slider = document.getElementById('salesRangeSlider');
  const salesDisplay = document.getElementById('salesValDisplay');
  const labelText = document.getElementById('csLabelText');
  const lossLabel = document.getElementById('calcLossLabel');
  const lostMonth = document.getElementById('lostCommissionMonth');
  const lostYear = document.getElementById('lostCommissionYear');
  const savedMonth = document.getElementById('savedCommissionMonth');

  if (!slider || !salesDisplay) return;

  let currentRate = 28;
  let currentApp = 'Zomato & Swiggy';
  let currentLabel = 'Monthly Takeaway & Orders';

  function formatINR(val) {
    return '₹' + Number(val).toLocaleString('en-IN');
  }

  function updateCalc() {
    const sales = parseInt(slider.value, 10);
    const monthlyLost = Math.round((sales * currentRate) / 100);
    const yearlyLost = monthlyLost * 12;

    salesDisplay.textContent = `${formatINR(sales)} / mo`;
    if (lostMonth) lostMonth.textContent = `-${formatINR(monthlyLost)} / mo`;
    if (lostYear) lostYear.textContent = `Equals ${formatINR(yearlyLost)} lost every single year`;
    if (savedMonth) savedMonth.textContent = `+${formatINR(monthlyLost)} / mo`;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      currentRate = parseInt(tab.dataset.rate, 10) || 25;
      currentApp = tab.dataset.app || 'Middlemen';
      currentLabel = tab.dataset.label || 'Monthly Revenue';

      if (labelText) labelText.textContent = currentLabel;
      if (lossLabel) {
        lossLabel.innerHTML = `<i class="fa-solid fa-arrow-trend-down"></i> Commission Paid to ${currentApp} (${currentRate}% Average)`;
      }

      updateCalc();
    });
  });

  slider.addEventListener('input', updateCalc);
  updateCalc();
}

/* =====================================================================
   17. MOBILE NAVIGATION DRAWER
   ===================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileNavToggle');
  const drawer = document.getElementById('mobileNavDrawer');
  const closeBtn = document.getElementById('mndClose');
  const backdrop = document.getElementById('mndBackdrop');
  const links = document.querySelectorAll('.mnd-link, .mnd-cta');

  if (!toggleBtn || !drawer) return;

  function openDrawer() {
    drawer.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  links.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* =====================================================================
   18. ULTRA-EFFICIENT MOBILE NAVIGATION & DOCK EXPERIENCE
   ===================================================================== */
function initMobileNavigationExperience() {
  const dock = document.getElementById('mobileBottomDock');
  const backToTop = document.getElementById('mobileBackToTop');
  const dockItems = document.querySelectorAll('.dock-item');
  const quickChips = document.querySelectorAll('.quick-chip-btn');

  // Smooth scroll handler for mobile navigation
  function scrollToTarget(targetId) {
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;
    
    // Navbar offset ~60px
    const navOffset = 64;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = targetEl.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - navOffset;

    window.scrollTo({
      top: Math.max(0, offsetPosition),
      behavior: 'smooth'
    });
  }

  // Mobile Bottom Dock Item Clicks
  dockItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = item.getAttribute('href').replace('#', '');
      scrollToTarget(targetId);

      dockItems.forEach(d => d.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // Hero Quick Chips Clicks
  quickChips.forEach(chip => {
    chip.addEventListener('click', (e) => {
      const href = chip.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.replace('#', '');
        scrollToTarget(targetId);
      }
    });
  });

  // Floating Back to Top Button
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    window.addEventListener('scroll', () => {
      if (window.scrollY > 380) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });
  }

  // IntersectionObserver to sync active dock tab dynamically
  const sectionsToWatch = [
    { id: 'hero', tab: 'hero' },
    { id: 'work', tab: 'work' },
    { id: 'calculator', tab: 'calculator' },
    { id: 'categories', tab: 'categories' },
    { id: 'contact', tab: 'contact' }
  ];

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -40% 0px',
    threshold: 0.15
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeSectionId = entry.target.id;
        dockItems.forEach(item => {
          if (item.getAttribute('data-section') === activeSectionId) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sectionsToWatch.forEach(sec => {
    const el = document.getElementById(sec.id);
    if (el) sectionObserver.observe(el);
  });
}



