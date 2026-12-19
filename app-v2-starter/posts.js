// Showing the list of posts.

function createElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function createButton(text, className, onClick) {
  const button = createElement("button", text);
  button.type = "button";
  button.className = className;
  button.addEventListener("click", onClick);
  return button;
}

function createPost(post) {
  const item = document.createElement("li");
  const date = new Date(post.createdAt).toLocaleString();
  const info = createElement("small", post.author + " · " + date);

  if (post.updatedAt !== post.createdAt) {
    const edited = createElement("span", " · edited");
    edited.className = "edited";
    info.append(edited);
  }

  // TODO Step 4: if post.updatedAt is not the same as post.createdAt,
  // add a <span class="edited"> with the text " · edited" to info.

  item.append(createElement("h3", post.title), createElement("p", post.text), info);

  item.addEventListener("click", (event) => {
    if (event.target.closest("button")) {
      return;
    }

    window.location.href = "post.html?id=" + post.id;
  });

  if (getKeys()[post.id]) {
    const actions = document.createElement("div");
    actions.className = "actions";
    actions.append(
      createButton("Edit", "secondary", () => startEdit(post)),
      createButton("Rename", "secondary", () => renamePost(post)),
      createButton("Delete", "danger", () => deletePost(post.id)),
    );
    item.append(actions);
  }

  const isFavourite = favouritePosts.has(String(post.id));

  const favouriteButton = createButton(
    isFavourite ? "★" : "☆",
    "secondary",
    () => toggleFavourite(post.id)
  );

  favouriteButton.className = "secondary favourite-button";
  item.append(favouriteButton);

  return item;


}

function renderPosts(posts) {
  list.innerHTML = "";
  statusBox.className = "";
  statusBox.textContent = "";

  if (allPosts.length === 0) {
    statusBox.textContent = "No news yet. Write the first one!";
  } else if (posts.length === 0) {
    statusBox.textContent = "No posts match your filters.";
  }

  // TODO Step 3: set countBox.textContent to "Showing 3 of 12 posts".
  // 3 is posts.length, 12 is allPosts.length. If allPosts is empty, use "".
  countBox.textContent = allPosts.length
    ? "Showing " + posts.length + " of " + allPosts.length + " posts"
    : "";


  posts.forEach((post) => list.append(createPost(post)));
}

// Takes all posts and returns only the ones to show: search, mine only, sort.
function getVisiblePosts() {
  let posts = [...allPosts];

  // TODO Step 1: keep only the posts whose title includes the search text.
  // Use searchInput.value, trim() and toLowerCase() on both sides.


  // TODO Step 2: sort the posts by createdAt. The value of sortSelect is "newest" or "oldest".

  // TODO Step 3: if mineInput.checked, keep only the posts with a key in getKeys().
  posts = posts.filter(post => {
    const trimmedTitle = post.title.trim().toLowerCase();
    const trimmedValue = searchInput.value.trim().toLowerCase();
    return trimmedTitle.includes(trimmedValue)
  });

 

  if (sortSelect.value === "newest") {
    posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sortSelect.value === "oldest") {
    posts.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }
  if (mineInput.checked) {
    const myKeys = getKeys();
    posts = posts.filter(post => (myKeys[post.id]));
  }

  if (favouritesInput.checked) {
    posts = posts.filter(post =>
      favouritePosts.has(String(post.id))
    );
  }
  return posts;
}

function showPosts() {
  renderPosts(getVisiblePosts());
}

function showLoading() {
  list.innerHTML = "";
  statusBox.className = "";
  statusBox.textContent = "Loading...";
  countBox.textContent = "";
}

function showError(message) {
  statusBox.className = "error";
  statusBox.textContent = "Error: " + message + " ";
  statusBox.append(createButton("Retry", "secondary", loadPosts));
}

async function loadPosts() {
  showLoading();

  try {
    allPosts = await request("/posts");
    showPosts();
  } catch (error) {
    showError(error.message);
  }
}


const favouritePosts = new Set(
  JSON.parse(localStorage.getItem("favouritePosts") || "[]")
);

function toggleFavourite(postId) {
  const id = String(postId);

  if (favouritePosts.has(id)) {
    favouritePosts.delete(id);
  } else {
    favouritePosts.add(id);
  }

  localStorage.setItem(
    "favouritePosts",
    JSON.stringify([...favouritePosts])
  );

  showPosts();
}