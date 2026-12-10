# modestogroup.com

Static website for Modesto Group ApS. Plain HTML, CSS and a little JavaScript: no build step, no cookies, no tracking.

| File | What it is |
|---|---|
| `index.html` | The whole site (one page) |
| `styles.css` | All styling |
| `main.js` | **Settings** (Bookings link, email) + small scripts |
| `moodboard/` | The design mood board. Not linked from the site, hidden from search engines |
| `CNAME` | Tells GitHub Pages to serve the site on modestogroup.com |

## Things to fill in

Open `main.js` and set:

```js
bookingsUrl: "https://outlook.office.com/book/…",  // your Bookings page
email: "hello@modestogroup.com",                   // your public email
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

1. Create a repository on GitHub, e.g. `modestogroup-website`, and push these files to the `main` branch.
2. In the repository: **Settings → Pages → Source: Deploy from a branch → `main` / root**.
3. Under **Custom domain**, enter `modestogroup.com` and tick **Enforce HTTPS** once it's available.
4. At your domain registrar, set these DNS records:
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` → `<your-github-username>.github.io`
5. DNS can take up to a day. The mood board will then be at `modestogroup.com/moodboard/`.

modestogroup.com currently serves an empty page from somewhere else. Remove the old hosting/DNS records when switching.

## Preview locally

Double-click `index.html`, or run `python3 -m http.server 8080` in this folder and open <http://localhost:8080>.

## Legal

Danish law requires a business website to show the company name, address, CVR number and email address. Name, city and CVR are in the footer. Add the email (see above), and decide whether to show the full street address. The registered address is Sejrøgade 18, 2. tv, 8000 Aarhus C.
