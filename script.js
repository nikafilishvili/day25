fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => response.json())
  .then(allPosts => {
    const userPosts = allPosts.filter(post => post.userId === 1);

    const container = document.getElementById("posts");

    userPosts.forEach(post => {
      const div = document.createElement("div");
      div.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body}</p>
        <hr>
      `;
      container.appendChild(div);
    });
  })
  .catch(err => console.error("Error:", err));