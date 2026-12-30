# Editing the academic website

The root HTML files are the published pages. Edit the corresponding Quarto Markdown files here. Each page uses a raw HTML block so the semantic markup and native expandable sections survive rendering. Shared navigation, footer and metadata live in layout.html. Edit styles.css and site.js directly in the repository root.

With Quarto installed, run this from the repository root.

    sh source/build.sh

The script uses the Pandoc supplied by Quarto and regenerates the six HTML files. Open index.html locally to review the site. Commit the source and rendered files together. Preview branches are for review only. The published branch is gh-pages.

Keep the original PDF filenames when replacing a document. If changing featured paper names or anchors, update both index.qmd and research.qmd. The original photo and flower are retained alongside the optimized WebP versions. The original site_libs folder is retained for compatibility with older published pages.
