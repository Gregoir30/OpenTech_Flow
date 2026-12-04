    // ─── SUIVI DES CONVERSIONS ───────────────────────────────
    // Envoie les événements dans window.dataLayer : prêt pour Google Tag Manager / GA4.
    window.dataLayer = window.dataLayer || [];
    function track(event, params) {
      window.dataLayer.push(Object.assign({ event: event }, params || {}));
    }
    document.addEventListener('click', e => {
      const el = e.target.closest('[data-track]');
      if (el) track(el.dataset.track);
    });

    // Accessibilité clavier : Entrée / Espace activent les éléments role="tab" et role="radio"
    document.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="tab"], [role="radio"]')) {
        e.preventDefault();
        e.target.click();
      }
    });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;


    // ─── THEME TOGGLE ─────────────────────────────────────────
    const html = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle');
    const saved = localStorage.getItem('theme');
    if (saved === 'light') html.classList.add('light');

    themeBtn.addEventListener('click', () => {
      html.classList.toggle('light');
      localStorage.setItem('theme', html.classList.contains('light') ? 'light' : 'dark');
      themeBtn.style.transform = 'scale(0.85)';
      setTimeout(() => themeBtn.style.transform = '', 200);
    });

    // ─── CURSOR ───────────────────────────────────────────────
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    if (cursor && follower && finePointer && !reduceMotion) {
      let mx = 0, my = 0, fx = 0, fy = 0;
      document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        cursor.style.left = mx - 5 + 'px';
        cursor.style.top = my - 5 + 'px';
      });
      function animFollower() {
        fx += (mx - fx - 18) * 0.12;
        fy += (my - fy - 18) * 0.12;
        follower.style.left = fx + 'px';
        follower.style.top = fy + 'px';
        requestAnimationFrame(animFollower);
      }
      animFollower();
      document.querySelectorAll('a,button,.portfolio-item,.service-card,.process-card').forEach(el => {
        el.addEventListener('mouseenter', () => { cursor.style.transform = 'scale(2)'; follower.style.transform = 'scale(1.5)'; });
        el.addEventListener('mouseleave', () => { cursor.style.transform = 'scale(1)'; follower.style.transform = 'scale(1)'; });
      });
    } else {
      if (cursor) cursor.remove();
      if (follower) follower.remove();
      document.documentElement.classList.add('no-custom-cursor');
    }

    // ─── TOAST NOTIFICATIONS ──────────────────────────────────
    function showToast(msg, icon = 'bi-info-circle-fill') {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const toast = document.createElement('div');
      toast.className = 'toast-msg';
      toast.innerHTML = `<i class="bi ${icon}"></i> <span>${msg}</span>`;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    }

    // ─── QUICK COPY CONTACT ───────────────────────────────────
    function copyContact(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          showToast(`Copié : ${text}`, 'bi-check-circle-fill');
        }).catch(() => {
          fallbackCopy(text);
        });
      } else {
        fallbackCopy(text);
      }
    }
    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(`Copié : ${text}`, 'bi-check-circle-fill');
    }

    // ─── HERO CANVAS PARTICLES ────────────────────────────────
    (function initHeroCanvas() {
      const canvas = document.getElementById('hero-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let width, height;
      let particles = [];

      function resize() {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
      }
      window.addEventListener('resize', resize);
      resize();

      class Particle {
        constructor() {
          this.x = Math.random() * width;
          this.y = Math.random() * height;
          this.vx = (Math.random() - 0.5) * 0.6;
          this.vy = (Math.random() - 0.5) * 0.6;
          this.radius = Math.random() * 2 + 1;
        }
        update() {
          this.x += this.vx;
          this.y += this.vy;
          if (this.x < 0 || this.x > width) this.vx *= -1;
          if (this.y < 0 || this.y > height) this.vy *= -1;
        }
        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0, 229, 255, 0.4)';
          ctx.fill();
        }
      }

      for (let i = 0; i < 45; i++) particles.push(new Particle());

      function animate() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
          particles[i].update();
          particles[i].draw();
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 110) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(124, 58, 237, ${1 - dist / 110 * 0.8})`;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }
        }
        requestAnimationFrame(animate);
      }
      animate();
    })();

    // ─── HEADER SCROLL ───────────────────────────────────────
    const header = document.getElementById('header');
    const backTop = document.getElementById('back-top');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) { header.classList.add('scrolled'); backTop.classList.add('visible'); }
      else { header.classList.remove('scrolled'); backTop.classList.remove('visible'); }
      // Active nav
      document.querySelectorAll('section[id]').forEach(sec => {
        const top = sec.offsetTop - 100;
        const bot = top + sec.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bot) {
          document.querySelectorAll('nav a').forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === '#' + sec.id) a.classList.add('active');
          });
        }
      });
    });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // ─── MOBILE DRAWER ────────────────────────────────────────
    const burger = document.getElementById('burger');
    const mobileNav = document.getElementById('mobile-nav');
    const closeNav = document.getElementById('close-nav');
    const drawerOverlay = document.getElementById('drawer-overlay');

    function openMobileNav() {
      burger.setAttribute('aria-expanded', 'true');
      mobileNav.classList.add('open');
      mobileNav.setAttribute('aria-hidden', 'false');
      drawerOverlay.classList.add('open');
      burger.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeMobileNav() {
      burger.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      drawerOverlay.classList.remove('open');
      burger.classList.remove('active');
      document.body.style.overflow = '';
    }

    burger.addEventListener('click', () => {
      mobileNav.classList.contains('open') ? closeMobileNav() : openMobileNav();
    });
    closeNav.addEventListener('click', closeMobileNav);
    drawerOverlay.addEventListener('click', closeMobileNav);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMobileNav(); });

    // ─── TYPED ROLES ──────────────────────────────────────────
    const roles = ['Développeur Web', 'Flutter Developer', 'Ethical Hacker', 'Ingénieur Réseau', 'Security Engineer', 'Pentester'];
    let ri = 0, ci = 0, deleting = false;
    function typeRole() {
      const el = document.getElementById('typed-role');
      if (!el) return;
      const word = roles[ri];
      if (!deleting) {
        el.textContent = word.slice(0, ++ci);
        if (ci === word.length) { deleting = true; setTimeout(typeRole, 2000); return; }
      } else {
        el.textContent = word.slice(0, --ci);
        if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
      }
      setTimeout(typeRole, deleting ? 60 : 90);
    }
    typeRole();

    // ─── CYBER TERMINAL INTERACTIVE ENGINE ────────────────────
    const termBody = document.getElementById('terminal-body');
    const termInput = document.getElementById('terminal-input');

    const termResponses = {
      whoami: `<strong>User:</strong> Grégoir SABA<br>
