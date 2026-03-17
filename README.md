# 🧠 Emotional Intelligence for Life
### A Self-Directed Online Course | Skills Lab for Learning

A complete, open-access eLearning course on Emotional Intelligence for university students (ages 17–25), built with HTML, CSS, and JavaScript following the **ADDIE instructional design methodology**.

---

## 📋 Course Overview

| | |
|---|---|
| **Platform** | Any web browser (GitHub Pages, Netlify, local) |
| **Language** | English |
| **Format** | 100% Asynchronous, Self-Directed |
| **Duration** | ~15–17 hours total |
| **Modules** | 7 (Welcome + 6 Modules) |
| **Assessment** | 4-question quiz per module with instant feedback |
| **Certificate** | Printable certificate per module |

---

## 🗂 Course Structure

```
Welcome Unit    → What is EI? Baseline Self-Assessment         (45–60 min)
Module 1        → Know Yourself        · Self-Awareness        (2.5–3 hrs)
Module 2        → Manage Your Emotions · Self-Regulation       (2.5–3 hrs)
Module 3        → Find Your Drive      · Motivation            (2–2.5 hrs)
Module 4        → Feel With Others     · Empathy               (2.5–3 hrs)
Module 5        → Connect Better       · Social Skills         (2.5–3 hrs)
Module 6        → Live It Every Day    · Integration           (2–2.5 hrs)
```

---

## 🎯 Theoretical Frameworks

- **Goleman's 5-Component EI Model** (Self-Awareness, Self-Regulation, Motivation, Empathy, Social Skills)
- **Mayer-Salovey-Caruso 4-Branch Model**
- **Positive Psychology** (Fredrickson's Broaden-and-Build, Seligman's PERMA)
- **Bloom's Taxonomy** (learning objectives aligned to Apply/Analyze/Evaluate)
- **Habit Science** (James Clear's Atomic Habits framework)

---

## 🚀 Quick Start

### Option 1 — GitHub Pages (Recommended)
1. Fork or clone this repository
2. Go to **Settings → Pages**
3. Set source to `main` branch, root `/`
4. Your course will be live at: `https://yourusername.github.io/ei-course`

### Option 2 — Local
1. Download or clone the repo
2. Open `index.html` in any modern browser
3. No server or installation required

### Option 3 — Netlify Drop
1. Go to [netlify.com/drop](https://netlify.com/drop)
2. Drag the entire `ei-course` folder
3. Live URL generated instantly

---

## 📁 File Structure

```
ei-course/
├── index.html              ← Course home / catalog
├── css/
│   └── styles.css          ← All styles (variables, components, responsive)
├── js/
│   └── main.js             ← Quiz engine, tabs, accordion, certificates
└── modules/
    ├── welcome.html         ← Welcome Unit
    ├── module1.html         ← Know Yourself
    ├── module2.html         ← Manage Your Emotions
    ├── module3.html         ← Find Your Drive
    ├── module4.html         ← Feel With Others
    ├── module5.html         ← Connect Better
    └── module6.html         ← Live It Every Day
```

---

## ✨ Features

Each module includes:
- 📖 **Content tab** — Key concepts with evidence-based explanations
- ✏️ **Activities tab** — 3 interactive learning activities with accordion
- 📚 **Resources tab** — Curated books, TED Talks, and free tools
- 📝 **Quiz tab** — 4-question knowledge check with instant feedback
- 🏆 **Certificate tab** — Personalized, printable completion certificate
- 💭 **Reflection prompt** — Private journaling with local browser save
- 📊 **Progress tracker** — Visual progress bar per module
- 🗺 **Module navigator** — Quick access to all modules from sidebar

---

## 🛠 Customization

### Change the organization name
Search and replace `Skills Lab for Learning` in all HTML files.

### Add your own quiz questions
In each module's `<script>` tag, find the `quizData_*` array and edit the objects:
```javascript
{
  q: "Your question here?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  correct: 1,  // 0=A, 1=B, 2=C, 3=D
  fc: "Feedback when correct",
  fw: "Feedback when wrong"
}
```

### Change module colors
In `css/styles.css`, find the `:root` variables:
```css
--m1: #0891b2;  /* Module 1 color */
--m1-l: #e0f2fe; /* Module 1 light background */
```

### Add video embeds
In any module's activity section, add inside `.activity-body`:
```html
<iframe width="100%" height="315" 
  src="https://www.youtube.com/embed/YOUR_VIDEO_ID" 
  frameborder="0" allowfullscreen 
  style="border-radius:10px;margin-top:12px">
</iframe>
```

---

## 📄 License

Open Educational Resource — free to use, adapt, and redistribute with attribution.

**Skills Lab for Learning** · Built with ADDIE · HTML · CSS · JavaScript
