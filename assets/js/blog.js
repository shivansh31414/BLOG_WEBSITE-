const blogScript = document.currentScript;
const siteRoot = blogScript.dataset.siteRoot;
const postsUrl = new URL(`${siteRoot}/data/posts.json`, document.baseURI);
const articleUrl = new URL(`${siteRoot}/blog/article.html`, document.baseURI);

function formatDate(date) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function makePostItem(post) {
  const item = document.createElement("li");
  item.className = "post-item";

  const heading = document.createElement("h2");
  const link = document.createElement("a");
  const href = new URL(articleUrl);
  href.searchParams.set("post", post.filename);
  link.href = href.href;
  link.textContent = post.title;
  heading.append(link);

  const date = document.createElement("time");
  date.className = "post-date";
  date.dateTime = post.date;
  date.textContent = formatDate(post.date);

  item.append(heading, date);
  return item;
}

function showMessage(list, message) {
  const item = document.createElement("li");
  item.className = "status-message";
  item.textContent = message;
  list.replaceChildren(item);
}

async function loadPosts() {
  const lists = [
    { element: document.querySelector("#recent-posts"), limit: 3 },
    { element: document.querySelector("#all-posts"), limit: Infinity },
  ].filter(({ element }) => element);

  if (!lists.length) return;

  try {
    const response = await fetch(postsUrl);
    if (!response.ok) throw new Error("Unable to load articles");
    const posts = await response.json();
    const sortedPosts = posts.slice().sort((a, b) => b.date.localeCompare(a.date));

    lists.forEach(({ element, limit }) => {
      if (!sortedPosts.length) {
        showMessage(element, "No articles have been published yet.");
        return;
      }

      element.replaceChildren(
        ...sortedPosts.slice(0, limit).map(makePostItem),
      );
    });
  } catch {
    lists.forEach(({ element }) => showMessage(element, "Articles could not be loaded."));
  }
}

loadPosts();
