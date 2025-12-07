fetch("https://jsonplaceholder.typicode.com/users/3")
  .then(res => res.json())
  .then(user => {
    const container = document.getElementById("profile-container");

    container.innerHTML = `
      <div class="profile-card">
        <img src="https://i.pravatar.cc/150?u=${user.id}" alt="User avatar">
        
        <h2>${user.name}</h2>
        <p><strong>Username:</strong> ${user.username}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
        
        <p class="email">${user.email}</p>
      </div>
    `;
  })
  .catch(err => console.error("Error:", err));
