# Personal website: guide

This guide tells you how to do the usual changes. [`GUIDE.txt`](GUIDE.txt) has every field and every file.

Public address: https://aamirbay.me

## Run it on your computer

1. Run `npm install` once.
2. Run `npm run dev`.
3. Open http://localhost:3000. The page changes when you save a file.

## What to change, and where

| I want to change | File |
| --- | --- |
| The text on Home, the projects, Now and History | `content/home.json` |
| The CV | `content/cv.json` |
| The photographs | `content/photographs.json` |
| Email, GitHub, LinkedIn, Instagram | `content/site.json` |
| The addresses of the chess site and FPL Gaffer | `content/site.json` |
| Show or hide the photo projects and the blog | `content/site.json` |
| A photo project | `content/photography/projects/` |
| A blog post | `content/blog/` |

In `home.json` and `cv.json`, `**words**` makes bold text and `[words](target)` makes a link. The target is a full address or a name from section 3 of `GUIDE.txt`.

## Add a photograph

1. Give the file a short name, for example `first-light.jpg`. Do not use HEIC.
2. Run `npm run photograph -- ~/Desktop/first-light.jpg`. This makes the two copies for the site, without the GPS position. It also adds an entry to `content/photographs.json`.
3. Open `content/photographs.json` and fill in the entry:

   ```json
   {
     "file": "first-light.jpg",
     "name": "First light",
     "place": "The place",
     "year": "2026",
     "takenOn": "film",
     "camera": "The camera",
     "subject": "mountains",
     "blackAndWhite": false,
     "alt": "Snow peaks in first light, pink sky",
     "width": 2400,
     "height": 1600
   }
   ```

   `takenOn` is `film` or `digital`. `subject` is `mountains`, `water` or `city`. `alt` says what is in the picture. The command writes `width` and `height`.

The page shows the photographs in the order of the file. A tab such as Film appears when it has three photographs.

To remove a photograph, delete its entry and its files in `public/photographs/full` and `public/photographs/small`.

## Edit the CV

1. Open `content/cv.json`.
2. Change the text. To add a job, copy a block in `career` and change it. Put the newest job first, with four points at most.
3. Put the same fact on the page "CV bank" in Notion.
4. Print the page to check it. It must fit on two sides of A4.

To add a portrait, put the picture in `public/images/` and write its path in `portrait`, for example `/images/portrait.jpg`. Use 4 by 5, at least 600px wide.

Never put a phone number on the page.

## Add a project to the Home page

Do this when a project is ready to show, for example Enigma chat or the keyboard computer.

1. Open `content/home.json` and find `projects`.
2. Add a block. Put a comma between two blocks:

   ```json
   {
     "name": "Enigma chat",
     "link": "",
     "what": "Sends messages through an Enigma machine, then out in Morse",
     "state": "In progress"
   }
   ```

   `link` is the address of the project. If it is `""`, the name shows without a link. `what` has 12 words at most. `state` is `Playable`, `Running` or `In progress`.
3. To show the project on the CV also, add a line to `projects` in `content/cv.json`.
4. To show it in the box "programs" at the left, add a line to that box in `src/app/page.tsx`.

## Add LinkedIn and Instagram

Open `content/site.json` and write the full address:

```json
"linkedin": "https://www.linkedin.com/in/yourname",
"instagram": "https://instagram.com/yourname",
```

An empty address hides the link on every page.

## Show the photo projects and the blog

Both are hidden now. No page links to them, and their addresses give "not found".

1. Open `content/site.json`.
2. Change `false` to `true`:

   ```json
   "show": {
     "photoProjects": true,
     "blog": true
   }
   ```

3. The links then appear in the line below Photographs.

Before you show the photo projects, replace the grey pictures of Bench and Thirteen (section 9 of `GUIDE.txt`). Before you show the blog, replace the sample post in `content/blog/first-post.mdx`.

## Publish

Run `npm run build`, then `npm run start`. The build reads the content files, so build again after each change. Nothing in this repo publishes the site yet.
