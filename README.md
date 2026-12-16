# CodeCrate: Software Project Store (frontend only)

React + Vite + Tailwind CSS + shadcn/ui-style components + React Router + Lucide icons.
No backend, no database, no payments. Customers contact you on WhatsApp.

## 1. Run it
Install Node.js 18+ from https://nodejs.org, then in this folder:

    npm install
    npm run dev

Open the address shown in the terminal (usually http://localhost:5173).

Build for hosting: `npm run build` (creates a `dist` folder you can upload to Netlify, Vercel or GitHub Pages).

## 2. Change your business details
Edit `src/config/site.js`: business name, WhatsApp number (country code + number, digits only, e.g. 919876543210), email, phone, location, YouTube channel and social links.
To rename the site title in the browser tab, also edit `index.html`.

## 3. Add a new project
1. Copy `src/data/_project-template.json` into the folder `src/data/projects/`.
2. Rename it, e.g. `my-new-project.json`.
3. Change `id` (must be unique, e.g. "SP-109"), title, prices, technologies and so on.
4. Save. The project appears on Home, Explore, Videos and gets its own details page automatically.
New languages, frameworks, databases and categories appear in the filters by themselves.
Set `"featured": true` to show it in "Featured projects" on the home page.
`addedDate` (YYYY-MM-DD) controls the "Latest" order.

## 4. Change a YouTube video
In the project's JSON file, change `youtubeUrl`. You can paste either the full link
(https://www.youtube.com/watch?v=XXXXXXXXXXX or https://youtu.be/XXXXXXXXXXX) or just the 11-character video ID.
The thumbnail is created automatically.
Every sample project currently uses a placeholder video. Replace it with yours.

## 5. Change prices and images
Prices: edit `originalPrice` and `discountedPrice` in the project's JSON file. The discount percentage is calculated for you.
Currency symbol: `currencySymbol` in `src/config/site.js`.
Images: put image files in `public/images/projects/` and list them in the project's `images` array, e.g.
`"/images/projects/hospital-1.png"`. Use 1280x720 (16:9) screenshots for the best result.
If an image is missing, a navy placeholder is shown instead of a broken picture.

## 6. Folder structure
    src/
      config/site.js          your business details
      data/projects/*.json    one file per project (add yours here)
      data/testimonials.json  customer testimonials
      lib/projects.js         loads projects, prices, YouTube and WhatsApp helpers
      components/ui/          shadcn-style Button, Input, Card, Badge, Select ...
      components/layout/      Navbar, Footer, Layout
      components/             ProjectCard, YouTubeEmbed, SearchBar ...
      pages/                  Home, Explore, ProjectDetails, Videos, About, Contact
    public/images/projects/   your screenshots
