# PhysIndex, by Relative Physics

A website where you search a scientist or a paper. It shows a scientist's photo, biography, key dates, institutions, advisor and students,
awards, main work, research timeline, co-authors and papers. Each paper has its own page (`/paper/...`) with citations, references and related papers. All information is loaded live when a visitor opens a page.
There is nothing to build or update.

## Where it lives

The site runs on Cloudflare Pages: https://physindex.pages.dev. Cloudflare watches the `main` branch of this repository and
publishes every change by itself within about a minute. Settings: framework preset **None**, build command empty, output directory `/`.

## Google

- `functions/googlee7b655f327e71fc1.html.js` proves to Google Search Console that the site is yours. Do not delete it.
- `sitemap.xml` lists the pages Google should read first. Add a line there for a new name on the home page.
- Each scientist has an address such as `/scientist/Paul_Dirac`. These addresses need the `functions` folder, so GitHub Pages does not work.

## Change something

Edit `js/config.js` on GitHub (pencil icon, then Commit changes). Cloudflare publishes the change by itself.

- `SITE_NAME`, `SITE_LINE`, `YOUTUBE_URL`, `INSTAGRAM_URL`: site name and channel links.
- The logo is in `index.html`, with copies in `logo.svg` and `logo-dark.svg`.
- `HOME_PEOPLE`: names on the home page.
- `HOME_PHOTOS`: addresses of the home page photos. A name without a line here is looked up on Wikipedia.
- `VIDEOS`: your YouTube videos on scientist pages.
- `SUPPORT_URL`: your Buy Me a Coffee page.
- `MY_PHOTOS`: your own photos, for people without a free photo on Wikipedia. Upload the picture to `photos/`. Use only photos you may publish.
- `PHOTO_LINKS`: for a copyrighted photo, a link to it instead of a copy.

## OpenAlex key (optional)

Each visitor has a small free daily allowance at OpenAlex, which is enough for normal reading. If it runs out, the site can
use your own free key: get it at https://openalex.org/settings/api, then in the Cloudflare project settings add the variable
`OPENALEX_KEY` and deploy again. The key stays on Cloudflare and is not visible to visitors.

## Topic pages, news and videos

- `data/topics.json` holds the nine topic pages: text, sources, scientists and landmark papers. After an edit, raise the number in `topics.json?v=1` in `js/sources.js`. A new topic also needs a line in the menu in `index.html` and in `sitemap.xml`.
- Research news comes by itself from Phys.org, ScienceDaily and NASA (`functions/api/news.js`), and new papers from arXiv (`functions/api/preprints.js`). Headlines and summaries are shown exactly as the feeds give them, with the source named, because their rules ask for this.
- New YouTube videos appear by themselves. To place a video on a page, put that page's address in the video's description, for example `https://physindex.pages.dev/scientist/Stephen_Hawking` or `https://physindex.pages.dev/topic/black-holes`. YouTube's feed holds only the newest 15 or so, so for a permanent place add the video to `VIDEOS` in `js/config.js` or to `videos` in `data/topics.json`.

## After changing the code

Raise the version number everywhere it appears: `?v=13` and `var v = 13` in `index.html`, `APP_V` in `js/app.js` and `V` in `js/sources.js`.
All must show the same number. `js/config.js` needs no number.

## Topics from every science

`data/catalog.json` lists more than 900 topics by field, each with the exact title of its English Wikipedia article. A topic page shows
the full article, the scientists it mentions, papers with the topic in the title, news and related topics. Any other science topic can be
opened through search; `yes` and `no` in the same file decide from Wikipedia's short description whether something is science.
After an edit raise `catalog.json?v=…` in `js/sources.js`.

## Our own articles

Each topic with a file in `content/` shows that article and no Wikipedia text. Write `content/<slug>.md`, run `python3 tools/build_articles.py`
(it also checks that every source exists; new papers go into `content/refs.txt`, then run `python3 tools/refs.py`), and raise `?v=` for `articles` in `js/sources.js`.

## Files

- `index.html`, `css/style.css`: the page and its look
- `js/config.js`: settings
- `js/sources.js`: requests to Wikipedia, Wikidata, OpenAlex, INSPIRE-HEP, Europe PMC and arXiv
- `js/app.js`: search, home page and physicist page
- `functions/`: the scientist pages for search engines, the arXiv relay, the Europe PMC abstracts relay and the optional OpenAlex key relay
- `vendor/katex/`: KaTeX, for mathematics in titles (MIT License)
