# AssetFlow Dashboard

A professional, responsive **IT asset inventory dashboard** built with semantic HTML5, CSS3 and vanilla JavaScript.

**Live site:** https://santilofaro.github.io/assetflow-dashboard/

**Repository:** https://github.com/SantiLoFaro/assetflow-dashboard

## Overview

AssetFlow models a small business IT inventory interface. Users can search, filter, sort, inspect, favorite and export fictional technology asset records.

The project intentionally avoids front-end frameworks so the JavaScript fundamentals remain visible and easy to explain.

## Features

- Responsive business dashboard
- Semantic HTML5
- Dark industrial design system with graphite, sand and amber accents
- Search by asset ID, name, department or assigned user
- Filters for type, status and location
- Sorting by name, value and purchase date
- Dynamic KPI calculations
- Responsive asset table
- Asset detail dialog
- Favorites saved with `localStorage`
- CSV export of the current filtered dataset
- Mobile card layout
- Accessible native controls
- SEO metadata
- JSON-LD structured data
- `robots.txt`
- `sitemap.xml`
- GitHub Pages ready

## JavaScript concepts used

The application uses intentionally straightforward JavaScript:

- variables with `const` and `let`
- arrays and objects
- functions
- event listeners
- DOM manipulation
- `filter()`
- `find()`
- `sort()`
- `reduce()`
- `map()`
- `localStorage`
- Blob and browser downloads for CSV export

## Project structure

```text
assetflow-dashboard/
├── index.html
├── about.html
├── assets/
│   ├── css/
│   │   └── main.css
│   └── js/
│       ├── data.js
│       ├── storage.js
│       ├── csv.js
│       └── app.js
├── .gitignore
├── LICENSE
├── README.md
├── robots.txt
└── sitemap.xml
```

## Run locally

The project does not require a build step or package manager.

You can open `index.html` directly in a modern browser, or use a local development server such as the VS Code Live Server extension.

## Data

All asset records, names, offices and monetary values are fictional and exist only for demonstration purposes.

## Author

**Santi Lo Faro**

- GitHub: https://github.com/SantiLoFaro
- LinkedIn: https://www.linkedin.com/in/santi-lo-faro-b2489118b/

## License

Released under the MIT License.
