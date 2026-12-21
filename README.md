# 👩‍💻 Ambugam Venkatalakshmi — Personal Portfolio

A responsive, single-page personal portfolio built with **plain HTML, CSS and JavaScript** — no frameworks, no build step, no dependencies. It presents my education, skills, training, certifications and contact details in a blueprint-inspired dark design.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/design-responsive-7fb8e8)
![No dependencies](https://img.shields.io/badge/dependencies-none-brightgreen)

🔗 **Live site:** [venkatalakshmi21.github.io/Portfolio](https://venkatalakshmi21.github.io/Portfolio/)

<img width="1756" height="709" alt="Screenshot 2026-12-20 075841" src="https://github.com/user-attachments/assets/63a25f5a-dc5d-4eac-a1ff-20d7354f5292" />


---

## 📑 Table of Contents

- [About This Project](#-about-this-project)
- [Features](#-features)
- [Sections](#-sections)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Customisation](#-customisation)
- [Activating the Contact Form](#-activating-the-contact-form)
- [Deployment](#-deployment)
- [Contact](#-contact)

---

## 🎯 About This Project

I'm a pre-final-year B.Tech Computer Science & Engineering student at Andhra University College of Engineering, interested in **software development, AI tooling and cybersecurity**. This portfolio is a single place where recruiters and collaborators can see my background, skills and learning journey, and get in touch with me.

The visual theme resembles an engineering drawing sheet: a blueprint-style grid, monospaced headings, numbered sections (`§ 01`, `§ 02` …), corner crop marks and a "title block" in the hero section.

---

## ✨ Features

- **Fully responsive** layout with a mobile hamburger menu.
- **Smooth scrolling** navigation with explicit scroll handling on every nav and jump button.
- **Scroll-spy** – the top navigation highlights the section currently in view (using `IntersectionObserver`).
- **Reveal-on-scroll animations** for each section.
- **Animated GPA gauges** drawn dynamically as SVG rings from a single `data-gpa` attribute.
- **Skill chips**, language proficiency bars and certification cards.
- **Clickable credential links** for verified Coursera certificates.
- **Contact form** powered by [Formspree](https://formspree.io), with loading, success and error states.
- **Direct contact links** for email, LinkedIn and GitHub.
- **Lightweight** – three files, no build tools, loads instantly.

---

## 🗂️ Sections

| # | Section | Contents |
|:-:|---------|----------|
| – | **Home** | Name, role summary, quick-jump buttons and a title block (discipline, location, status) |
| 01 | **About** | Short introduction and a quick-facts panel (degree, college, batch, focus areas) |
| 02 | **Education** | B.Tech (CSE), Intermediate and SSC with animated GPA gauges, plus language proficiency |
| 03 | **Skills** | Technical skills (C, Python, Java, SQL, DSA, Git & GitHub, HTML/CSS, JavaScript, Linux) and professional skills |
| 04 | **Training & Courses** | Google AI Essentials, Google Prompting Essentials, IBM Introduction to AI, Cisco Introduction to Cybersecurity, Microsoft / Skill India "Unlocking AI for Everyone" |
| 05 | **Certifications** | Forage job simulations from Deloitte (Cyber, Data Analytics, Technology), Mastercard (Cybersecurity) and Tata Group (Data Visualisation) |
| 06 | **Let's Talk** | Contact links and a message form |

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| Structure | HTML5 (semantic sections) |
| Styling | CSS3 – custom properties, Grid, Flexbox, media queries |
| Behaviour | Vanilla JavaScript (ES6), `IntersectionObserver`, Fetch API |
| Fonts | [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) and [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts |
| Contact form | [Formspree](https://formspree.io) |
| Hosting | GitHub Pages |

---

## 📁 Project Structure

```text
Portfolio/
├── index.html      # Page markup and all content
├── style.css       # Theme, layout and responsive styles
├── script.js       # Navigation, scroll-spy, animations, GPA gauges, contact form
├── docs/
│   └── preview.png # Screenshot used in this README
└── README.md
```

---

## 🚀 Getting Started

No installation is required.

```bash
# Clone the repository
git clone https://github.com/venkatalakshmi21/Portfolio.git
cd Portfolio
```

Then either:

- **Open `index.html` directly** in your browser, or
- Serve it locally (recommended, so the contact form behaves like production):

```bash
# Python
python -m http.server 8000
# then visit http://localhost:8000
```

---

## 🎨 Customisation

**Colours** – the whole theme is controlled by CSS variables at the top of `style.css`:

```css
:root {
  --bg: #0d1a2b;      /* page background */
  --blue: #7fb8e8;    /* primary accent */
  --amber: #f2a65a;   /* highlight accent */
  --text: #e9f0f8;    /* main text */
  --ok: #7fd8a0;      /* success / status */
}
```

**Content** – all text lives in `index.html`:

| To change… | Edit… |
|------------|-------|
| Name, role summary, status | the `.hero` section |
| GPA values | the `data-gpa` attribute (percentage, e.g. `75` for 7.5/10) **and** the number shown inside `.gpa-num` |
| Skills | the `<span class="chip">` items in `#skills` |
| Courses and certificates | the `.train-card` and `.cert-card` blocks |
| Contact details | the `.clink` links in `#contact` |

---

## 📬 Activating the Contact Form

The message form sends submissions to your inbox through Formspree. It will show a "not connected" warning until you add your own form ID.

1. Sign up for a free account at [formspree.io](https://formspree.io).
2. Create a new form and copy its endpoint ID (the `xxxxxxx` in `https://formspree.io/f/xxxxxxx`).
3. In `script.js`, replace the placeholder:

   ```js
   const FORMSPREE_ID = "YOUR_FORMSPREE_ID"; // <-- replace with your ID
   ```

4. Save, commit and push. Submissions will now arrive by email.

---

## 🌐 Deployment

The site is static, so it can be hosted for free on GitHub Pages:

1. Go to **Settings → Pages** in the repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then click **Save**.
4. After a minute or two the site will be live at `https://venkatalakshmi21.github.io/Portfolio/`.

It also works on Netlify, Vercel and Cloudflare Pages by simply pointing them at this repository.

---

## 📞 Contact

| | |
|---|---|
| 📧 **Email** | [903019avl4455@gmail.com](mailto:903019avl4455@gmail.com) |
| 💼 **LinkedIn** | [Ambugam Venkatalakshmi](https://www.linkedin.com/in/ambugam-venkatalakshmi-18a578340/) |
| 🐙 **GitHub** | [@venkatalakshmi21](https://github.com/venkatalakshmi21) |
| 📍 **Location** | Visakhapatnam, India |

I'm currently **open to internships** in software development, AI and cybersecurity.

---

© 2026 Ambugam Venkatalakshmi. If you like this project, feel free to ⭐ the repository.
