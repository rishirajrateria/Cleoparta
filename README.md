# Cleopawtra Cat Services

Website, online booking and booking admin for [cleopawtra.ca](https://www.cleopawtra.ca). Built with Next.js.

## Run it

```bash
npm install
npm run dev
```

In development, bookings are saved to `.data/db.json`. To use `/admin`, set `ADMIN_PASSWORD` in `.env.local`.

## Put it online

1. Import the repository into Vercel, or any host that runs Next.js.
2. Create a Postgres database (Neon and Supabase both work).
3. Set the environment variables listed in `.env.example`. `ADMIN_PASSWORD` and `DATABASE_URL` are required. Tables are created on first use.
4. Optional: add the Resend variables so bookings send email.
5. Make a test booking, confirm it in `/admin`, then point the domain at the new site. Old page addresses redirect to the new ones.
6. Submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Change the content

| What | Where |
| --- | --- |
| Services and prices | `content/services.ts` |
| Neighbourhood pages | `content/areas.ts` |
| Questions and answers | `content/faq.ts` |
| Testimonials, photos | `content/reviews.ts`, `content/photos.ts` |
| Blog posts | `content/posts.json`, `content/blog.ts` |
| Business details | `content/site.ts` |

## Check the SEO

With the site running, this checks titles, descriptions, headings, links, structured data and wording repeated between pages:

```bash
npm run check:seo -- http://localhost:3000
```
