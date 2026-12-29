# Eleventy Favicon Generation

[`eleventy-plugin-gen-favicons`](https://www.npmjs.com/package/eleventy-plugin-gen-favicons)

An Eleventy plugin to generate favicons based on the [2022 best practices](https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs).

Include as a `{% favicons 'source-image.svg' %}` in your template.  On build, all relevant favicons will be generated, and HTML referencing the icons will be placed in your template.

Given a single square input icon file (preferably `.svg`), the following is generated:
- `/favicon.svg` (only if a svg is provided)
- `/favicon.ico` - 64x64/32x32/16x16 legacy icon
- `/apple-touch-icon.png` - 180x180 Apple home screen icon including 20px (configurable) colored padding
- `/icon-192.png` - Google home screen icon
- `/icon-512.png` - Google loading screen
- `/manifest.webmanifest` - Manifest linking the Google icons; can be customized with additional data

## Installation

Available on [npm](https://www.npmjs.com/package/eleventy-plugin-gen-favicons).

```
npm install --save-dev eleventy-plugin-gen-favicons
```

Requires node 20.9.0 or later (as required by `sharp`).

In `.eleventy.js` (or your config file if differently named), use `addPlugin`:

```js
// .eleventy.js
const faviconsPlugin = require("eleventy-plugin-gen-favicons");

module.exports = function(eleventyConfig) {
  eleventyConfig.addPlugin(faviconsPlugin, {});
};
```

**NOTE** If you already have `module.exports`, only copy the `require` and `addPlugin` lines, as with all other plugins.

The plugin accepts a few options (replace `{}` as necessary):
- `outputDir`: default `./_site` -- where to generate the icons; should match the eleventy output directory
- `manifestData`: default `{}` -- additional data to include in the `.webmanifest` (e.g. `{'name': 'My Website'}`)
- `generateManifest`: default `true` -- set to `false` to disable manifest generation (if you're already generating a manifest separately)

Example:

```js
  eleventyConfig.addPlugin(faviconsPlugin, {'outputDir': './generated_site', 'manifestData': {'name': 'My Website'}});
```

## Usage

Include the `favicons` shortcode somewhere within `<head>` in your template (all languages except **Handlebars** are supported):

**NOTE** These examples use Nunjucks.  Liquid syntax is different if passing options -- see [below](#liquid-usage).

```njk
<head>
{% favicons 'my-source-image.svg', appleIconBgColor='#123' %}
</head>
```

**NOTE** Do not use multiple `favicons` shortcodes with different images or bg colors.  Favicons are site-wide and this will result in undefined behavior.  It is fine to conditionally set a favicon, as long as it's site-wide.

The shortcode accepts additional options:
- `appleIconBgColor`: default `'white'` -- the color to use for the Apple icon padding; accepts anything that can be parsed by `color`, such as `'white'`, `'#fff'`, `{r: 128, g: 0, b: 255, alpha: 0.75}`, etc
- `appleIconPadding`: default `20` -- the size of the Apple icon padding in px per side (must be less than 90px)
- `manifestData`: default `{}` -- additional data to include in the `.webmanifest` (e.g. `{'name': 'My Website'}`); overrides the plugin setting of the same name
- `generateManifest`: default `true` -- set to `false` to disable manifest generation (if you're already generating a manifest separately); overrides the plugin setting of the same name

Examples:

```njk
{% favicons 'favicon.svg' %}
{% favicons 'favicon.png' %}
{% favicons 'favicon.svg', appleIconBgColor='#000' %}
{% favicons 'favicon.svg', appleIconBgColor='black', manifestData={name:'My Website'} %}
{% favicons 'favicon.svg', appleIconBgColor='#f00', appleIconPadding=10, generateManifest=false %}
```

Example generated HTML:

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
```

## Liquid Usage

Liquid templates require using an options object, as they do not support `key=value` arguments for shortcodes.

Add a [global data file](https://www.11ty.dev/docs/data-global/) with the config.  In `_data/faviconOptions.json`:

```json
{
  "appleIconBgColor": "#000",
  "appleIconPadding": 10,
  "manifestData": {"name": "My Website"}
}
```

Within `<head>` in your template, add the `favicons` shortcode referencing the data file:

```liquid
<head>
{% favicons 'my-source-image.svg', faviconOptions %}
</head>
```

Front matter can be used instead, but it must be _layout_ front matter, not individual page front matter (as mentioned above, favicons are site-wide, so per-page differences are not supported):

**NOTE** Colors with `#` must be quoted to avoid YAML interpreting them as comments.

```liquid
---
faviconOptions:
  appleIconBgColor: "#000"
  appleIconPadding: 10
  manifestData:
    name: My Website
---
<head>
{% favicons 'my-source-image.svg', faviconOptions %}
</head>
```

## Security

This package uses `sharp` and `png-to-ico` and at the time of publish shows no vulnerabilities in runtime dependencies with `npm audit`.  The single dev-only audit finding, `tar`, has no fix yet, but it is not used by any tests or dev code.

This package is fully tested and should not alter any files other than the favicons it generates.

## More Favicons

This generates the ["Six files that fit most needs" for favicons in 2022](https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs).  For sites that require more icons, a custom solution based on the [`favicons` package](https://www.npmjs.com/package/favicons) is recommended.

## Contributing

PRs to the [GitHub repo](https://github.com/NJAldwin/eleventy-plugin-gen-favicons) are welcome.  Please make sure the tests pass.
