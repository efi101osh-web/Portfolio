# Efioshomoshi Ajayi: Portfolio

My personal portfolio: a build log of the projects I've made, a short introduction, my skills and how to contact me.

Plain **HTML, CSS and JavaScript** with no build step, hosted on **Netlify**.

## Files

```text
index.html          The page content: intro, build log, about, skills, contact
404.html            Shown when someone opens an address that doesn't exist
css/style.css       The design. Colours are set once at the top of the file
js/theme-init.js    Picks light or dark mode before the page draws
js/main.js          Light/dark switch and menu highlighting
assets/             CV (PDF), share image, icons
netlify.toml        Netlify settings, including security headers
```

## How to edit

- **Add a project:** in `index.html`, copy one whole `<li class="log__entry"> ... </li>` block, paste it in the right place by date (newest first), and change the text and links.
- **Add a link to a project:** copy a link from the AcadPortal entry and change the address.
- **Add LinkedIn:** search `index.html` for `YOUR-NAME`, remove the `<!--` and `-->` around that line, and paste your link.
- **Update the CV:** replace `assets/Efioshomoshi-Ajayi-CV.pdf` with the new file, keeping the same name.
- **Change colours:** edit the values at the top of `css/style.css`.

When you push a change to GitHub, Netlify updates the live site in about a minute.

## Security

`netlify.toml` sends a strict Content-Security-Policy and other security headers. The page can only load its own files and Google Fonts, so injected scripts are blocked and other sites can't frame it. To keep it working, don't put inline `<script>` code or `style="..."` attributes in the HTML.

## Preview on your computer

The page uses paths that start with `/`, so open it through a small local web server instead of double-clicking the file. In the project folder, run:

```bash
npx serve .
```

Then open the address it prints.
