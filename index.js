const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

let main = document.getElementsByTagName("main")[0]

function run() {
    let html = ""
    for (let i = 0; i < posts.length; i++) {
        html += 
        `
            <section id="user-info">
                <img class="avatar" id="post-avatar" src="${posts[i].avatar}" alt="Profile Picture">
                <div id="remove-flex">
                    <p id="name">${posts[i].name}</p>
                    <p id="location">${posts[i].location}</p>
                </div>
            </section>
                    
            <img id="post-img" src="${posts[i].post}">
                    
            <section id="bottom-sect">
                <div class="flex">
                    <button onclick="increaseLikes(${i})">
                        <img class="icon" src="images/icon-heart.png">
                    </button>
                    <img class="icon" src="images/icon-comment.png">
                    <img class="icon" src="images/icon-dm.png">
                </div>
                <p id="likes">${posts[i].likes} likes</p>
                <p id="comment"><strong>${posts[i].username}</strong> ${posts[i].comment}</p>
            </section>
        `
    }
    main.innerHTML = html
}

function increaseLikes(post) {
    posts[post].likes ++
    run()
}

run()