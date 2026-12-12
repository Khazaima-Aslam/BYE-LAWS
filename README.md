# The Buildstruct Codebook

The CDA (Capital Development Authority, Islamabad) bye laws, sorted by what you are building and read the way civil engineers read them. A site by The Buildstruct.

## What is in it

| Page | What it does |
|---|---|
| `index.html` | Home: search, "I'm building a…" picker, 11 categories, quick specs, plot checker |
| `category.html?c=<id>` | One category: its documents and key parameter tables |
| `doc.html?d=<id>` | One bye law: curated parameters with PDF page links, and the full text with page-by-page reader and find |
| `search.html` | Full-text search across every page of every document with text |
| `checker.html` | Plot checker: houses in sectors and societies, apartments, medium rise, commercial on major roads, marriage halls |
| `glossary.html` | Definitions from the Building Control Regulations, plus plain notes |
| `library.html` | All 21 documents with links to the CDA PDFs |

## Data

- `data/docs.js`: the 21 documents (title, categories, year, CDA PDF link, page count) and the glossary.
- `data/specs.js`: curated tables (Schedule-I and Schedule-5 house rules, apartments, commercial, halls, rooftops). Each block cites its document and PDF page.
- `data/text/<id>.json`: page-by-page text. Scanned PDFs were read with Tesseract OCR, so check figures against the PDF.
- `tools/`: scripts used to build the data (`ocr.sh`, `build_data.py`, `glossary.py`, `docs_meta.py`).

The Islamabad Laws compendium (Federal Law House) is linked only; its text is not reproduced because it carries the publisher's copyright.

## Run it

No build step. Serve the folder with any static server, for example:

```
python3 -m http.server 8000
```

then open http://localhost:8000. It works as-is on GitHub Pages (`.nojekyll` is included).

## Design

Follows The Buildstruct Design Guide: grey `#F5F5F7` page, white cards, ink `#111111`, one International Orange `#FF4F00` accent, Geist and Geist Mono.

A reading aid, not legal advice. The notified CDA document is the final word.

© The Buildstruct Private Limited
