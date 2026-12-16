// Requests to the Class News API and the keys of my posts.
// Everything here is ready. You do not need to change it.
const API = "https://class-news-api.potatai123.workers.dev";

function getKeys() {
  return JSON.parse(localStorage.getItem("newsKeys") || "{}");
}

function saveKey(id, key) {
  const keys = getKeys();
  keys[id] = key;
  localStorage.setItem("newsKeys", JSON.stringify(keys));
}

async function request(path, options) {
  const response = await fetch(API + path, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error);
  }

  return data;
}

function sendJson(path, method, body, key) {
  const headers = { "Content-Type": "application/json" };

  if (key) {
    headers["X-Post-Key"] = key;
  }

  return request(path, { method, headers, body: JSON.stringify(body) });
}
