# Profit Shield

Production-oriented Next.js website for a stock market education institute in Nagpur.

# quick start:
- npm run typecheck
- npm build
- npm start

## JSON content files

- `src/content/site.json`: institute name, constant browser tab title (`browserTitle`), city/state/country, contact details, WhatsApp, maps, opening hours, logo and footer disclaimer.
- `src/content/navigation.json`: navbar labels and links.
- `src/content/home.json`: homepage copy, hero, learning advantages and methodology.
- `src/content/about.json`: About page copy and teaching philosophy.
- `src/content/courses.json`: course cards, modules, FAQs, metadata and published status.
- `src/content/faqs.json`: homepage and general FAQs.
- `src/content/testimonials.json`: genuine approved student testimonials.
- `src/content/gallery.json`: classroom and institute gallery image paths.
- `src/content/videos.json`: YouTube embed URLs and titles.
- `src/content/blog.json`: published/draft articles and structured content blocks.
- `src/content/trainers.json`: optional trainer or mentor profiles.
- `src/content/legal.json`: Privacy Policy, Terms and Disclaimer starter text.
- `src/content/seo.json`: global and homepage SEO copy.

Website copy is editable through these JSON files. Optional fields should be empty or `null` instead of placeholders.

## Install and run

```sh
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production commands

```sh
npm run typecheck
npm run build
npm run start
```

## Environment variables

Copy `.env.example` to `.env.local` and configure:

- `NEXT_PUBLIC_SITE_URL`: canonical production domain, including `https://` and no trailing slash.
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`: EmailJS service ID.
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`: EmailJS template ID.
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`: EmailJS browser public key. Never use a private key.

If EmailJS variables are missing, the form preserves submitted values and reports that the service is not configured.

## EmailJS setup

1. Create an EmailJS account.
2. Add the institute's approved destination email as the EmailJS service.
3. Create an email template with these exact variables:
   - `student_name`
   - `student_email`
   - `student_phone`
   - `course_interest`
   - `preferred_batch`
   - `subject`
   - `message`
   - `page_url`
   - `submitted_at`
4. Set destination and reply-to fields inside the EmailJS template dashboard. Do not expose the destination recipient as a form field.
5. Configure the three public environment variables.
6. Test with a real enquiry only after credentials are supplied.

## Adding or editing courses

Edit `src/content/courses.json`. Keep `published: true` only for verified courses. Use a unique `slug` and add:

- title, subtitle, category and level
- description and learner audience
- learning outcomes and highlights
- module titles and topic arrays
- course FAQs
- SEO title, description and keywords

Set fees or duration to `null` until supplied. Do not publish unverified fee, certification or schedule claims.

## Publishing a blog article

Edit `src/content/blog.json` with:

- `slug`, title, description and category
- author and thumbnail
- `publishedAt`, `updatedAt`
- `published: true` only after review
- SEO fields
- structured `content` blocks with `heading`, `paragraph`, `list`, `image` or `faq`

## Adding testimonials and media

- Add genuine approved entries to `src/content/testimonials.json`.
- Add institute-approved image objects to `src/content/gallery.json`.
- Add educational YouTube embed URLs to `src/content/videos.json`.
- Add trainer profiles to `src/content/trainers.json`; optional fields remain hidden when empty.

## Updating contact details

Edit `src/content/site.json`. Fill address, phone, email, WhatsApp and opening hours only with verified institute information. Google Maps fields must contain approved embed and directions URLs.

## SEO configuration

Edit `src/content/seo.json` for homepage metadata and each course or article's own `seo` object. Set the real production domain in `NEXT_PUBLIC_SITE_URL`. The site generates canonical metadata, sitemap, robots rules and Breadcrumb JSON-LD.

## Deployment

Deploy as a standard Next.js application. Set environment variables in the production environment, submit `/sitemap.xml` to Google Search Console, and verify the production domain.

## Owner go-live checklist

- Supply and verify the complete Nagpur address.
- Supply verified phone, email and WhatsApp number.
- Supply approved Google Maps URL and embed URL.
- Supply real opening hours.
- Supply approved institute logo and genuine photographs.
- Verify course names, syllabus, duration, fee, delivery mode and certification claims.
- Supply genuinely reviewed trainer information.
- Supply genuine approved testimonials.
- Replace starter Privacy, Terms and Disclaimer text with owner/legal approval.
- Create and test the EmailJS destination template.
- Set the real production domain.
- Create a Google Business Profile and keep name/address/phone consistent.
- Add genuine business photographs and approved customer reviews.
- Submit the sitemap to Google Search Console.
- Configure local directories and ensure consistent listings.
