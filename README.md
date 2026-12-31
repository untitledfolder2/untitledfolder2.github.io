# Blue Wiki — standalone Jekyll starter

A small, self-contained Jekyll documentation/wiki template.

## What it includes

- Sidebar navigation generated from page permalinks.
- Nested navigation inferred from URL directories.
- Active-page highlighting and expandable branches.
- Breadcrumbs.
- Responsive mobile sidebar.
- Rounded white reading surface and muted blue palette.
- Markdown content and ordinary Jekyll layouts.
- No Jekyll plugins, theme gems, JavaScript libraries, CSS frameworks, CDNs, or remote theme references.

## Use it

1. Copy the contents of this folder into your repository.
2. Edit `_config.yml` (`title`, `description`, `url`, and `baseurl`).
3. Add Markdown pages with front matter, for example:

   ```yaml
   ---
   layout: page
   title: My page
   permalink: /topics/my-page/
   ---
   ```

4. Put pages in folders that reflect their URL hierarchy. The sidebar hierarchy is based on `permalink`, not the physical file location.
5. Set `nav: false` to hide a page from the sidebar.
6. Push to GitHub and enable GitHub Pages for the branch/folder containing the site.

## Navigation behaviour

A page at `/guide/` with children at `/guide/setup/` and `/guide/usage/`
will appear as a parent with nested pages. A URL segment without a matching
page is shown as a non-clickable section label. If a parent page exists, its
title is used as the section label.

Pages are ordered by their source filenames (including directory names),
not by their titles or permalinks. Prefix filenames with numbers to control
order, for example `01-introduction.md`, `02-installation.md`, and
`10-advanced.md`. Sorting is case-insensitive and numeric-aware, so `2-...`
comes before `10-...`. You can change a filename to reorder a page without
changing its permalink or public URL.

## Build locally (optional)

Install Ruby and Jekyll, then run:

```sh
bundle exec jekyll serve
```

This starter intentionally does not ship a Gemfile: it does not pin or add
theme/plugin dependencies. Use the Jekyll version required by your own
environment or hosting provider.

## Notes

- The navigation uses a tiny piece of vanilla JavaScript to build the nested
  tree from Jekyll-generated page metadata. It has no third-party runtime
  dependency.
- The homepage is not automatically listed in the sidebar.
- Dates are not displayed.
