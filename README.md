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

1. Open `/admin/` op de live site.
2. Log in met een GitHub-account dat **write** heeft op deze repo.
3. Eerste login: gebruik **Sign in with token** (fine-grained PAT met Contents: Read and write op `JanForrier/dekant`).
4. Bewerk evenementen, bands of de pagina’s Over/Contact.

### Evenementen

Geen titel — de **datum** is de referentie. Bestandsnaam volgt `YYYY-MM-DD`. Bij twee shows op dezelfde dag: slug manueel uniek maken (`2026-04-18-gent`).

### Bands

Plak bij `bandcamp_url` een gewone Bandcamp album-/track-URL. Bij de build wordt via oEmbed een embed opgebouwd.

## Deploy

Push naar `main` triggert GitHub Actions → GitHub Pages.

In de repo: **Settings → Pages → Source = GitHub Actions**.
