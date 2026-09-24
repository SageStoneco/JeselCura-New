# Publishing a blog post

Each `.md` file in this folder is one post. The file name is the URL:
`content/blog/my-new-post.md` is served at `/blog/my-new-post`.

Add the file, commit, and push. The next deploy adds the post to the blog
index, the homepage Resources section (the three newest posts), the sitemap,
the RSS feed at `/rss.xml`, `llms.txt`, and the page's Article structured data.
This README is ignored.

## Template

```markdown
---
title: "How to Map a Customer Handoff"
metadataTitle: "Customer Handoff Mapping Guide | Jesel Cura"   # optional, under 60 characters
metadataDescription: "One sentence for search results."        # optional, under 155 characters; defaults to excerpt
category: "Customer success"
tags: [Onboarding, Handoffs, CRM]
date: 2026-10-01          # publish date, YYYY-MM-DD
updated: 2026-10-15       # optional, when you revise the post
readTime: "6 min read"    # optional; worked out from word count if left out
draft: true               # optional; drafts show in local dev but never in production
excerpt: "The one or two sentence summary shown on cards and under the title."
related:
  - "Improve onboarding workflows | /customer-onboarding-workflows"
  - "Book a call | /contact"
---

## A section heading

A paragraph. Separate paragraphs with a blank line. You can use **bold**,
*italic*, `code`, [internal links](/services) and
[external links](https://www.kuha.app).

- A bullet point
- Another bullet point

1. A numbered step
2. Another step

### A smaller heading

> A one-line callout that gets the gold highlight box.
```

## Rules

- `title`, `excerpt` and `date` are required. The build fails with a clear
  message if one is missing, so a broken post never ships.
- Use `##` for section headings. The page title is already the H1.
- Avoid em and en dashes. The site copy does not use them.
- Each `related` entry is `Label | /path`. Point at the matching service page
  and a next step, so every post leads somewhere.
