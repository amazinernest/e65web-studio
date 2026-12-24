E65WEB STUDIO WEBSITE

WHAT IS IN THIS FOLDER
index.html            Home page
work/                 Portfolio page and one folder for each case study
services/             Services page and one folder for each service
about/  contact/      About page and the project brief form
404.html              Shown when a page does not exist
assets/               Logo, fonts, styles, scripts and project screenshots
tools/                Page content and the script that builds the pages

HOW IT GOES LIVE
Every push to the main branch on GitHub is published by Vercel.
To host it on cPanel instead, upload everything except the tools folder to public_html.

EDITING
Case studies    tools/content/projects.mjs
Services        tools/content/services.json
Form questions  tools/content/brief.json, and the same text in assets/contact.js
Other pages     tools/build.mjs
After a change, run:  node tools/build.mjs
Then commit and push. Do not edit the index.html files by hand, because the next build replaces them.

ADDING A PROJECT
1. Add three screenshots to assets/work as name-1.webp, name-2.webp and name-3.webp, about 1434 pixels wide.
   Add a 760 pixel wide copy of each, named name-1-sm.webp and so on.
2. Copy an entry in tools/content/projects.mjs and change the text and colours.
3. Run the build.

THE FORM
Briefs are sent through Web3Forms to the inbox registered there. If sending fails, the visitor's email app opens instead.
