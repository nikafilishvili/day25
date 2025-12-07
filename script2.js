const select = document.getElementById("userSelect");
const postsDiv = document.getElementById("posts");

for (let i = 1; i <= 10; i++) {
  const opt = document.createElement("option");
  opt.value = i;
  opt.textContent = "User " + i;
  select.appendChild(opt);
}

select.addEventListener("change", () => {
  const userId = select.value;
  postsDiv.innerHTML = "";

  if (!userId) return;

  fetch("https://jsonplaceholder.typicode.com/posts?userId=" + userId)
    .then(res => res.json())
    .then(posts => {
      if (posts.length === 0) {
        postsDiv.innerHTML = "<p>No posts found</p>";
        return;
      }

      posts.forEach(post => {
        const div = document.createElement("div");
        div.innerHTML = `
          <h4>${post.title}</h4>
          <p>${post.body}</p>
          <hr>
        `;
        postsDiv.appendChild(div);
      });
    })
    .catch(err => console.error("Error:", err));
});