<strong>Role:</strong> Développeur Full Stack &amp; Ethical Hacker<br>
<strong>Location:</strong> Lomé, Togo (GMT+0)<br>
<strong>Status:</strong> Available for Freelance &amp; Security Audits`,

      skills: `<strong>=== TECHNICAL STACK ===</strong><br>
• Mobile: Flutter, Dart, Firebase, Android/iOS<br>
• Web: PHP (Laravel), JavaScript (Node.js, React), HTML5/CSS3<br>
• Cyber: Pentesting OWASP, Kali Linux, Nmap, Burp Suite, Metasploit<br>
• Network: Cisco, pfSense, UFW, VPN, Wireshark, Fail2Ban`,

      nmap: `Starting Nmap 7.94 ( https://nmap.org )<br>
Nmap scan report for sec-target.local (192.168.1.100)<br>
PORT     STATE SERVICE       VERSION<br>
22/tcp   open  ssh           OpenSSH 9.2 (protocol 2.0)<br>
80/tcp   open  http          Nginx 1.24.0 (Ubuntu)<br>
443/tcp  open  ssl/https     TLS 1.3 (Hardened)<br>
3306/tcp open  mysql         MySQL 8.0 (Encrypted)<br>
<span style="color:#10b981;">[+] Security Hardening Audit: PASSED (No critical vulnerability found)</span>`,

      projects: `<strong>=== FEATURED PROJECTS ===</strong><br>
1. Business Connect — Portail B2B Chine-Togo (https://business-connect.pro)<br>
2. E-Commerce Local — Intégration Paiement Mobile T-Money / Flooz<br>
3. App Streaming VOD — Clone Netflix personnalisé<br>
4. Ettiam BTP — Site Institutionnel (https://ettiam.net)<br>
5. Innove-Corp — Portail Ingénierie (https://innove-corp.netlify.app)`,

      audit: `<strong>=== SECURITY AUDIT METHODOLOGY ===</strong><br>
[1] Reconnaissance &amp; OSINT<br>
[2] Vulnerability Scanning (OWASP Top 10)<br>
[3] Exploitation &amp; Privilege Escalation<br>
[4] Remediation Report &amp; Security Hardening`,

      contact: `<strong>=== CONTACT DIRECT ===</strong><br>
📧 Email: contact@gregoirservices.tg<br>
📞 Téléphone: +228 90 41 61 17<br>
💬 WhatsApp: https://wa.me/22890416117<br>
📍 Localisation: Avédji, Lomé — Togo`,

      help: `<strong>Available commands:</strong><br>
• <span class="term-cmd-highlight">whoami</span>   - Afficher le profil du développeur<br>
• <span class="term-cmd-highlight">skills</span>   - Liste des compétences dev &amp; sécurité<br>
• <span class="term-cmd-highlight">nmap</span>     - Simuler un scan réseau Nmap<br>
• <span class="term-cmd-highlight">projects</span> - Liste des projets principaux<br>
• <span class="term-cmd-highlight">audit</span>    - Méthodologie d'audit cybersécurité<br>
• <span class="term-cmd-highlight">contact</span>  - Coordonnées de contact rapides<br>
• <span class="term-cmd-highlight">clear</span>    - Effacer le terminal`
    };

    function execTermCmd(cmd) {
      cmd = cmd.trim().toLowerCase();
      if (!termBody) return;

      const cmdLine = document.createElement('div');
      cmdLine.className = 'term-line cmd';
      cmdLine.innerHTML = `<span class="term-prompt">gregoir@sec-lab:~$</span> ${cmd}`;
      termBody.appendChild(cmdLine);

      if (cmd === 'clear') {
        termBody.innerHTML = '';
        return;
      }

      const outLine = document.createElement('div');
      outLine.className = 'term-line output';

      if (termResponses[cmd]) {
        outLine.innerHTML = termResponses[cmd];
      } else {
        outLine.innerHTML = `Command not found: <span style="color:#f43f5e;">${cmd}</span>. Type <span class="term-cmd-highlight">help</span> for assistance.`;
      }
      termBody.appendChild(outLine);
      termBody.scrollTop = termBody.scrollHeight;
    }

    function handleTermSubmit(e) {
      e.preventDefault();
      if (!termInput) return;
      const val = termInput.value.trim();
      if (val) {
        execTermCmd(val);
        termInput.value = '';
      }
    }

    // ─── DEVIS EXPRESS CALCULATOR ─────────────────────────────
    let selectedDevisType = 'web';
    let basePrice = 150000;
    let baseDays = 7;

    document.querySelectorAll('#devis-type-group .devis-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        document.querySelectorAll('#devis-type-group .devis-opt').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        selectedDevisType = opt.dataset.type;
        basePrice = parseInt(opt.dataset.base, 10);
        baseDays = parseInt(opt.dataset.days, 10);
        updateDevisCalculation();
      });
    });

    document.querySelectorAll('.devis-addon, input[name="devis-urgency"]').forEach(input => {
      input.addEventListener('change', () => {
        if (input.type === 'radio') {
          document.querySelectorAll('.devis-radio').forEach(r => r.classList.remove('active'));
          input.closest('.devis-radio').classList.add('active');
        }
        updateDevisCalculation();
      });
    });

    function updateDevisCalculation() {
      let totalPrice = basePrice;
      let totalDays = baseDays;

      document.querySelectorAll('.devis-addon:checked').forEach(addon => {
        totalPrice += parseInt(addon.dataset.price, 10);
        totalDays += parseInt(addon.dataset.addDays, 10);
      });

      const activeUrgency = document.querySelector('input[name="devis-urgency"]:checked');
      const mult = activeUrgency ? parseFloat(activeUrgency.dataset.mult) : 1;
      totalPrice = Math.round(totalPrice * mult);

      if (mult > 1) {
        totalDays = Math.max(3, Math.round(totalDays * 0.75));
      }

      const priceDisplay = document.getElementById('devis-price-display');
      const delayDisplay = document.getElementById('devis-delay-display');

      if (priceDisplay) {
        priceDisplay.textContent = totalPrice.toLocaleString('fr-FR') + ' FCFA';
      }
      if (delayDisplay) {
        delayDisplay.textContent = `${totalDays} à ${totalDays + 3} jours ouvrés`;
      }
    }

    function sendDevisWhatsApp() {
      const typeOpt = document.querySelector('#devis-type-group .devis-opt.active strong');
      const typeName = typeOpt ? typeOpt.textContent : 'Projet';

      const priceDisplay = document.getElementById('devis-price-display');
      const delayDisplay = document.getElementById('devis-delay-display');

      const selectedAddons = [];
      document.querySelectorAll('.devis-addon:checked').forEach(cb => selectedAddons.push(cb.value));

      const urgencyRadio = document.querySelector('input[name="devis-urgency"]:checked');
      const urgencyVal = urgencyRadio ? urgencyRadio.value : 'Standard';

      const lines = [
        '*Demande de Devis Express — Portfolio*',
        '',
        `*Type de projet :* ${typeName}`,
        `*Options choisies :* ${selectedAddons.length > 0 ? selectedAddons.join(', ') : 'Aucune option supplémentaire'}`,
        `*Urgence :* ${urgencyVal}`,
        `*Estimation Tarif :* ${priceDisplay ? priceDisplay.textContent : ''}`,
        `*Délai estimé :* ${delayDisplay ? delayDisplay.textContent : ''}`,
        '',
        'Bonjour Grégoir, je souhaite affiner ce devis pour mon projet !'
      ];

      const waUrl = `https://wa.me/22890416117?text=${encodeURIComponent(lines.join('\n'))}`;
      track('generate_lead', { method: 'whatsapp_devis' });
      window.open(waUrl, '_blank');
    }

    // ─── FAQ ACCORDION ────────────────────────────────────────
    document.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(i => {
          i.classList.remove('active');
          const q = i.querySelector('.faq-question');
          if (q) q.setAttribute('aria-expanded', 'false');
        });
        if (!isActive) {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // ─── PORTFOLIO FILTER ─────────────────────────────────────
    document.querySelectorAll('.portfolio-filters li').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.portfolio-filters li').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const filter = btn.dataset.filter;
        document.querySelectorAll('.portfolio-item').forEach(item => {
          if (filter === '*' || item.dataset.category === filter) {
            item.style.display = '';
            setTimeout(() => item.style.opacity = '1', 10);
          } else {
            item.style.opacity = '0';
            setTimeout(() => item.style.display = 'none', 300);
          }
        });
      });
    });

    // ─── PROJECT MODAL LIGHTBOX ───────────────────────────────
    // Les détails de chaque projet sont lus dans les attributs data-* générés par Astro (src/data/site.ts)
    function openProjectModal(item) {
      const modal = document.getElementById('project-modal');
      if (!modal) return;
      const d = item.dataset;
      document.getElementById('modal-title').textContent = d.title;
      const img = document.getElementById('modal-img');
      img.src = d.img;
      img.alt = d.alt || '';
      document.getElementById('modal-cat').textContent = d.cat;
      document.getElementById('modal-need').textContent = d.need;
      document.getElementById('modal-solution').textContent = d.solution;
      document.getElementById('modal-result').textContent = d.result;

      const link = document.getElementById('modal-link');
      if (d.link) { link.href = d.link; link.hidden = false; }
      else { link.removeAttribute('href'); link.hidden = true; }

      const tagsContainer = document.getElementById('modal-tags');
      tagsContainer.innerHTML = '';
      (d.tags || '').split('|').filter(Boolean).forEach(t => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = t;
        tagsContainer.appendChild(span);
      });

      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      const closeBtn = modal.querySelector('.modal-close');
      if (closeBtn) closeBtn.focus();
      track('portfolio_open', { project: d.slug });
    }

    document.querySelectorAll('.portfolio-item').forEach(item => {
      item.addEventListener('click', (e) => {
        if (e.target.closest('a[target="_blank"]')) return;
        openProjectModal(item);
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeProjectModal();
    });

    function closeProjectModal() {
      const modal = document.getElementById('project-modal');
      if (!modal) return;
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    // ─── INTERSECTION OBSERVER ────────────────────────────────
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          e.target.querySelectorAll('[data-count]').forEach(el => {
            const target = +el.dataset.count;
            let current = 0;
            const step = target / 40;
            const interval = setInterval(() => {
              current = Math.min(current + step, target);
              el.textContent = Math.floor(current) + '+';
              if (current >= target) clearInterval(interval);
            }, 40);
          });
          e.target.querySelectorAll('.skill-fill').forEach(bar => {
            bar.style.width = bar.dataset.width + '%';
          });
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    const skillObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.skill-fill').forEach(bar => {
            setTimeout(() => bar.style.width = bar.dataset.width + '%', 200);
          });
        }
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('.skills-layout > div').forEach(el => skillObserver.observe(el));

    // ─── SERVICE PILLS ────────────────────────────────────────
    function selectPill(pill) {
      document.querySelectorAll('.service-pill').forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-checked', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-checked', 'true');
      const sel = document.getElementById('selected-service');
      if (sel) sel.value = pill.dataset.value;
    }
    document.querySelectorAll('.service-pill').forEach(pill => {
      pill.addEventListener('click', () => selectPill(pill));
    });

    // ─── CONTACT FORM → WHATSAPP ──────────────────────────────
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name    = document.getElementById('name').value.trim();
        const email   = document.getElementById('email').value.trim();
        const phone   = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        const service = document.getElementById('selected-service').value;

        const serviceLabels = {
          web: 'Développement Web', mobile: 'App Mobile',
          audit: 'Audit / Pentest', reseau: 'Config Réseau',
          formation: 'Formation', autre: 'Autre'
        };

        if (!name || !email || !message) {
          const errorEl = document.getElementById('form-error');
          if (errorEl) {
            errorEl.style.display = 'flex';
            setTimeout(() => errorEl.style.display = 'none', 4000);
          }
          return;
        }

        const text = [
          '*Nouveau message depuis le portfolio*',
          '',
          `*Nom :* ${name}`,
          `*Email :* ${email}`,
          phone ? `*Téléphone :* ${phone}` : null,
          `*Service :* ${serviceLabels[service] || service}`,
          '',
          `*Message :*`,
          message
        ].filter(l => l !== null).join('\n');

        const waUrl = `https://wa.me/22890416117?text=${encodeURIComponent(text)}`;
        track('generate_lead', { method: 'whatsapp_form', service });

        const successEl = document.getElementById('form-success');
        if (successEl) successEl.style.display = 'flex';
        this.reset();
        selectPill(document.querySelector('.service-pill'));
        setTimeout(() => {
          window.open(waUrl, '_blank');
          if (successEl) setTimeout(() => successEl.style.display = 'none', 5000);
        }, 500);
      });
    }

    // ─── 3D TILT EFFECT FOR CARDS ─────────────────────────────
    if (!reduceMotion && finePointer) document.querySelectorAll('.service-card, .process-card, .certif-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const rx = (-y / rect.height) * 10;
        const ry = (x / rect.width) * 10;
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // ─── CHARACTER COUNTER FOR CONTACT MESSAGE ───────────────
    const msgTextarea = document.getElementById('message');
    const charCounter = document.getElementById('char-counter');
    if (msgTextarea && charCounter) {
      msgTextarea.addEventListener('input', () => {
        const len = msgTextarea.value.length;
        const max = msgTextarea.getAttribute('maxlength') || 600;
        charCounter.textContent = `${len} / ${max} caractères`;
        charCounter.classList.toggle('limit-near', len > max * 0.85 && len < max);
        charCounter.classList.toggle('limit-reached', len >= max);
      });
    }

    // ─── SERVICE CARD CLICK TO CONTACT FORM PREFILL ──────────
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('click', () => {
        const pill = document.querySelector(`.service-pill[data-value="${card.dataset.service}"]`);
        if (pill) selectPill(pill);
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // ─── SCROLL INDICATOR CLICK ──────────────────────────────
    const scrollInd = document.querySelector('.scroll-indicator');
    if (scrollInd) {
      scrollInd.addEventListener('click', () => {
        const aboutSec = document.getElementById('about');
        if (aboutSec) aboutSec.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // ─── INTERSECTION OBSERVER FOR FADE-IN ELEMENTS (APPLE HIG) ──
    if ('IntersectionObserver' in window) {
      const observerOptions = { threshold: 0.05, rootMargin: '0px 0px -40px 0px' };
      const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);
      document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));
    } else {
      document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    }
    // Safety fallback to guarantee visibility for all screen tools & print
    setTimeout(() => {
      document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    }, 1200);


    // ─── FORMULAIRE → EMAIL (alternative à WhatsApp) ─────────
    const emailBtn = document.getElementById('submit-email');
    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        const pill = document.querySelector('.service-pill.active');
        const service = pill ? pill.textContent.trim() : '';
        const body = [
          `Nom : ${name}`,
          `Email : ${email}`,
          phone ? `Téléphone : ${phone}` : '',
          `Service : ${service}`,
          '',
          message
        ].filter(Boolean).join('\n');
        track('generate_lead', { method: 'email_form' });
        window.location.href = `mailto:contact@gregoirservices.tg?subject=${encodeURIComponent('Demande de devis : ' + service)}&body=${encodeURIComponent(body)}`;
      });
    }
