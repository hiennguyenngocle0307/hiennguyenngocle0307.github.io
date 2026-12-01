# IELTS City

A self-contained, mobile-friendly IELTS role-play game built for GitHub Pages.

## Included in this first playable version

- Start without an account; enter a character name and play immediately.
- Walk around each city with WASD, arrow keys, or on-screen controls; approach and talk to NPCs.
- Six city locations with Reading, Listening (script-based), Speaking, and vocabulary missions.
- Four role-play choices: first-year student, café worker, fashion stylist, and city guide.
- A 31-task fashion founder story, from idea and budgeting through opening, customer service, staffing, and work-life decisions.
- Harbor City unlocks after the fashion story, with 20 new everyday and community situations; roles can be changed at any time.
- Unlimited retries with a hint/explanation after incorrect answers.
- In-game coins and XP, a clothing/accessory shop, a personal home, and a boutique goal.
- Local progress saving in the browser.
- Import of `.txt`, `.csv`, and simple `.json` study cards from the device.

## Run locally

Open `index.html` in a modern browser. No build step or server is required.

## Publish

The page is designed for the `ielts-city/` folder in the existing user GitHub Pages site, so the live page is served at `/ielts-city/` without replacing the main site.

## Content import notes

Imported study cards stay in the current browser's local storage. This static version does not connect to private Google Drive files or sync learners between devices. To import Drive material, download an allowed class file first, then select it here. Suggested JSON format:

```json
[
  {"front":"What does sustainable mean?", "back":"Able to continue without harming the environment."}
]
```

