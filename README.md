# Relua Docs

The user documentation for [Relua](https://relua.us), the free video review app for Mac and Windows. Published at [docs.relua.us](https://docs.relua.us).

## Fix or add something

Every page has an **Edit page** link at the bottom that opens its Markdown file here. Change it and open a pull request. For questions about the app itself, write to [support@relua.us](mailto:support@relua.us).

Pages live in `src/content/docs/`:

| Folder | What goes there |
| --- | --- |
| `start/` | Installing Relua and a first review |
| `guides/` | One page per part of the app |
| `share/` | Share links, exports, imports, using a project on two computers, and backups |
| `reference/` | Shortcuts, settings, and where data is kept |
| `help/` | Tips and troubleshooting |

Keep pages short. Say what to do, in steps or short bullets, with the exact names the app shows on screen. Leave out anything a reader does not act on.

## For AI assistants

The site also publishes the docs as plain text, built from the same pages, so there is nothing extra to keep up to date:

| Address | What it is |
| --- | --- |
| `/llms.txt` | A list of every page with its description ([llmstxt.org](https://llmstxt.org/)) |
| `/llms-full.txt` | Every page in one file |
| `/<page>.md` | One page as Markdown, such as `/guides/comments.md` |

Each page also carries a link to its Markdown and a schema.org description in its `<head>` (`src/routeData.ts`), and a **View as Markdown** link at the bottom. A page's `title` and `description` are what an assistant sees first, so write the description as what the page answers. A new folder in `src/content/docs/` needs adding to `sections` in `src/lib/pages.ts` as well as to the sidebar.

## Preview locally

```sh
npm install
npm run dev
```

Open http://localhost:4321/. The site is built with [Astro Starlight](https://starlight.astro.build/).

## Publishing

Merging to `main` runs `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages. The `docs.relua.us` domain is a DNS-only `CNAME` to `relua-us.github.io`.

## License

The documentation text and images are © Relua. The Relua name and logo are not licensed for other use.
