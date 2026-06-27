// SaaS Product Landing Page Interactions
document.addEventListener('DOMContentLoaded', () => {
  // Register micro-animations and interactions
  initCounters();
  initRevealAnimations();
  initDemoScanner();
  initFAQ();
  initKanbanWorkflow();
  initFloorLayout();
  initRippleEffect();
  initNavbarScroll();
  initLiveNotifications();
  initActivityFeed();
  initHeroGlow();
  initNavActiveHighlight();
});

// Hero Mouse-Follow Glow
function initHeroGlow() {
  const hero = document.querySelector('.hero');
  const glow = document.getElementById('hero-glow');
  if (!hero || !glow) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left - 200;
    const y = e.clientY - rect.top - 200;
    glow.style.transform = `translate(${x}px, ${y}px)`;
  });
}

// Scroll-based nav link active highlighting
function initNavActiveHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 200;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.style.color = '';
      link.style.fontWeight = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = 'var(--primary)';
        link.style.fontWeight = '700';
      }
    });
  });
}


// Ripple Click Effect on buttons
function initRippleEffect() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      let x = e.clientX - e.target.getBoundingClientRect().left;
      let y = e.clientY - e.target.getBoundingClientRect().top;
      
      let ripple = document.createElement('span');
      ripple.classList.add('ripple-element');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// Navbar Scroll Effect
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = 'var(--shadow-md)';
      navbar.style.padding = '0.5rem 0';
    } else {
      navbar.style.boxShadow = 'none';
      navbar.style.padding = '0';
    }
  });

  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('active');
    });
  }
}

// Counters Up Animation
function initCounters() {
  const statsSection = document.querySelector('.stats');
  if (!statsSection) return;

  const countUp = (element) => {
    const target = +element.getAttribute('data-target');
    const duration = 2000; // ms
    const increment = target / (duration / 16); // 60 FPS
    
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        clearInterval(timer);
        element.textContent = target + (element.getAttribute('data-suffix') || '');
      } else {
        element.textContent = Math.floor(current) + (element.getAttribute('data-suffix') || '');
      }
    }, 16);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-number').forEach(num => {
          countUp(num);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(statsSection);
}

// Scroll Reveal
function initRevealAnimations() {
  const revealElements = document.querySelectorAll('.reveal-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => observer.observe(el));
}

// Interactive QR Demo Flow
function initDemoScanner() {
  const startBtn = document.querySelector('.demo-btn-start');
  if (!startBtn) return;
  
  const steps = document.querySelectorAll('.demo-screen-step');
  const dots = document.querySelectorAll('.demo-dot');
  let currentStep = 0;
  let timer = null;

  function showStep(index) {
    steps.forEach(step => step.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    steps[index].classList.add('active');
    dots[index].classList.add('active');
  }

  function advanceStep() {
    currentStep = (currentStep + 1) % steps.length;
    showStep(currentStep);
    
    if (currentStep === 0) {
      clearInterval(timer);
      startBtn.textContent = 'Restart Demo';
      startBtn.style.display = 'block';
    }
  }

  startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    currentStep = 1;
    showStep(currentStep);
    
    timer = setInterval(advanceStep, 3500); // cycle through steps
  });
}

// FAQ Accordion
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const active = document.querySelector('.faq-item.active');
      if (active && active !== item) {
        active.classList.remove('active');
      }
      item.classList.toggle('active');
    });
  });
}

// Kanban Board Auto-moving demo
function initKanbanWorkflow() {
  const board = document.querySelector('.kanban-board');
  if (!board) return;
  
  const cols = {
    new: document.querySelector('#kanban-new'),
    preparing: document.querySelector('#kanban-preparing'),
    ready: document.querySelector('#kanban-ready'),
    served: document.querySelector('#kanban-served')
  };

  const createCard = (id, table, items) => {
    const card = document.createElement('div');
    card.className = 'kanban-card';
    card.id = `kcard-${id}`;
    card.innerHTML = `
      <div class="kanban-card-header">
        <span>Table ${table}</span>
        <span style="color: var(--secondary); font-weight:700;">#${id}</span>
      </div>
      <div class="kanban-card-body">${items}</div>
      <div class="kanban-card-footer">
        <span>Status: Pending</span>
        <span>Just now</span>
      </div>
    `;
    return card;
  };

  // Pre-populate card
  const demoCard = createCard('104', '04', '1x Classic Cheeseburger, 1x Truffle Fries');
  cols.new.appendChild(demoCard);

  // Auto transition demo
  let state = 0;
  setInterval(() => {
    const card = document.querySelector('#kcard-104');
    if (!card) return;
    
    const footerStatus = card.querySelector('.kanban-card-footer span:first-child');
    
    if (state === 0) {
      cols.preparing.appendChild(card);
      footerStatus.textContent = 'Status: Preparing';
      state = 1;
    } else if (state === 1) {
      cols.ready.appendChild(card);
      footerStatus.textContent = 'Status: Ready';
      state = 2;
    } else if (state === 2) {
      cols.served.appendChild(card);
      footerStatus.textContent = 'Status: Served';
      state = 3;
    } else {
      cols.new.appendChild(card);
      footerStatus.textContent = 'Status: Pending';
      state = 0;
    }
  }, 5000);
}

