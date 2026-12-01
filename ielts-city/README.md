# IELTS City

A self-contained, mobile-friendly IELTS role-play game built for GitHub Pages.

## Included in this first playable version

- Six city locations with Reading, Listening (script-based), Speaking, and vocabulary missions.
- Four role-play choices: first-year student, café worker, fashion stylist, and city guide.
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

