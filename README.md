# Courtyard Cup Café

A one-page website for a fictional café. It is an AI Expert demonstration for Arth Institute. The café, the address, the phone number and the student-hour offer are not real.

Open `index.html` in a browser, or use the published address once GitHub Pages is on:

https://sharmasachin280.github.io/courtyard-cup-cafe-demo/

The page does not take a booking or a payment. Search engines are asked not to list it (`noindex`).

## Files the website needs

Keep this shape. `index.html` stays in the root of the repository, not inside another folder.

```
index.html
favicon.svg
css/styles.css
js/main.js
exports/01-logo.png
exports/03-poster.png
source/cup.svg
source/fonts/
```

Paths in the page are relative (`css/styles.css`, `exports/01-logo.png`, `source/cup.svg`). That is what makes the same folder work on your computer and at `https://username.github.io/repository-name/`.

A path that starts with `/`, such as `/css/styles.css`, points at the root of `github.io` and will not find the file.

The empty `.nojekyll` file tells GitHub to publish the files as they are.

The logo and the student-hour poster were drawn with HTML and CSS and exported with Chrome. They are the picture files this page shows. Students recreate that set in Canva. Those class steps are not in this repository.
