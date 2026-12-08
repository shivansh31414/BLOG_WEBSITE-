## 1. What I Learned

GitHub Pages can publish a static website directly from a repository. A site
made from HTML, CSS, JavaScript, and Markdown does not need a server-side
application or a build process.

## 2. How I Understood It

The browser requests the site's files and renders them as it would any other
static website. Keeping content, presentation, and behavior in separate files
makes the project easier to navigate and update.

## 3. How I Applied It

This blog uses a JSON index to keep article titles, publication dates, and
Markdown filenames together. A reusable article page loads the selected
Markdown file and renders it in the browser.

## 4. How You Can Use It

Create a repository for your site, add your HTML, CSS, JavaScript, and content,
then enable GitHub Pages for the branch and folder containing `index.html`.
Keep article files in the posts folder and add each published article to the
JSON index.

## 5. Key Takeaways

- Static sites can be simple to host and maintain.
- Separate files make site content easier to organize.
- A small JSON index can connect article metadata to Markdown files.

## 6. References

- [GitHub Pages documentation](https://docs.github.com/pages)
