const articleScript = document.currentScript;
const articleSiteRoot = articleScript.dataset.siteRoot;
const articleElement = document.querySelector("#article");
const articlePostsUrl = new URL(`${articleSiteRoot}/data/posts.json`, document.baseURI);
const markdownRoot = new URL(`${articleSiteRoot}/posts/`, document.baseURI);

function showArticleError(message) {
  const notice = document.createElement("p");
  notice.className = "status-message";
  notice.textContent = message;
  articleElement.replaceChildren(notice);
}

async function loadArticle() {
  const filename = new URLSearchParams(window.location.search).get("post");
  if (!filename) {
    showArticleError("This article could not be found.");
    return;
  }

  try {
    const postsResponse = await fetch(articlePostsUrl);
    if (!postsResponse.ok) throw new Error("Unable to load article index");
    const posts = await postsResponse.json();
    const post = posts.find((entry) => entry.filename === filename);
    if (!post || !/^[\w-]+\.md$/.test(post.filename)) {
      showArticleError("This article could not be found.");
      return;
    }

    const markdownUrl = new URL(post.filename, markdownRoot);
    const markdownResponse = await fetch(markdownUrl);
    if (!markdownResponse.ok) throw new Error("Unable to load article");
    const markdown = await markdownResponse.text();
    const header = document.createElement("header");
    header.className = "article-header";

    const title = document.createElement("h1");
    title.textContent = post.title;
    const date = document.createElement("time");
    date.className = "post-date";
    date.dateTime = post.date;
    date.textContent = new Intl.DateTimeFormat(undefined, {
      dateStyle: "long",
      timeZone: "UTC",
    }).format(new Date(`${post.date}T00:00:00Z`));
    header.append(title, date);

    const content = document.createElement("div");
    content.className = "article-content";
    content.innerHTML = DOMPurify.sanitize(marked.parse(markdown));
    articleElement.replaceChildren(header, content);
    document.title = `${post.title} | Developer Blog`;
  } catch {
    showArticleError("This article could not be loaded.");
  }
}

loadArticle();
