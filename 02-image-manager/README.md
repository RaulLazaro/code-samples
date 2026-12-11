# 02 — Image Manager (2021)

**[Live demo](https://code-samples.raullazaro.com/demo/02-image-manager/)**

**Stack:** Webpack 5, JavaScript (ES6), Babel.

## The challenge (original brief)

> We want to display the data from a list of images in a web interface with a
> structured response table format.
>
> Using modern JavaScript (ES6 or, if preferred, TypeScript), implement an
> application to display the data list of an XML/JSON sample document, where we
> can edit the fields that are not related to the image metadata and the
> information is saved in the XML/JSON document.
>
> To deliver a solution we must take into account the following aspects:
> - Deliver the code ready for production.
> - Provide a solution that can be easy to grow and easy to add new features.
> - The code must be self-explanatory and, where necessary, include notes
>   explaining the solution and why certain things are included or left out.

## What it demonstrates

- ES6 modules, async/await, an in-memory data service with the original
  `GET` / `PATCH` semantics
- Webpack bundling, Babel transpilation, HTML/CSS extraction
- DOM construction, event delegation, dynamic form fields (checkbox, number, textarea)

## How it runs

The original brief expected an Express API. Here it is replaced by an
**in-page module** (`src/services/data-service.js`): it loads the original
10-record dataset (`public/images_data.json`) once and applies the `GET` /
`PATCH` edits to that copy in memory. No server, and no service worker: the
browser can stop a worker at any time, and a failed registration used to leave
the page empty. `public/sw.js` is now a cleanup worker that unregisters the one
older visitors still have.

```bash
npm install
npm run build   # outputs dist/ (includes sw.js + images_data.json)
```
