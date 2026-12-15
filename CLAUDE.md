# Accounting Resource Hub: instructions for Claude Code

This is a personal accounting study site built with Jekyll and hosted on GitHub Pages. The owner is a student. The site's whole purpose is trust: every entry says whether it is GAAP, IFRS, or both, links to a source, and shows when it was last checked.

## Structure

- `_topics/` has one Markdown file per topic. Filenames are lowercase-with-hyphens (e.g. `revenue-recognition.md`).
- `_templates/topic-template.md` is the template. Every new topic starts from it and keeps its section order: What It Is, Official Wording (GAAP), Learn More (with `### Videos`, `### Articles`, `### Problem Walkthroughs` subsections), Practice Problem (with the `<details markdown="1">` solution dropdown), IFRS Differences (last: the owner considers it less important). All section headings are in title case. When a topic quotes definitions from non-official sources (e.g. AccountingCoach) alongside or instead of the FASB ASC, title that section "Definitions" instead of "Official Wording (GAAP)", so it never calls a non-official source official. Each quote keeps its own Source line. Quoted definitions are plain text with no links inside them (the owner finds them distracting); the only link is on the Source line.
- `_layouts/topic.html` also builds a "Shared with Other Topics" box automatically: any link in a topic's Learn more section that appears on another topic page is listed there with links to those topics. Reusing the same URL on two topics is enough; nothing needs updating by hand.
- `_layouts/topic.html` prints the framework badge, verified status, "IFRS differs" badge, the Related topics list (from `related`), and the "Added / Page last modified" line from the front matter (the date is `last_modified`). Never type those into a topic body.
- Granularity: a broad area (e.g. intangible assets) gets an overview page. Split a type into its own page only when its treatment differs, its resources differ, or it is something the owner would search for by name. Link overview and subtopics through `related`.
- `search.json`, `assets/search.js`, `search.md` (the search page at `/search/`), and `needs-review.md` read the front matter, so no manual list needs updating when a topic is added.
- The three problem lines at the top of `index.md`, and the three "Did it work?" answers at the bottom of `index.md` are the owner's own writing for the class project. Don't rewrite them unless asked.
- The home page is graded from the live site and must keep this order: The problem (three lines, word for word), The solution (a short description and a button to the search page at `/search/`), Did it work? (How it was used, and by whom / Did it fix the problem? How do you know / What I changed after testing), then Takeaways (the owner's full answers), then the owner's name in the footer.

## Adding a topic

When the owner gives a topic name plus raw notes, links, or a homework problem:

1. Copy the template into `_topics/<topic-name>.md`. Write the `title` in title case (capitalize each main word; keep short words like of, and, the, in, for lowercase unless first), e.g. "Amortization of Intangible Assets".
2. Set `added`, `last_verified` and `last_modified` to today's date (YYYY-MM-DD).
2a. Whenever you change anything in an existing topic file, set its `last_modified` to today's date. It shows as "Page last modified" at the bottom of the page. `last_verified` is separate: it only changes when the owner says she re-checked the topic, and the Needs review page sorts by it.
3. The site focuses on GAAP treatment. Set `framework` to GAAP unless the owner says otherwise. If IFRS treats the topic differently, set `ifrs_differs: true` and fill in the "IFRS differences" section with what the owner said; if the owner hasn't said, leave `TODO: ask whether IFRS differs` there. Don't guess IFRS treatment from memory.
3a. Set `related` to a list of other topic filenames (without `.md`) that connect to this one, e.g. `related: [goodwill]`. Only list topics that exist in `_topics/`, or that the owner plans to create. When adding a topic, also add it to the `related` list of the topics it connects to, so links go both ways.
4. Set `status: notes` always. Only change it to `verified` when the owner says they have checked the official wording and the links.
5. "What it is" holds only the owner's own words. If she hasn't given an explanation in her own words, leave the section empty under its heading. Don't draft, paraphrase or summarize it for her.
6. Put the owner's links under "Learn more", in the matching subsection (Videos, Articles, or Problem walkthroughs), each with a short note on why it helps. Delete any subsection that has no links, and the Practice problem section if there is none: the search page's resource-type filter and its "Jump to" links come from which of these headings exist (ids `videos`, `articles`, `problem-walkthroughs`, `practice-problem`, read in `search.json`). Keep those heading names exactly. Do not add links the owner did not provide, and do not invent URLs.
7. Write a practice problem with a worked solution in the dropdown, only if asked or if the owner supplied one.

## Hard rules

- **Never invent official wording.** If the owner has not supplied the standard's text and the source, write `TODO: add official wording and source` in that section. Do not paste standards text from memory.
- Quote standards only briefly (a sentence or two) with a citation and link. The rest is the owner's own words.
- Do not claim a source was checked unless the owner said they checked it.
- Mark anything uncertain with `TODO: verify` so the owner sees it.

## Re-checking a topic

When the owner says they re-checked a topic, update only `last_verified` and `last_modified` to today's date (and `status` if they say so). Change nothing else.

## Versions

- Version 1.0 is the site at the commit recorded in `CHANGELOG.md`. Everything after it is version 2.0. When you make a change, add a short line for it under "Version 2.0 (in progress)" in `CHANGELOG.md`.

## Preview and publish

- Preview locally (if Ruby and the `github-pages` gem are installed): `bundle exec jekyll serve`
- Publish: commit and push to the `main` branch. The graded live site is on Cloudflare Workers, which rebuilds from `main` using `wrangler.jsonc` (runs `bundle exec jekyll build --baseurl ''` and serves `_site`). The `Gemfile` lists the gems that build needs. GitHub Pages also builds from `main` with the `/accounting-resources` baseurl in `_config.yml`.
- The owner has said to push changes straight to `main`, with no pull request, unless she asks for one.
- Before pushing, confirm front matter on any new or changed topic has all required fields: title, framework, status, tags, summary, added, last_verified, last_modified.

## Presentation slides

- `presentation.html` (at `/presentation/`) is the two-minute landing slide for the class presentation: name at top, the three-line problem statement on the left, and two cards on the right (The solution links to the search page, Takeaways opens `takeaways.html` at `/presentation/takeaways/`). Both use `assets/slides.css`.
- The problem lines on the slide are the owner's own shorter versions for presenting. The home page (`index.md`) keeps her longer versions. They are meant to differ: don't copy one over the other.
- The takeaways slide has three cards (What did this make you think?, The biggest lesson, The hardest part), each with a one-sentence version of the owner's answer, shortened at her request. Her full answers, word for word, are in the Takeaways section at the bottom of the home page (`index.md`, after Did it work?). Don't rewrite either version unless asked.
- The guide's header has a Slides link, so during the presentation she can get from the live tool back to the main slide.
