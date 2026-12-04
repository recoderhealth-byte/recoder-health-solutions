# Recoder Health Solutions · Karla Hernandez

A fast, single-page marketing site for Karla Hernandez (licensed health insurance advisor, NPN 21039849).
Plain HTML, CSS and a little JavaScript: **no build step, no dependencies.**

```
index.html       the site (English text, with the Spanish next to it in data-es="..." attributes)
privacy.html     privacy policy (linked from the footer), also in both languages
blog/            the blog: index.html lists the posts, one folder per post
styles.css       all styling (brand colours are the variables at the top)
lang.js          the English / Español switch
script.js        menu, scroll effects, tabs, Calendly loader, contact form, quote pop-up
assets/          logo, bull mark, portrait, favicons, social-share image
robots.txt  sitemap.xml
```

## English / Español

Karla is bilingual and the site says so (hero badge, About section, FAQ, the scrolling band and Google's
structured data). The **EN | ES** switch in the header translates the whole page, including the form and the
privacy page.

- **Editing a translation:** every translated element has its Spanish in a `data-es="..."` attribute right
  beside the English. Change either one in `index.html` or `privacy.html`; no other file needs touching.
- **Messages made by script** (the top banner, form confirmations): the `TEXT` block at the top of `script.js`.
- **Which language a visitor sees first:** their saved choice, otherwise Spanish if their browser is set to
  Spanish, otherwise English. The choice is remembered in their own browser only.
- **A link that opens in Spanish** (for Spanish-language posts, ads or texts):
  `https://recoderhealthsolutions.com/?lang=es`
- **Calendly** chooses its own language from the visitor's browser; it isn't controlled by the switch.
- **Google** reads the page in English at the main address. If she later wants Spanish pages to show up in
  Spanish search results, the next step is a separate `/es/` page.

## See it locally

```bash
python -m http.server 8812
```

Then open http://localhost:8812. (Any static server works; opening `index.html` directly also works, but the
Calendly calendar needs `http://`.)

## Put it on recoderhealthsolutions.com

Any static host works and the free tiers are plenty. Easiest options:

1. **Cloudflare Pages / Netlify**: drag-and-drop this folder, then add `recoderhealthsolutions.com` under
   *Custom domains* and follow the DNS instructions.
2. **GitHub Pages**: push this folder to a repo, enable Pages, add a `CNAME` file containing
   `recoderhealthsolutions.com`, and point the domain's DNS at GitHub.

After it is live: open <https://recoderhealthsolutions.com> and check that the share image appears when you paste
the link into a text or Facebook post.

## Google

- **Google Search Console**: add the domain, then submit `https://recoderhealthsolutions.com/sitemap.xml`.
  The page already has a title, description, social tags and `InsuranceAgency` structured data.
- **Google Business Profile**: "Recoder Health solutions LLC", place ID `ChIJlatqxXWOIGYRRFoAIlKWVF8`. Its reviews
  are shown on the home page; see "Google reviews" below.
- **Analytics** (optional): paste the Google tag from Google Analytics into the `<head>` of `index.html`. If you add
  analytics, mention it in `privacy.html` (section 4).

## Google reviews

The home page has a "Google reviews" section (`id="reviews"`, between "How it works" and the FAQ). It is plain HTML,
typed in by hand: no Google script, no API key, no outside service, nothing loads from Google until a visitor clicks
a button.

- **What it shows:** the rating line (`5.0 from 17 Google reviews (December 2026)`), six reviews copied word for word
  from her Google profile with the reviewer's first name and last initial, and two buttons: "Read all 17 reviews on
  Google" and "Leave a review" (Google's own links for her place ID).
- **Keep it current:** when new reviews come in, update the number in the rating line (English and the `data-es`
  Spanish) and on the "Read all" button. To swap a review, copy one `<figure class="review">` block and paste the
  new text exactly as written on Google. Never edit a reviewer's words, never show a review that is not on Google.
- **Language:** reviews stay in English as written; Spanish visitors see a one-line note saying so.
- **Not added on purpose:** review stars in the structured data. Google does not show stars for reviews a business
  puts on its own site about itself, and marking them up anyway can count against the site.

## Contact form

The form works out of the box by opening a pre-filled email to recoderhealth@gmail.com. To have messages arrive in
her inbox directly instead, create a free form at [Formspree](https://formspree.io) (or similar) and paste its URL
into `FORM_ENDPOINT` at the top of `script.js`.

## Quote pop-up

A "Request a free quote" form (first name, last name, phone, email, a consent tick) that opens by itself a few
seconds after a page loads, on the home page and the blog (every page that loads `script.js`; not the privacy page).

- **Computers:** a form in the middle of the screen with the page dimmed behind it. **Phones:** a small panel
  slides up from the bottom; the form opens when the visitor taps it.
- **Where entries go:** the same way as the contact form (see above). The entry carries the exact consent sentence
  the visitor ticked, their language and the page they were on.
- **How often:** once shown, it stays away for 7 days. A visitor who sent either form, or booked a call in the
  calendar, never gets it again. This is remembered in the visitor's own browser only.
- **Settings:** `QUOTE_POPUP` at the top of `script.js`: `enabled` (set `false` to switch it off), `delaySeconds`,
  `quietDays`, and `desktop` (`'center'`, or `'corner'` for a card in the bottom right that leaves the page usable).
- **Wording:** the `quote` blocks inside `TEXT` in `script.js`, English and Spanish side by side.
- **Look:** the "Quote pop-up" block in `styles.css`.

## Blog

`blog/index.html` lists the posts (newest first); each post is `blog/<post-name>/index.html` and uses the site's
header, footer and disclosures. Posts are English only; Spanish readers see a one-line note saying so.

To add a post: copy an existing post folder under a new name, swap in the title, description, picture and article
text (pictures go in `assets/blog/`, never linked from another site), copy its `<article class="post-card">` block
in `blog/index.html` and point it at the new folder, and add the address to `sitemap.xml`.

## Things Karla should confirm (draft copy)

- **About Karla** (section in `index.html`, marked `DRAFT COPY`): written from the business card and the services
  list. Swap in her own words or the bio she wrote earlier.
- **Services**: Medical, Small Business / Self-Employed, Life, Dental & Vision, Life Changes & Plan Reviews. Remove
  or add cards to match exactly what she sells.
- **The Spanish**: written as a first draft for her to review. It uses the formal "usted" and the usual insurance
  terms (Inscripción Abierta, Período Especial de Inscripción, Mercado de Seguros Médicos). She will know best
  whether the tone and word choices sound right to her Spanish-speaking clients.
- **"No fee for my guidance"** (hero, FAQ): standard for agents paid by carriers; confirm it matches how she is paid.
- **Enrollment dates**: the Marketplace card says only "Begins Nov 1" because end dates change by state and year.
  Add the current deadline once she confirms it.
- **Privacy policy**: adapted from the structure of Chasin' Coverage's policy; confirm it matches her practices.
- **Quote pop-up**: the title ("Request a free quote"), the consent sentence by the tick box and their Spanish are
  a draft. Karla confirms the wording, and whether a pop-up like this fits her company's advertising rules.
- **Licensing**: the site claims only what is on her business card (licensed health insurance advisor, NPN
  21039849). Add the states she is licensed in if she wants them shown.

## Editing

- Colours: the `:root` variables at the top of `styles.css` (`--green`, `--gold`, ...).
- The announcement bar at the very top changes automatically with the calendar (see `script.js`).
- Calendly: the scheduler is `https://calendly.com/recoderhealth`; change the `data-url` on `#calendlyWidget` and the
  links in `index.html` if the link ever changes.
