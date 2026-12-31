/* ------------------------------------------------------------------
   Settings for PhysIndex. This is the only file you need
   to edit to change what appears on the site.
   ------------------------------------------------------------------ */
window.LIBRARY_CONFIG = {

  // Name of the website, shown at the top and in the browser tab.
  SITE_NAME: "PhysIndex",
  SITE_LINE: "by Relative Physics",
  HOME_TITLE: "PhysIndex by Relative Physics: science topics, scientists and their papers",
  DESCRIPTION: "Search any science topic, scientist or paper. Full explanations, key scientists, papers with journal and arXiv links, and research news.",

  // Your channel links. Leave a link empty ("") to hide it.
  YOUTUBE_URL: "https://www.youtube.com/@relative.physics-byuday",
  INSTAGRAM_URL: "https://www.instagram.com/relative.physics/",

  SUPPORT_URL: "https://buymeacoffee.com/relative.physics",

  // Your videos on scientist pages. "id" is the part after v= in the YouTube link.
  // Write each name exactly as in the title of the English Wikipedia article.
  VIDEOS: {
    "Amal Kumar Raychaudhuri": [{ id: "07uWOsrdrDY", title: "The Raychaudhuri Equation" }],
    "Stephen Hawking": [{ id: "4v8yARi26hk", title: "Black Hole Thermodynamics and Hawking Radiation" }],
    "Albert Einstein": [{ id: "Kf3W9PwQbd0", title: "General Relativity" }],
    "Wolfgang Pauli": [{ id: "2cH0J7Ig7mE", title: "How Physicists Discovered the Neutrino" }],
    "Alan Guth": [{ id: "5nzLXX6jGJw", title: "Cosmic Inflation" }],
    "Steven Weinberg": [{ id: "5VqCoAYdDEw", title: "The Standard Model of Particle Physics" }]
  },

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

  // Addresses of the photos on the home page, so it opens at once. A name that is missing here is looked up on Wikipedia.
  // Two quotation marks with nothing between them mean: no free photo exists.
  HOME_PHOTOS: {
    "Amal Kumar Raychaudhuri": "",
    "Albert Einstein": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Albert_Einstein_Head_cleaned.jpg/330px-Albert_Einstein_Head_cleaned.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Marie Curie": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Marie_Curie_c._1920s.jpg/330px-Marie_Curie_c._1920s.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Isaac Newton": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg/330px-Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Charles Darwin": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Charles_Darwin_seated_crop.jpg/330px-Charles_Darwin_seated_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Srinivasa Ramanujan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Srinivasa_Ramanujan-Add._MS_a94_version2_%28cropped%29.jpg/330px-Srinivasa_Ramanujan-Add._MS_a94_version2_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "C. V. Raman": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Sir_CV_Raman.JPG/330px-Sir_CV_Raman.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Paul Dirac": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Paul_Dirac%2C_1933.jpg/330px-Paul_Dirac%2C_1933.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Rosalind Franklin": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Rosalind_Franklin_%28retouched%29.jpg/330px-Rosalind_Franklin_%28retouched%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Alan Turing": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Alan_turing_header.jpg/330px-Alan_turing_header.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Satyendra Nath Bose": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/SatyenBose1925.jpg/330px-SatyenBose1925.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Emmy Noether": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Emmy_Noether_%283x4_cropped%29.jpg/330px-Emmy_Noether_%283x4_cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Louis Pasteur": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Louis_Pasteur%2C_foto_av_Paul_Nadar%2C_Crisco_edit.jpg/330px-Louis_Pasteur%2C_foto_av_Paul_Nadar%2C_Crisco_edit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Dmitri Mendeleev": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Dmitri_Mendeleev.jpg/330px-Dmitri_Mendeleev.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Roger Penrose": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Roger_Penrose_at_Festival_della_Scienza_Oct_29_2011.jpg/330px-Roger_Penrose_at_Festival_della_Scienza_Oct_29_2011.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Stephen Hawking": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Stephen_Hawking.StarChild.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "Edward Witten": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Edward_Witten.jpg/330px-Edward_Witten.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "Juan Maldacena": "https://upload.wikimedia.org/wikipedia/commons/b/bc/JuanMaldacena.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled"
  },

  // Your own photos, used instead of the Wikipedia photo.
  // Put the picture in the "photos" folder and add a line such as:
  //   "Amal Kumar Raychaudhuri": { file: "/photos/raychaudhuri.jpg", credit: "Photo: name of the source" },
  MY_PHOTOS: {
  },

  // Photos that may not be copied here because they are copyrighted: the page links to them instead.
  PHOTO_LINKS: {
    "Amal Kumar Raychaudhuri": "https://en.wikipedia.org/wiki/File:AKRaychaudhuri.jpg"
  },

  // Optional OpenAlex key, only for GitHub Pages. It is visible to
  // everyone there. On Cloudflare leave this empty and set the environment
  // variable OPENALEX_KEY instead (see README.md).
  OPENALEX_KEY: ""
};
