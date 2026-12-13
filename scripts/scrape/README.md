# 505.ca scraper

Scrapes posts and the schedule from the old WordPress site 505.ca.

    cd scripts/scrape
    npm install
    node scrape.mjs      # writes content/legacy/, output/*.json, ../../supabase/seed-scraped.sql
    node verify.mjs      # checks asset references and runs the SQL in PGlite

- Post list: pagination from `/` ("Older posts"), cross-checked against `wp-sitemap-posts-post-1.xml`. The REST API is blocked (401) so it cannot be used for the cross-check.
- Images: full-size original preferred; files over 1.5 MB are resized to 1600px long edge, JPEG q82. Documents (pdf/doc/xls/ppt) in `wp-content/uploads` are downloaded next to the images.
- The live site now reads the schedule from the sheet directly, so the scraped events are reference only.
- Schedule: the published Google Sheet embedded on `/calendar/`, fetched as CSV. Region is inferred (the sheet encodes it by colour only); verify the `region` and `tentative` values.
- Raw downloads are cached in `RAW_DIR` (default `~/.claude/jobs/8cb71d88/tmp/scrape-raw`), outside the repo. Set `RAW_DIR` to change it. `REF_EVENTS` points at an optional reference schedule file for the diff report in `output/report.json`.
- Requests are sequential with a 0.5 s delay.
