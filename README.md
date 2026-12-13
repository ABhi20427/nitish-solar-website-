# Nitish Solar

I built this website for **Nitish Solar**, a solar installation company in Chennai.

**Live site:** https://www.nitishsolar.com

## What the website does

- **Explains the services:** separate pages for home, commercial and industrial solar.
- **Discover Solar:** find your building on a satellite map, outline the roof, and see how many panels could fit on it.
- **Savings calculator:** enter your electricity bill and roof area to get an estimated system size, savings and payback period.
- **Product catalogue:** the solar panels, inverters, batteries and other equipment on offer.
- **Quote and contact forms:** enquiries are emailed to the company. Name and phone number are enough, and email is optional.
- **Works on phones and computers.**

The figures from the calculator and roof tool are estimates. A site survey gives the final numbers.

## What we did to help people find it on Google

This is called SEO (search engine optimisation). In everyday words:

| What we did | What it means |
|---|---|
| Gave each page its own title and description | Google results show what each page is about, instead of the same line for all of them. |
| Added a sitemap | A list of all the pages, so Google does not miss any. |
| Added a `robots.txt` file | A short note telling search engines what they may look at. |
| Added canonical links | Tells Google the one official address of each page. |
| Added business details in Google's format | Name, phone, email, opening hours, city and social pages, written so a search engine can read them reliably. |
| Verified the site in Google Search Console | Proved to Google that the site is ours. We submitted the sitemap there, and Google found all 11 pages. |

These steps help Google find and understand the site. They do not guarantee a top position. That also takes time, customer reviews and useful content.

### Still to do

- Set up a Google Business Profile, so the company can appear on the map in local searches.
- Collect customer reviews.
- Write a guide about the government solar subsidy (PM Surya Ghar).
- Add visitor tracking to count calls, WhatsApp taps and enquiries.

## Built with

- [Next.js](https://nextjs.org) and React, written in TypeScript
- Tailwind CSS for the design
- Google Maps for the satellite roof tool
- Nodemailer with Zoho Mail for enquiry emails
- Vercel for hosting

The code also contains an early business management section (leads, quotations, projects and invoices). It is not switched on for the live site.

## Running it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

The map and the email features need your own keys in a `.env.local` file. Never commit that file.

| Setting | Used for |
|---|---|
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Satellite map |
| `ZOHO_SMTP_HOST`, `ZOHO_SMTP_PORT` | Mail server |
| `ZOHO_SMTP_USER`, `ZOHO_SMTP_PASS` | Mail account |
| `ZOHO_MAIL_TO` | Where enquiries are sent |
