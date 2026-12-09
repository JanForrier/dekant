# DEKANT

Evenementensite (komend + archief) gebouwd met **Astro** en **Sveltia CMS**, gehost op **GitHub Pages**.

Live (na deploy): https://janforrier.github.io/dekant/

## Lokaal ontwikkelen

```bash
npm install
npm run dev
```

CMS lokaal: http://localhost:4321/admin/index.html

## Content bewerken

Open: https://janforrier.github.io/dekant/admin/

**Belangrijk:** op GitHub Pages werkt de knop “Sign In with GitHub” niet out-of-the-box (die verwacht Netlify of een eigen OAuth-proxy). Gebruik daarom **Sign In Using Access Token**:

1. Zorg dat je GitHub-account **Write** heeft op `JanForrier/dekant`.
2. Klik in de CMS op **Sign In Using Access Token**.
3. Volg de link in de popup om een **fine-grained PAT** te maken:
   - Repository access: alleen `JanForrier/dekant`
   - Permissions: **Contents → Read and write** (en eventueel Pull requests → Read and write)
4. Plak de token in de CMS. Die blijft lokaal in de browser bewaard.

Wil je later wél één-klik “Sign In with GitHub”, dan zetten we een gratis Cloudflare Worker (`sveltia-cms-auth`) + GitHub App op.

### Evenementen

Geen titel — de **datum** is de referentie. Bestandsnaam volgt `YYYY-MM-DD`. Bij twee shows op dezelfde dag: slug manueel uniek maken (`2026-04-18-gent`).

### Bands

Plak bij `bandcamp_url` een gewone Bandcamp album-/track-URL. Bij de build wordt via oEmbed een embed opgebouwd.

## Deploy

Push naar `main` triggert GitHub Actions → GitHub Pages.

In de repo: **Settings → Pages → Source = GitHub Actions**.
