// Event listeners and the start of the app. It is loaded last.

refreshButton.addEventListener("click", loadPosts);
form.addEventListener("submit", submitForm);
cancelButton.addEventListener("click", resetForm);

// TODO Step 1: on "input" of searchInput, call showPosts
// TODO Step 2: on "change" of sortSelect, call showPosts
// TODO Step 3: on "change" of mineInput, call showPosts
// TODO Step 5: on "change" of liveInput, call toggleLive
// TODO Step 6: on "input" of textInput, call updateTextCount

resetForm();
loadPosts();
