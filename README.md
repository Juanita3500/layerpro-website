# LayerPro website

The public website for **LayerPro**, a research-based digital farm manager for Nigerian commercial layer farms (TETFund-partnered project).

This is a plain static site: HTML, CSS, a small JavaScript file for the menu, and images. There is no build step.

```
index.html     Home page
story.html     Our Story page
css/site.css   Styles shared by both pages
js/nav.js      Header menu
img/           Photos (credit: jcomp on Freepik, as shown in the footer)
```

## View it locally

Open `index.html` in a browser, or run a small local server from this folder:

```
python3 -m http.server 8000
```

then go to http://localhost:8000.

## Publish it

Any static host works. No build command, and the publish folder is the repository root.

- **Netlify:** Add new site > Import an existing project > GitHub > pick this repository. Leave the build command empty and set the publish directory to `/`.
- **Vercel:** Add New > Project > import this repository, framework preset "Other", no build command.
- **GitHub Pages:** Settings > Pages > Deploy from a branch > `main`, folder `/ (root)`.
