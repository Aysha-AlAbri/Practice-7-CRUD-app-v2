# Class News v2

The same news board as before, with new features: search, sort, "mine only", an "edited" label, a live board and a character counter.

The app from Tuesday is **ready and works**, so everyone starts from the same place. You add the new features.

See how it should work: https://class-news-api.potatai123.workers.dev/app/v2 (open it in two tabs and watch **Live**).

## How to work

- The code is split into files (see below). Write your code where you see `TODO` and the step number. Do not change `index.html` and `styles.css`: the new fields are already there.
- Open `index.html` with Live Server. Keep the Console open (`F12`).
- Do the steps in order. Do not start a step before the **Check** of the previous one works.
- Required: Steps 1 to 4. Extra: Steps 5 and 6.
- Stuck? Look at the Console first, then at the **Network** tab.

## The files

It is the same code as on Tuesday, split so that each file has one job.

| File | What is inside | Your steps |
|---|---|---|
| `api.js` | requests and the keys of your posts | none |
| `elements.js` | elements of the page and the variables | none |
| `posts.js` | showing the list: `createPost`, `renderPosts`, `getVisiblePosts`, `loadPosts` | 1, 2, 3, 4 |
| `form.js` | publish, edit, rename, delete | 6 |
| `live.js` | the live board | 5 |
| `main.js` | event listeners and the start | 1, 2, 3, 5, 6 |

`index.html` loads the files in this order. All of them share the same variables and functions, so you do not need `import` or `export`.

## The main idea

The page does not show the list from the server directly. It works in three parts:

1. `allPosts`: all posts from the server. We never change it when we filter.
2. `getVisiblePosts()`: takes `allPosts` and returns only the posts to show.
3. `renderPosts(posts)`: draws the posts it receives.

Every control (search, sort, checkbox) only calls `showPosts()`, and `showPosts()` runs the three parts again. So each step adds **one small piece** to `getVisiblePosts()` and **one event listener**.

---

## Step 1: Search by title

Files: `posts.js`, `main.js`

**1.1** In `getVisiblePosts()` replace the first TODO:

1. `const search = searchInput.value.trim().toLowerCase();`
2. `posts = posts.filter((post) => post.title.toLowerCase().includes(search));`

An empty search text is included in every title, so with an empty field all posts stay.

**1.2** In `main.js`: `searchInput.addEventListener("input", showPosts);`

**Check:** type a few letters: only posts with them in the title stay. Capital letters do not matter. Clear the field: all posts come back. Type nonsense: you see "No posts match your filters."

---

## Step 2: Sort

Files: `posts.js`, `main.js`

**2.1** In `getVisiblePosts()`, after the search filter:

1. Sort from the oldest to the newest: `posts.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));`
2. If `sortSelect.value === "newest"`, turn the list around: `posts.reverse();`

`filter` made a new array, so `sort` and `reverse` do not touch `allPosts`.

**2.2** In `main.js`: `sortSelect.addEventListener("change", showPosts);`

**Check:** switch between "Newest first" and "Oldest first": the order flips. Type in the search: the order stays.

---

## Step 3: Counter and "Mine only"

Files: `posts.js`, `main.js`

**3.1** In `renderPosts`, replace the TODO. If `allPosts.length` is `0`, the text is `""`. Else: `"Showing " + posts.length + " of " + allPosts.length + " posts"`.

**3.2** In `getVisiblePosts()` (after the sort, at the TODO):

```js
if (mineInput.checked) {
  posts = posts.filter((post) => getKeys()[post.id]);
}
```

`getKeys()[post.id]` exists only for posts you published in this browser.

**3.3** In `main.js`: `mineInput.addEventListener("change", showPosts);`

**Check:** "Showing 12 of 12 posts" changes when you search. "Mine only" shows only your posts. Search and "Mine only" work together.

---

## Step 4: "edited" label

Files: `posts.js`

The API changes `updatedAt` when you use `PUT` or `PATCH`. A new post has the same `updatedAt` and `createdAt`.

In `createPost`, replace the TODO:

1. If `post.updatedAt !== post.createdAt`:
2. `const edited = createElement("span", " · edited");`
3. `edited.className = "edited";`
4. `info.append(edited);`

**Check:** rename one of your posts: it shows "edited". A new post does not.

---

## Step 5 (extra): Live board

Files: `live.js`, `main.js`

Other students' posts appear without pressing Refresh.

**5.1** `refreshQuietly()`: the same as `loadPosts`, but without `showLoading()` and without `showError`.

1. In `try`: `allPosts = await request("/posts");` and `showPosts();`
2. In `catch`: do nothing. Write a comment why: the next tick will try again.

**5.2** `toggleLive()`:

1. If `liveInput.checked`: `timerId = setInterval(refreshQuietly, 10000);`
2. Else: `clearInterval(timerId);` and `timerId = null;`

**5.3** In `main.js`: `liveInput.addEventListener("change", toggleLive);`

**Check:** open the app in two tabs, tick **Live** in one and publish in the other. The post appears in 10 seconds. Untick **Live**: nothing changes any more. Does your search text stay while the list reloads?

---

## Step 6 (extra): Character counter

Files: `form.js`, `main.js`

**6.1** `updateTextCount()`: `textCount.textContent = textInput.value.length + " / " + textInput.maxLength;`

**6.2** Call `updateTextCount()` in `startEdit` and in `resetForm` (see the TODO). Without it the counter shows old numbers after Edit or Cancel.

**6.3** In `main.js`: `textInput.addEventListener("input", updateTextCount);`

**Check:** type in the text field: the number grows. Press Edit on a post: the counter shows its length. Publish: it shows `0 / 500`.

---

## More ideas

- Highlight the search text in the titles.
- Show the time as "5 minutes ago".
- Add a "Clear filters" button.

## Submit

Commit and push your work, and send the link to your GitHub repository.
