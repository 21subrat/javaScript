let form = document.querySelector("form")
let username = document.getElementById("name")
let role = document.getElementById("role")
let bio = document.getElementById("bio")
let photo = document.getElementById("photo")

const userManager = {
    users: [],
    init: function () {
        form.addEventListener("submit", this.submitUser.bind(this))
    },
    submitUser: function (e) {
        e.preventDefault()
        this.addUser()
    },
    addUser: function () {
        this.users.push({
            username: username.value,
            role: role.value,
            bio: bio.value,
            photo: photo.value
        })

        form.reset()
        this.renderUI()

    },
    renderUI: function () {
        document.querySelector(".users").innerHTML = "";
        this.users.forEach(function (user,index) {
            const card = document.createElement("div")
            card.className = card.className = `
            bg-[#252525] border border-[#414141]
            rounded-2xl p-7 text-center
            hover:bg-[#2d2d2d] hover:-translate-y-1
            transition duration-300
        `;

            const img = document.createElement("img");

            img.src = user.photo;
            img.alt = user.username;

            img.className = `
            w-28 h-28 rounded-full object-cover
            border-4 border-[#555555]
            mx-auto mb-5
        `;

            // Create username
            const name = document.createElement("h2");

            name.textContent = user.username;

            name.className = "text-xl font-bold mb-2";

            // Create role
            const role = document.createElement("h4");

            role.textContent = user.role;

            role.className =
                "text-purple-400 text-sm font-semibold mb-4";

            // Create bio
            const bio = document.createElement("p");

            bio.textContent = user.bio;

            bio.className =
                "text-gray-300 text-sm leading-6";

            const deleteBtn = document.createElement("button");

            deleteBtn.textContent = "Delete";

            deleteBtn.className = `
                mt-3 px-5 py-1.5
                text-sm font-medium
                text-red-400
                border border-red-500/30
                rounded-lg
                hover:bg-red-500
                hover:text-white
                hover:border-red-500
                transition-all duration-300
                cursor-pointer
            `;

            deleteBtn.addEventListener("click", function () {
            userManager.removeUser(index);
        });

            // Append elements inside card
            card.appendChild(img);
            card.appendChild(name);
            card.appendChild(role);
            card.appendChild(bio);
            card.appendChild(deleteBtn);

            // Append card inside users container
            document.querySelector(".users").appendChild(card);

        });

    },
    removeUser: function (index) {

        this.users = this.users.filter((user,i) => i !== index);
        this.renderUI();
        console.log(this.users);

    },
}

userManager.init()