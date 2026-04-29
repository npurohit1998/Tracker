# RPSC 2026 — Syllabus Tracker PWA

## 📲 GitHub Pages पर Deploy कैसे करें?

### Step 1: GitHub Account बनाएं
- https://github.com पर जाएं और account बनाएं

### Step 2: New Repository बनाएं
- Right top corner → **"+"** → **"New repository"**
- Repository name: `rpsc2026-tracker`
- ✅ Public रखें
- **Create repository** क्लिक करें

### Step 3: Files Upload करें
- **"uploading an existing file"** लिंक पर क्लिक करें
- इन सभी files को drag & drop करें:
  ```
  index.html
  manifest.json
  sw.js
  css/style.css
  js/data.js
  js/app.js
  icons/icon-192.png
  icons/icon-512.png
  ```
- **"Commit changes"** क्लिक करें

### Step 4: GitHub Pages Enable करें
- Repository में **Settings** tab पर जाएं
- Left sidebar में **"Pages"** पर क्लिक करें
- **Source**: "Deploy from a branch"
- **Branch**: `main` → `/root`
- **Save** क्लिक करें

### Step 5: App URL मिलेगा
```
https://YOUR-USERNAME.github.io/rpsc2026-tracker/
```
⏱ 2-3 minutes में live हो जाएगा!

### Step 6: Phone में Install करें

**Android (Chrome):**
1. Chrome में URL open करें
2. ⋮ Menu → "Add to Home screen"
3. Install पर tap करें

**iPhone (Safari):**
1. Safari में URL open करें
2. Share button (□↑) → "Add to Home Screen"
3. Add पर tap करें

---

## 📁 File Structure
```
rpsc2026-tracker/
├── index.html          ← Main app
├── manifest.json       ← PWA config
├── sw.js               ← Service Worker (offline support)
├── css/
│   └── style.css       ← Styling
├── js/
│   ├── data.js         ← Full syllabus data
│   └── app.js          ← App logic
└── icons/
    ├── icon-192.png    ← App icon
    └── icon-512.png    ← App icon (large)
```

## ✨ Features
- ✅ **Offline काम करता है** (Service Worker)
- ✅ **LocalStorage में data save** होता है
- ✅ **आज का topic suggest** करता है (priority-based)
- ✅ **Topic खुद चुन सकते हैं** (modal picker)
- ✅ **Paper-1 & Paper-2 tracker** with checkboxes
- ✅ **To-Do list** with priority
- ✅ **Mock Score Tracker** (P1 40% check)
- ✅ **Progress bars** real-time update
- ✅ **Exam countdown** (31 May 2026)

## 🔧 Data Update करना
`js/data.js` file में topics को edit करें।
किसी topic को पहले से done mark करने के लिए: `done: true` करें।
