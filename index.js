async function getPosts() {
    try{
        const url = `https://blog-api-t6u0.onrender.com/posts`
        const option = {
            method: "GET",
            headers: {
            "Content-Type" : "application/json"
            }
        }

        const response = await fetch(url,option)
        const data = await response.json()
        return data
    }catch(err){
        console.log(err);
    }
}

getPosts()

async function getPostId(ID) {
    try{
        const url = `https://blog-api-t6u0.onrender.com/posts/${ID}`
        const option = {
            method: "GET",
            headers: {
            "Content-Type" : "application/json"
            }
        }
        const response = await fetch(url,option)
        const data = await response.json()
        return data
    }catch(err){
  console.log(err)
    }
}

getPostId(4)

async function getPostComments(ID) {
    try{
        const url = `https://blog-api-t6u0.onrender.com/posts/${ID}?_embed=comments`
        const option = {
            method: "GET",
            headers: {
            "Content-Type" : "application/json"
            }
        }
        const response = await fetch(url,option)
        const data = await response.json()
        return data
    }catch(err){
        console.log(err);
    }
}

getPostComments(7)

async function deletePost(ID) {
    try{
        const url = `https://blog-api-t6u0.onrender.com/posts/${ID}`
        const option = {
            method: "DELETE",
            headers: {
            "Content-Type" : "application/json"
            }
        }
        const response = await fetch(url,option)
        const data = await response.json()
        return data
    }catch(err){
        console.log(err);
    }
}
// deletePost(9)


async function createPost(newPost) {
    try{
        const url = `https://blog-api-t6u0.onrender.com/posts`
        const option = {
            method: "POST",
            headers: {
            "Content-Type" : "application/json"
            },
            body: JSON.stringify(newPost)
        }
        const response = await fetch(url,option)
        const data = await response.json()
        return data
    }catch(err){
        console.log(err);
    }
}

const newForm = {
    ad: "Kertenkele",
    soyad: "Sürünenov"
}

// createPost(newForm)

async function updatePost(ID,newPost2) {
    try{
        const url = `https://blog-api-t6u0.onrender.com/posts/${ID}`
        const option = {
            method: "PUT",
            headers: {
            "Content-Type" : "application/json"
            },
            body: JSON.stringify(newPost2)
        }
        const response = await fetch(url,option)
        const data = await response.json()
        return data
    }catch(err){
        console.log(err);
    }
}

const newForm2 = {
    ad: "telebe",
    soyad:"Sürünenov"
}

// updatePost(1,newForm2)

const postInput = document.querySelector("#postInput");
const postBody = document.querySelector("#postBody")
const addPost = document.querySelector("#addPost");
const editModal = document.querySelector("#editModal")
const closeModal = document.querySelector("#closeModal")
const editTitle = document.querySelector("#editTitle")
const editBody = document.querySelector("#editBody")
const saveEdit = document.querySelector("#saveEdit")

let currentEditId = null;

function openEditModal(ID,title,body){
    editModal.style.display = "block";
   currentEditId = ID;
   editTitle.value = title;
   editBody.value = body;
}

function closeEditModal(){
    editModal.style.display = "none"; // modalı bağla
}


async function saveEditModal(){
    await updatePost(currentEditId, {
        title: editTitle.value.trim(),
        body: editBody.value.trim()
    })
    closeEditModal()
    renderPost()
}

closeModal.addEventListener("click", closeEditModal);
saveEdit.addEventListener("click", saveEditModal);



addPost.addEventListener('click', function(){
   const newPost = {
    title: postInput.value,
    body: postBody.value
   }

   createPost(newPost)
   renderPost()

    postInput.value = ""
    postBody.value= ""
})

async function removePost(ID){
    await deletePost(ID)
    renderPost()
}

async function renderPost(){
   const posts = await getPosts()
   const postsContainer = document.querySelector(".post-container");
   postsContainer.innerHTML = posts.reverse().map(post=> `
       <div class="post">
            <h2 class="post-title">${post.title}</h2>
            <p class="post-body">${post.body}</p>
            <button class="deletePost" onClick="removePost(${post.id})">Delete</button>
            <button class="editPost" onClick="openEditModal(${post.id}, '${post.title}', '${post.body}')">Edit</button>
        </div>
    `).join("");
}

renderPost()


