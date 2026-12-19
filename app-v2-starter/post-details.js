const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

const postDetails = document.getElementById("post-details");

async function loadPostDetails() {
    try {
        const posts = await request("/posts");
        const post = posts.find(post => String(post.id) === postId);

        if (!post) {
            postDetails.textContent = "Post not found.";
            return;
        }

        postDetails.innerHTML = `
      <h1>${post.title}</h1>
      <p>${post.text}</p>
      <small>By ${post.author}</small>
      <p>Created: ${new Date(post.createdAt).toLocaleString()}</p>
    `;
    } catch (error) {
        postDetails.textContent = error.message;
    }
}

loadPostDetails();