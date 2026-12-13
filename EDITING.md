# Editing the new portfolio

The site is plain HTML and CSS, so there's nothing to install. Netlify publishes whatever is in the repository.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| About | `about.html` |
| Commercial journey case study | `commercial-journey.html` |
| Student registration case study | `student-registration.html` |

Styles are in `css/site.css` (colours are at the top, light and dark). The light/dark switch, mobile menu and scroll fades are in `js/site.js`.

The older pages (`qualifications.html`, `qualtrics.html`, `password.html` and so on) are still in the repository and still work if someone has a direct link, but the new pages don't link to them.

## Swapping an image placeholder for a real image

1. Put the image in the `images` folder.
2. Find the placeholder in the page. It looks like this:
   `<div class="placeholder" style="--ph-height: 380px"><p>Description of the image…</p></div>`
3. Replace that whole line with:
   `<img class="figure-img" src="images/your-file.png" alt="What the image shows">`

Write the `alt` text as if describing the image to someone on the phone.

## "To fill in" notes

These look like: `<div class="gap-note"><p>…</p></div>`. Once you've written the real text, delete the whole `gap-note` line and add your text as a normal paragraph: `<p>Your text</p>`.

Short `[To fill in]` bits inside sentences are wrapped in `<span class="fill-in">…</span>`. Replace the whole span with your words.

## Fades on scroll

Anything with `reveal` in its class fades up gently as it scrolls into view. Visitors who have reduced motion switched on just get a quick fade.