// Floor layout interactions
function initFloorLayout() {
  const tables = document.querySelectorAll('.table-element');
  const modal = document.querySelector('#table-modal');
  if (!modal) return;
  
  const modalClose = modal.querySelector('.modal-close');
  const tNum = modal.querySelector('#modal-tnum');
  const tStatus = modal.querySelector('#modal-tstatus');
  const tItems = modal.querySelector('#modal-titems');
  const tQr = modal.querySelector('#modal-tqr');

  tables.forEach(table => {
    table.addEventListener('click', () => {
      const num = table.getAttribute('data-table');
      const status = table.getAttribute('data-status');
      
      tNum.textContent = `Table ${num}`;
      tStatus.textContent = status.toUpperCase();
      tStatus.className = `table-status`;
      
      if (status === 'available') {
        tStatus.style.backgroundColor = '#ecfdf5';
        tStatus.style.color = '#047857';
        tItems.innerHTML = `<p style="font-size:0.9rem; color:var(--text-muted);">Table is empty. Ready for guests.</p>`;
      } else if (status === 'occupied') {
        tStatus.style.backgroundColor = 'var(--secondary-light)';
        tStatus.style.color = 'var(--secondary)';
        tItems.innerHTML = `<p style="font-size:0.9rem; color:var(--text-muted);">Guests are scanning menu / browsing.</p>`;
      } else {
        tStatus.style.backgroundColor = '#fef2f2';
        tStatus.style.color = '#b91c1c';
        tItems.innerHTML = `
          <ul style="list-style:none; padding:0; margin:0; font-size:0.9rem;">
            <li style="display:flex; justify-content:space-between; margin-bottom:0.25rem;">
              <span>1x Grilled Salmon Bowl</span><span>$18.50</span>
            </li>
            <li style="display:flex; justify-content:space-between;">
              <span>1x Fresh Lemon Iced Tea</span><span>$4.50</span>
            </li>
          </ul>
        `;
      }
      
      // Update QR Code href or view link
      tQr.href = `customer.html?table=${num}`;
      
      modal.classList.add('active');
    });
  });

  modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });
}

// Live Storage Notifications & Toast Alerts
function initLiveNotifications() {
  if (!document.getElementById('system-toast')) {
    const container = document.createElement('div');
    container.innerHTML = `
      <div class="live-toast" id="system-toast">
        <i data-lucide="bell" style="width:20px; height:20px; flex-shrink:0;"></i>
        <div id="toast-message" style="font-size:0.875rem; font-weight:600; line-height:1.3;">System event logged!</div>
        <button class="live-toast-close" onclick="document.getElementById('system-toast').classList.remove('active')">&times;</button>
      </div>
    `;
    document.body.appendChild(container.firstElementChild);
    lucide.createIcons();
  }

  window.addEventListener('storage', (e) => {
    if (e.key === 'restaurant_orders') {
      const orders = JSON.parse(e.newValue || '[]');
      const oldOrders = JSON.parse(e.oldValue || '[]');
      
      if (orders.length > oldOrders.length) {
        const newOrder = orders[orders.length - 1];
        triggerToast(`🔔 New Order! Table ${newOrder.table} placed Order #${newOrder.id}`);
        appendFeedItem(`Table ${newOrder.table} placed Order #${newOrder.id} for: ${newOrder.items}`);
      } else {
        orders.forEach(order => {
          const old = oldOrders.find(o => o.id === order.id);
          if (old && old.status !== order.status) {
            triggerToast(`⚙️ Order #${order.id} status updated to: ${order.status.toUpperCase()}`);
            appendFeedItem(`Order #${order.id} (Table ${order.table}) status updated to: ${order.status}`);
          }
        });
      }
    }
  });
}

function triggerToast(message) {
  const toast = document.getElementById('system-toast');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;
  
  toastMsg.textContent = message;
  toast.classList.add('active');
  
  setTimeout(() => {
    toast.classList.remove('active');
  }, 4500);
}

// Activity Ticker feed
function initActivityFeed() {
  const footer = document.querySelector('.footer');
  if (!footer) return;
  
  const section = document.createElement('section');
  section.className = 'section';
  section.style.background = 'var(--bg-pure)';
  section.style.padding = '4.5rem 0';
  section.style.borderTop = '1px solid var(--border-light)';
  section.innerHTML = `
    <div class="container" style="display:flex; flex-direction:column; align-items:center; position:relative; z-index:10;">
      <div class="glow-blob glow-blob-primary" style="top:-50px; left:10%;"></div>
      <span class="badge orange">Live Activity Stream</span>
      <h2 style="font-size:2.25rem; font-weight:800; margin-bottom:1rem; text-align:center; color:var(--primary);">Realtime SaaS Platform Activity</h2>
      <p style="text-align:center; max-width:600px; margin-bottom:2.5rem; color:var(--text-muted);">See simulated customer and chef actions stream below. Open the customer menu and kitchen dashboards side-by-side to watch live actions sync automatically!</p>
      
      <div class="activity-feed-container" id="landing-activity-feed" style="width:100%; max-width:650px;">
        <div class="feed-item"><span class="feed-dot"></span><span>Table 02 scanned the table QR code and opened the digital guest menu.</span></div>
        <div class="feed-item"><span class="feed-dot" style="background:var(--primary);"></span><span>Chef started preparing Truffle Burger for Table 01 (Order #101).</span></div>
        <div class="feed-item"><span class="feed-dot" style="background:#10b981;"></span><span>Table 08 check cleared. Table status returned to Available.</span></div>
      </div>
    </div>
  `;
  
  footer.parentNode.insertBefore(section, footer);
}

function appendFeedItem(text) {
  const feed = document.getElementById('landing-activity-feed');
  if (!feed) return;
  
  const item = document.createElement('div');
  item.className = 'feed-item';
  item.innerHTML = `<span class="feed-dot" style="background:var(--secondary);"></span><span>${text}</span>`;
  
  feed.prepend(item);
  
  if (feed.children.length > 5) {
    feed.lastElementChild.remove();
  }
}

