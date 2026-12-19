// Elements of the page and the data the app keeps. Everything here is ready.

const form = document.getElementById("post-form");
const formTitle = document.getElementById("form-title");
const formMessage = document.getElementById("form-message");
const authorInput = document.getElementById("author");
const titleInput = document.getElementById("title");
const textInput = document.getElementById("text");
const textCount = document.getElementById("text-count");
const submitButton = document.getElementById("submit");
const cancelButton = document.getElementById("cancel");
const refreshButton = document.getElementById("refresh");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const mineInput = document.getElementById("mine");
const liveInput = document.getElementById("live");
const countBox = document.getElementById("count");
const statusBox = document.getElementById("status");
const list = document.getElementById("posts");
const favouritesInput = document.getElementById("favourites");

// null: the form creates a new post. A number: the form edits this post.
let editingId = null;

// All posts from the server. The page shows only some of them.
let allPosts = [];

// The id of the Live timer. null: the timer is off.
let timerId = null;
