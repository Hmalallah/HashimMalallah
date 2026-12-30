# Editing the academic website

The root HTML files are the published pages. Edit the corresponding Quarto Markdown files here. Each page uses a raw HTML block so the semantic markup and native expandable sections survive rendering. Shared navigation, footer and metadata live in layout.html. Edit styles.css and site.js directly in the repository root.

With Quarto installed, run this from the repository root.

    sh source/build.sh

The script uses the Pandoc supplied by Quarto and regenerates the six HTML files. Open index.html locally to review the site. Commit the source and rendered files together. Preview branches are for review only. The published branch is gh-pages.

Keep the original PDF filenames when replacing a document. The original photo and flower are retained alongside the optimized WebP versions. The original site_libs folder is retained for compatibility with older published pages.

In the page metadata, `banner` sets the header layout and `photo` selects the image for the header and link previews. Each photo has a full-size WebP and a 960-pixel-wide version with the `-small` suffix. When swapping images, move the `photo`, `scene` and `pixels` fields together. All primary navigation links are visible at every breakpoint.
