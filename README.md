# GIFective

GIFective is a static HTML/CSS/JavaScript demo for rating 34 GIF stimuli by valence and arousal. The cleaned project is ready to publish with GitHub Pages or any static web host.

## Project Structure

```text
gifective/
  index.html
  consent.html
  participant-details.html
  introduction.html
  experiment.html
  thank-you.html
  assets/
    css/styles.css
    js/app.js
    gifs/
    images/
  data/
  docs/
```

## Run Locally

Open `index.html` in a browser, or run a small local server from this folder:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## GitHub Notes

The original archive included a CSV dataset over 100 MB and a video around 178 MB. Those files are not included in this cleaned GitHub-ready folder because normal GitHub repositories reject files over 100 MB.

If the dataset or video must be versioned later, use Git LFS or attach them as release assets instead of committing them directly.

## Data Handling

This demo does not send responses to a server. Participant details and ratings are saved to `localStorage` in the visitor's browser, and the thank-you page can export those local responses as CSV.

The stimulus GIFs load from GIPHY media URLs derived from the original GIFGIF dataset IDs. This keeps the repository small enough for normal GitHub hosting.

## Source Reference

The original project notes referenced `sensors-21-03414`, section `2.1 Emotions`, and `gifgif-dataset-20150121-v1.csv`. See `docs/references.md`.
