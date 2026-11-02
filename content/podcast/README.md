# Podcast episode write-ups (optional)

Every episode of Young & Adulting gets its own article page automatically at
`/podcast/episodes/<slug>`, built from the podcast's RSS feed
(`https://anchor.fm/s/efcaeb90/podcast/rss`). Publish on Spotify for Creators and
the page, the player, the episode roll on `/podcast`, `/podcast/episodes` and
`/blog`, the sitemap and `/rss.xml` all pick it up within about an hour. No
deploy needed.

The page shows the episode's show notes from the feed. To add a longer
write-up (key takeaways, a transcript excerpt, links), create a file here named
after the episode's slug, e.g.

```
content/podcast/behind-the-scenes-of-courtship-talking-stage-unveiled.md
```

The slug is the last part of the episode page URL. Write it in the same
Markdown as `content/blog` (## headings, paragraphs, lists, **bold**, links).
Front matter is optional. It renders under the show notes on the next deploy.

This README is not an episode and is never rendered.
