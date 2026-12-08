# हुप्सेकोट स्वास्थ्य चौकी — Hupsekot Health Post Website

A 10-page bilingual (Nepali/English) static prototype. Open `index.html` in any
browser — no server or build step required.

## Pages
Home · About · Services · Departments (Service Units) · Staff · Health
Programs · News & Notices · Gallery (Media Library) · Downloads · Contact

## How to edit things later

**Logo / hospital name / address / phone — edit once, updates everywhere**
Open `assets/js/main.js` and edit the `SITE` object at the top:
```js
const SITE = {
  nameNP: "हुप्सेकोट स्वास्थ्य चौकी",
  nameEN: "Hupsekot Health Post",
  logo: "images/logo-emblem.png",
  addressNP: "मौलाथर-०६, हुप्सेकोट, नवलपुर",
  phone: "9999999999",
  ...
};
```
This single object drives the header, footer, and contact details on every page.

**Replace the logo**
Swap the file at `images/logo-emblem.png` with a new one of the same name
(any size, transparent PNG recommended), or change the `logo:` path above.

**Replace the hospital / facility photo**
Swap `images/hero-facility.jpg` (used on the homepage hero and About page).

**Add program / training / gallery photos**
Drop images into:
- `images/programs/` — used on the Health Programs page
- `images/trainings/` — used on the Health Programs page (training section)
- `images/gallery/` — used on the Media Library (Gallery) page

Pages currently reference placeholder filenames (e.g.
`program-placeholder-1.jpg`); as soon as you add a real file with the same
name it will appear automatically. Until then, each image safely falls back
to the facility photo (see the `onerror="this.src='...'"` attribute on each
`<img>`), so nothing looks broken while you add real photos.

**Notices ticker (top bar)**
Edit the `TICKER_NOTICES` array in `assets/js/main.js`.

**News & Notices, Staff, Downloads content**
These are plain HTML blocks inside `news.html`, `staff.html`, and
`downloads.html` — copy an existing block (`.notice-row`, `.staff-card`, or
table `<tr>`) and edit the text to add a new entry.

**Bilingual text**
Every piece of text uses `data-en="English"` and `data-np="Nepali"` on the
same element, e.g. `<h2 data-en="About" data-np="बारेमा">बारेमा</h2>`. The
language switch button at the top of every page swaps between them; edit
both attributes together to keep languages in sync.

## Next step: WordPress
This prototype is the reference build for a future custom WordPress theme
(matching the Bharatpur Hospital project pattern already in progress):
- Convert each page into a PHP template
- Register Notices, Staff, Downloads, Gallery, Programs, Departments as
  Custom Post Types
- Replace `images/...` paths with `get_template_directory_uri()` calls
- Wire the News & Notices ticker to pull from the Notices CPT dynamically
