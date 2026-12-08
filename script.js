  // mobile nav toggle
  const burger = document.querySelector('.navburger');
  const mobileMenu = document.querySelector('.mobilemenu');
  if(burger && mobileMenu){ burger.addEventListener('click', ()=> mobileMenu.classList.toggle('open')); }

  // explicit smooth-scroll on every nav / jump button — don't rely only on native anchor jump
  document.querySelectorAll('.navlink[data-target]').forEach(link=>{
    link.addEventListener('click', (e)=>{
      const targetEl = document.getElementById(link.dataset.target);
      if(targetEl){
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', '#' + link.dataset.target);
      }
      if(mobileMenu) mobileMenu.classList.remove('open');
    });
  });

  // active top-nav highlighting based on section in view
  const sections = ['top','about','education','skills','trainings','certifications','contact'].map(id=>document.getElementById(id));
  const navItems = document.querySelectorAll('.navlinks .navlink, .mobilemenu .navlink');
  const spy = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const id = entry.target.id;
        // map trainings back to skills for the top-nav highlight, since it's not a separate nav item
        const mapped = (id === 'trainings') ? 'skills' : id;
        navItems.forEach(a=>{
          a.classList.toggle('active', a.dataset.target === mapped);
        });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
  sections.forEach(s=> s && spy.observe(s));

  // reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // gpa gauges
  document.querySelectorAll('.gpa-gauge').forEach(g=>{
    const pct = parseInt(g.dataset.gpa,10)/100;
    const svg = g.querySelector('svg');
    const r = 26, c = 2*Math.PI*r;
    svg.innerHTML = `
      <circle cx="32" cy="32" r="${r}" fill="none" stroke="rgba(127,184,232,.18)" stroke-width="4"/>
      <circle cx="32" cy="32" r="${r}" fill="none" stroke="#f2a65a" stroke-width="4"
        stroke-dasharray="${c}" stroke-dashoffset="${c*(1-pct)}"
        stroke-linecap="round" transform="rotate(-90 32 32)"/>
    `;
  });

  // contact / message form via Formspree
  // SETUP (one-time, ~2 minutes):
  // 1. Go to https://formspree.io and sign up free with 903019avl4455@gmail.com
  // 2. Create a new form, it gives you an endpoint like https://formspree.io/f/xxxxxxx
  // 3. Replace YOUR_FORMSPREE_ID below with that ID
  const FORMSPREE_ID = "YOUR_FORMSPREE_ID"; // <-- replace this

  const msgForm = document.getElementById('messageForm');
  if(msgForm){
    msgForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const statusEl = document.getElementById('formStatus');
      const btn = document.getElementById('submitBtn');
      const endpoint = `https://formspree.io/f/${FORMSPREE_ID}`;

      if(FORMSPREE_ID === "YOUR_FORMSPREE_ID"){
        statusEl.textContent = "⚠ Form isn't connected yet — see setup instructions in the script to activate this in ~2 minutes.";
        statusEl.className = "form-status err";
        return;
      }

      btn.disabled = true;
      btn.textContent = "Sending...";
      try{
        const data = new FormData(msgForm);
        const res = await fetch(endpoint, { method: "POST", body: data, headers: { "Accept": "application/json" } });
        if(res.ok){
          statusEl.textContent = "✓ Message sent — thanks for reaching out, I'll reply by email soon.";
          statusEl.className = "form-status ok";
          msgForm.reset();
        } else {
          statusEl.textContent = "✗ Something went wrong. Please try again or email me directly.";
          statusEl.className = "form-status err";
        }
      } catch(err){
        statusEl.textContent = "✗ Network error. Please try again or email me directly.";
        statusEl.className = "form-status err";
      } finally {
        btn.disabled = false;
        btn.textContent = "Send Message";
      }
    });
  }
