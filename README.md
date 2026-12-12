# Bilingual Book of Mormon Reader

Next.js App Router application with a Neon Postgres database managed by Drizzle
ORM. Chapter text, heading metadata, audio URLs, and word timings are modeled in
Postgres; audio files belong in Vercel Blob, not in the database.

## Requirements

- Node.js 20.9 or newer
- A Neon Postgres connection string (`DATABASE_URL`)
- A Vercel Blob read/write token (`BLOB_READ_WRITE_TOKEN`) when uploading audio

Copy `.env.example` to `.env.local` and set the values for your own services.
Never commit `.env.local` or actual credentials.

## Development

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

## Database

Generate a migration after changing `src/lib/db/schema.ts`:

```powershell
npm run db:generate
```

Apply generated migrations to the configured database:

```powershell
npm run db:migrate
```

## Content ingestion and audio alignment

No source scraper, chapter data, or audio uploads are included. Before ingesting
or re-hosting scripture text and recordings, ensure you have permission to
redistribute those materials. The planned one-time alignment workflow will use
Python/WhisperX after an authorized chapter text and audio file are available.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon Postgres connection string used by Drizzle |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token for authorized audio uploads |
