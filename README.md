# Flora, free Astro template

**Industry:** Florist

Flora is a website template for florists and flower studios, with a centred logo between two halves of the menu, a hero collage of bouquet prints on a sage field, occasion tiles with clear prices, a bouquet of the day, a bouquet composer that suggests three bouquets by occasion, colour and budget, a same-day delivery map with zone prices, wedding packages with a quote form and an office subscription. Raspberry rose, sage and cream with the Spectral serif give the website a warm, handmade character.

[![Flora homepage](docs/screenshot.webp)](https://webscale.pl/preview/flora/)

- **Live preview:** https://webscale.pl/preview/flora/
- **Template page:** https://webscale.pl/en/astro-templates/flora/

Built with Astro, Tailwind CSS v4 and TypeScript. English is served at `/` and Polish at `/pl/`.

## What is included

- Hero collage of bouquet prints with same-day delivery cut-off
- Occasion tiles with prices: birthdays, love, sympathy and business
- Bouquet of the day with flowers, price and availability
- Bouquet composer: occasion, colour and budget, with three matching bouquets
- Delivery map with zone prices and time windows
- Wedding packages with a quote request form
- Office flower subscription plans
- Client reviews, to be replaced with genuine testimonials
- Order form that the composer fills in
- Polish and English versions
- Desktop, tablet and mobile layouts

## Run it in 3 steps

You need Node.js 22.12 or newer.

1. Download the ZIP from the **Code** menu, or clone the repository, and open the folder in a terminal.
2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Start the local server and open the address shown in the terminal:

   ```bash
   npm run dev
   ```

`npm run build` writes the finished website to `dist/`. See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting.

## Where to change the content

| What | Where |
| --- | --- |
| Company name, address, phone, e-mail | `src/data/<locale>/global/company.json` |
| Page titles and descriptions | `src/data/<locale>/global/seo.json` |
| Menu and footer | `src/data/<locale>/navigation/` |
| Homepage sections | `src/data/<locale>/sections/` |
| Subpages | `src/data/<locale>/pages/` |
| Photos | `public/images/` |
| Colors and fonts | `src/styles/`, start with `themes.css` and `tailwind-theme.css` |
| Website address and languages | `site.config.mjs` |

`<locale>` is `en` or `pl`. More details are in [CUSTOMIZATION.md](CUSTOMIZATION.md) and [CONTENT-GUIDE.md](CONTENT-GUIDE.md). If you work with an AI coding tool, start with [AI-QUICKSTART.md](AI-QUICKSTART.md).

The contact form does not send messages until you set `endpoint` in `src/data/<locale>/global/form-messages.json`.

## Replace before publishing

Everything in this template is fictional and must be replaced or verified before publication:

- Company name, address, phone number, e-mail address and social media links.
- Reviews, numbers, prices, team names and qualifications.
- Photographs. They are AI generated and show fictional people and places.
- Privacy policy, terms and cookie policy. Have a lawyer prepare or review them.

## Checks

```bash
npm run ai:check
npm run build
```

## License

Flora is free for personal and commercial websites, including websites for your clients. You may not sell the template itself. See [LICENSE.md](LICENSE.md) for the full terms and [ASSETS-LICENSES.md](ASSETS-LICENSES.md) for images, fonts and icons.

The footer contains a link to [WebScale](https://webscale.pl/). We would appreciate it if you kept it, but you may remove it.
