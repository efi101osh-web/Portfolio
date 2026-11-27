# Efioshomoshi Ajayi: Portfolio

My personal portfolio website: who I am, the projects I've built, my skills, and how to contact me.

Built with plain **HTML, CSS and JavaScript**, so there's no build step. It works on Netlify, Vercel or GitHub Pages as it is.

## Files

```text
index.html        All the page content (about, projects, skills, contact)
css/style.css     The look: colours, fonts, layout (colours are at the top)
js/main.js        Light/dark switch, phone menu, small animations
assets/           CV (PDF) and the site icon
```

## How to edit

- **Add a project:** in `index.html`, copy a whole `<article class="project"> ... </article>` block, paste it under the others, and change the text and links.
- **Add a live demo link:** copy the `Live demo` link from the AcadPortal card into another project and change the address.
- **Add LinkedIn:** search `index.html` for `YOUR-NAME`, remove the `<!--` and `-->` around those lines, and paste your link.
- **Update the CV:** replace `assets/Efioshomoshi-Ajayi-CV.pdf` with the new file, keeping the same name.
- **Change the main colour:** change `--accent` at the top of `css/style.css`.

After you push a change to GitHub, Netlify or Vercel updates the live site by itself in about a minute.

## Preview on your computer

Open `index.html` in your browser, or run this in the folder:

```bash
python -m http.server 5173
```

Then go to <http://localhost:5173>.
