const API = "https://crudcrud.com/api/c8672fc98c2448d5a2811f8bff9172ff/blogs";

const blogContainer = document.getElementById("blogContainer");
const blogCount = document.getElementById("blogCount");

async function fetchBlogs() {
  try {
    const res = await axios.get(API);
    displayBlogs(res.data);
  } catch (err) {
    console.error("Error fetching blogs", err);
  }
}

function displayBlogs(blogs) {
  blogContainer.innerHTML = "";
  blogCount.textContent = blogs.length;

  blogs.forEach(blog => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${blog.imageUrl}" alt="Blog Image">
      <div class="card-content">
        <h3>${blog.title}</h3>
        <p>${blog.description}</p>
      </div>
      <div class="actions">
        <button onclick="editBlog('${blog._id}')">Edit</button>
        <button onclick="deleteBlog('${blog._id}')">Delete</button>
      </div>
    `;

    blogContainer.appendChild(card);
  });
}

async function addBlog() {
  const imageUrl = document.getElementById("imageUrl").value;
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;

  if (!title || !description) return alert("Please fill all fields");

  try {
    await axios.post(API, { imageUrl, title, description });
    fetchBlogs();
    clearForm();
  } catch (err) {
    console.error("Error adding blog", err);
  }
}

function clearForm() {
  document.getElementById("imageUrl").value = "";
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
}

async function deleteBlog(id) {
  try {
    await axios.delete(`${API}/${id}`);
    fetchBlogs();
  } catch (err) {
    console.error("Error deleting blog", err);
  }
}

async function editBlog(id) {
  const newTitle = prompt("Enter new title:");
  const newDesc = prompt("Enter new description:");

  if (!newTitle || !newDesc) return;

  try {
    await axios.put(`${API}/${id}`, {
      title: newTitle,
      description: newDesc,
      imageUrl: "https://picsum.photos/400" // keep or replace with original
    });
    fetchBlogs();
  } catch (err) {
    console.error("Error editing blog", err);
  }
}

// Fetch blogs on page load
fetchBlogs();