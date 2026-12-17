# Legends Taekwondo website (starter)

## Run it
Needs Node.js 22 or newer.

    npm install
    npm run dev

## Change things
| To change | Edit |
| --- | --- |
| Club name, menu, tagline | src/data/site.ts |
| News and featured posts | src/data/posts.ts (images in public/images) |
| Syllabus | src/data/syllabus.ts |
| Colours and layout | src/styles/global.css |
| Pages | src/pages, then add the route in src/App.tsx |
| Backend connection | src/lib/api.ts |

## Publish
1. Create a public GitHub repo and push these files to the `main` branch.
2. In the repo: Settings > Pages > Source > GitHub Actions.
3. Each push to `main` then publishes the site.

## Not built yet
Enquiry sending, logins, payments, email reminders, Instagram import.
