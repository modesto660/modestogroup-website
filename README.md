# modestogroup.dk

Static website for Modesto Group ApS. Plain HTML, CSS and a little JavaScript: no build step, no cookies, no tracking.

| File | What it is |
|---|---|
| `index.html` | The whole site (one page) |
| `styles.css` | All styling |
| `main.js` | **Settings** (Bookings link, email) + small scripts |
| `moodboard/` | The design mood board. Not linked from the site, hidden from search engines |
| `CNAME` | Tells GitHub Pages to serve the site on modestogroup.dk |

## Things to fill in

Open `main.js` and set:

```js
bookingsUrl: "https://outlook.office.com/book/…",  // your Bookings page
email: "hello@modestogroup.dk",                   // your public email
```

Until `bookingsUrl` is set, the booking section shows a "Message Mathias on LinkedIn" button instead of a calendar. The email is only shown once it's filled in.

To add a photo: save it as `assets/mathias.jpg` (portrait, about 800×1000 px) and replace the `<span>MMF</span>` in the About section of `index.html` with
`<img src="assets/mathias.jpg" alt="Mathias Modesto Fisker">`.

## Set up Microsoft Bookings

You need a Microsoft 365 Business plan (Basic, Standard or Premium) that includes Bookings.

1. Go to <https://outlook.office.com/bookings> and choose **Create a Bookings page** (a shared booking page, not "Bookings with me", so it can be embedded).
2. Name it "Modesto Group", add a service such as **"30-minute introduction call"** (30 min, Online meeting = Microsoft Teams on).
3. Set your availability and buffer time, then **Save and publish**.
4. On the **Booking page** tab, copy the page URL. Paste it into `bookingsUrl` in `main.js`.

The site embeds the page in an iframe, plus a link that opens it in a new tab as a fallback.

## Publish on GitHub Pages

The site lives at <https://github.com/modesto660/modestogroup-website> and is published from the `main` branch. Every push to `main` updates the live site within a minute or two.

The domain modestogroup.dk is registered at **Simply.com**. DNS records that point it to GitHub Pages (Simply → modestogroup.dk → DNS):

- `A` records for `@` (the bare domain): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. Remove Simply's own web-hosting `A` record (`94.231.103.124`).
- `CNAME` record for `www` → `modesto660.github.io`
- **Do not touch** the `MX`, `autodiscover`, `TXT` (SPF/verification) or other Microsoft 365 records. They handle email.

After DNS has updated, tick **Enforce HTTPS** under the repository's **Settings → Pages**. The mood board is at `modestogroup.dk/moodboard/`.

## Preview locally

Double-click `index.html`, or run `python3 -m http.server 8080` in this folder and open <http://localhost:8080>.

## Legal

Danish law requires a business website to show the company name, address, CVR number and email address. The footer shows the name, "Århus, Denmark", the CVR number and mmf@modestogroup.dk. Novo Nordisk is mentioned only as "consultant at Novo Nordisk since 2022" (never as Modesto Group's client, since the contract runs through an intermediary). Never use their logo, and never describe work as built "for" Novo Nordisk or name internal projects or sites: Modesto Group owns its methods, templates and reporting.
