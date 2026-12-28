/* ------------------------------------------------------------------
   Settings for PhysIndex. This is the only file you need
   to edit to change what appears on the site.
   ------------------------------------------------------------------ */
window.LIBRARY_CONFIG = {

  // Name of the website, shown at the top and in the browser tab.
  SITE_NAME: "PhysIndex",
  SITE_LINE: "by Relative Physics",
  HOME_TITLE: "PhysIndex by Relative Physics: search scientists and their papers",
  DESCRIPTION: "Search a scientist to read about their life and work, or search a paper to get its journal and arXiv links together.",

  // Your channel links. Leave a link empty ("") to hide it.
  YOUTUBE_URL: "",
  INSTAGRAM_URL: "https://www.instagram.com/relative.physics/",

  // Scientists shown on the home page.
  // Write each name exactly as in the title of the English Wikipedia article.
  // Maximum 50 names.
  HOME_PEOPLE: [
    "Albert Einstein", "Marie Curie", "Isaac Newton",
    "Charles Darwin", "Srinivasa Ramanujan", "C. V. Raman",
    "Amal Kumar Raychaudhuri", "Paul Dirac", "Rosalind Franklin",
    "Alan Turing", "Satyendra Nath Bose", "Emmy Noether",
    "Louis Pasteur", "Dmitri Mendeleev", "Roger Penrose",
    "Stephen Hawking", "Edward Witten", "Juan Maldacena"
  ],

  // Your own photos, used instead of the Wikipedia photo.
  // Put the picture in the "photos" folder and add a line such as:
  //   "Amal Kumar Raychaudhuri": { file: "/photos/raychaudhuri.jpg", credit: "Photo: name of the source" },
  MY_PHOTOS: {
    "Amal Kumar Raychaudhuri": { file: "/photos/amal-kumar-raychaudhuri.jpg", credit: "" }
  },

  // Optional OpenAlex key, only for GitHub Pages. It is visible to
  // everyone there. On Netlify leave this empty and set the environment
  // variable OPENALEX_KEY instead (see README.md).
  OPENALEX_KEY: ""
};
