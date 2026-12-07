# Panendra Ommina - Portfolio

My game developer portfolio. Plain HTML, CSS and JavaScript, no framework.

## Files

| File | What it controls |
|---|---|
| `index.html` | **Content**: text, games, links, images, skills |
| `style.css` | **Looks**: colours, fonts, sizes, layout, animations |
| `script.js` | **Behaviour**: theme toggle, pop-ups, scroll reveal, back to top |

Rule of thumb: changing **words or games** means `index.html`. Changing **how it looks** means the control panel at the top of `style.css`. You should rarely need to touch `script.js`.

## Run it locally

Open the folder in VS Code, then in the terminal:

```
python -m http.server 8000
```

Go to `http://localhost:8000`. Press F5 after each save. Stop the server with Ctrl + C.

(Double-clicking `index.html` also works, but YouTube videos only play from an `http://` address.)

---

## Common changes

### Change colours, roundness or spacing
Edit the **control panel** at the top of `style.css` (`:root { ... }`). One value changes the whole site.

| Variable | Changes |
|---|---|
| `--accent` | Big headings (h1, h2) |
| `--accent-text` | Links on the page background (kept light enough to read on dark) |
| `--accent-strong` | Buttons, skill pills, text on cards (kept dark enough for white text) |
| `--bg` / `--text` | Page background / page text |
| `--card-bg` / `--card-text` | Game cards and pop-ups |
| `--radius` | Roundness of cards, images, pop-ups |
| `--space` | Padding around sections |
| `--max-width` | How wide content gets on big screens |
| `--card-min` | Smallest card width before cards stack into one column |

The light theme has its own colours in `html.light { ... }` just below.

Keep text readable: after changing a colour, check it at webaim.org/resources/contrastchecker (aim for 4.5:1 or more for normal text).

### Change the fonts
1. Pick fonts on fonts.google.com, then **Get font → Get embed code**.
2. In `index.html`, replace the `<link href="https://fonts.googleapis.com/css2?...">` line.
3. In `style.css`, update `--font-heading` and `--font-body` with the new font names.

### Edit your name, photo or intro
In `index.html`, inside `<header>`. Replace `panendraommina.jpg` with a new photo (same name, or update `src`).

### Add a game
1. In `index.html`, copy one whole `<article class="reveal"> ... </article>` block.
2. Paste it next to the others inside `<div class="card-grid">`.
3. Change the title, image, description and Play link.
4. **Give the pop-up a new id in two places, and keep them identical:**
   - the button: `data-open="newgame-breakdown"`
   - the dialog: `<dialog id="newgame-breakdown" ...>`
5. No JavaScript changes needed.

### Use a video instead of an image (or the reverse)
- Image: `<img src="game.png" alt="Describe the image" loading="lazy" decoding="async">`
- Video: copy the `<iframe class="video" ...>` from E-JET and change only the code after `/embed/` to your video's ID (the part after `watch?v=` in a YouTube link). Keep `class="video"`.

Use lowercase image names with no spaces (`my-game.png`). GitHub Pages is case-sensitive.

### Edit a breakdown pop-up
Inside each `<dialog>`. Use headings (`<h4>`) and paragraphs or lists. A good extra section is "Hardest problem": what broke, and how you fixed it.

### Add or remove a skill
In the Skills section, add or delete a `<li>Skill</li>` line. Each one becomes a pill.

### Add a contact link
In the footer, inside `<div class="contact-links">`, add:
`<a href="https://linkedin.com/in/you" target="_blank" rel="noopener">LinkedIn</a>`

### Make a new section fade in on scroll
Add `class="reveal"` to it. That's all.

### Change the tab title or Google description
At the top of `index.html`: `<title>` and `<meta name="description">`.

---

## Put it online (GitHub Pages, free)
1. Create a GitHub repository named exactly `PANENDRAOMMINA.github.io` (your username + `.github.io`).
2. Upload `index.html`, `style.css`, `script.js`, `README.md` and your images.
3. Repository **Settings → Pages** → Source: *Deploy from a branch*, branch `main`, folder `/ (root)` → Save.
4. After a minute or two the site is live at `https://panendraommina.github.io`.

To update later: change the files and upload or push them again.

## If something breaks
1. Press **F12 → Console**. Red lines show the file and line number.
2. `Cannot read properties of null`: an id in `script.js` doesn't match any element in `index.html` (typo, or the element was deleted).
3. Image missing: check that the filename's spelling and capitals match exactly.
4. Video black or blocked: an ad blocker is blocking YouTube. Test in an InPrivate window.
