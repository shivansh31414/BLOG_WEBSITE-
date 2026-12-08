# Developer Blog

A minimal personal developer blog built with HTML, CSS, vanilla JavaScript,
Markdown, JSON, and Marked.js. It can be hosted directly on GitHub Pages; no
build step or backend is required.

## Structure

```text
index.html                 Homepage and recent articles
blog/
  index.html               Listing of published articles
  article.html             Reusable Markdown article page
posts/                     Individual Markdown articles
data/
  posts.json               Article titles, publication dates, and filenames
assets/
  css/style.css            Shared stylesheet
  js/main.js               Shared page functionality
  js/blog.js               Homepage and article listing
  js/article.js            Markdown article rendering
  images/blog/             Images used by articles
```

Add a Markdown file to `posts/` using the sections below, then add its title,
publication date (`YYYY-MM-DD`), and filename to `data/posts.json`.

1. What I Learned
2. How I Understood It
3. How I Applied It
4. How You Can Use It
5. Key Takeaways
6. References
