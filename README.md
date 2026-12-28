# PhysIndex, by Relative Physics

A website where you search a scientist or a paper. It shows a scientist's photo, biography, key dates, institutions, advisor and students,
awards, main work and papers. All information is loaded live when a visitor opens a page.
There is nothing to build or update.

## Put it online with Netlify (recommended: every section works)

1. Unzip `physicist-library.zip`.
2. Create a free account at https://github.com and choose **New repository**. Name it `physicist-library` and create it.
3. On the empty repository page choose **uploading an existing file**. Open the unzipped folder, select
   **everything inside it** (not the folder itself) and drag it into the page. Wait for all files, then **Commit changes**.
   `index.html`, `netlify.toml` and the `netlify` folder must appear on the first page of the repository.
4. Create a free account at https://app.netlify.com with **Sign up with GitHub**.
5. Choose **Add new project**, then **Import an existing project**, then **GitHub**, and pick `physicist-library`.
6. Leave the build command empty. The publish directory is `.`; `netlify.toml` already sets this. Choose **Deploy**.
7. If Netlify marks the project as private, open the project visibility setting and make it public.
8. Change the address under the project's domain settings, for example `relative-physics.netlify.app`.

Check it: open the site, search "Juan Maldacena", then **arXiv preprints**. The line under the count should say
"identified through INSPIRE-HEP", and each preprint should have an **Abstract**.

## GitHub Pages instead

Do steps 1 to 3 with a public repository, then **Settings > Pages > Deploy from a branch > main > / (root) > Save**.
GitHub Pages cannot run the arXiv relay, so preprints are listed through INSPIRE-HEP or OpenAlex, and a few may lack an abstract.
Everything else is the same.

## Change something

Edit `js/config.js` on GitHub (pencil icon, then Commit changes). Netlify publishes the change by itself.

- `SITE_NAME`, `SITE_LINE`, `YOUTUBE_URL`, `INSTAGRAM_URL`: site name and channel links.
- The logo is in `index.html`, with copies in `logo.svg` and `logo-dark.svg`.
- `HOME_PEOPLE`: names on the home page.
- `MY_PHOTOS`: your own photos, for people without a free photo on Wikipedia. Upload the picture to `photos/`.

## OpenAlex key (optional)

Each visitor has a small free daily allowance at OpenAlex, which is enough for normal reading. If it runs out, the site can
use your own free key: get it at https://openalex.org/settings/api, then in Netlify add the environment variable
`OPENALEX_KEY` and deploy again. The key stays on Netlify and is not visible to visitors.

## Files

- `index.html`, `css/style.css`: the page and its look
- `js/config.js`: settings
- `js/sources.js`: requests to Wikipedia, Wikidata, OpenAlex, INSPIRE-HEP, Europe PMC and arXiv
- `js/app.js`: search, home page and physicist page
- `netlify/functions/`: the arXiv relay, the Europe PMC abstracts relay and the optional OpenAlex key relay
- `vendor/katex/`: KaTeX, for mathematics in titles (MIT License)
