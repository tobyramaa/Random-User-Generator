const button = document.getElementById("getUser");
const container = document.getElementById("userContainer");
const statusText = document.getElementById("status");

const toggle = document.getElementById("darkModeToggle");
const html = document.documentElement;
const dot = document.querySelector(".dot");


async function getUser() {
    statusText.textContent = "Loading...";
    container.innerHTML = "";

    const timeout = setTimeout(() => {
        statusText.textContent = "Request took too long. Try again"
    }, 5000);

    try {
        const response = await fetch("https://randomuser.me/api/");
        if (!response.ok) throw new Error("Failed to fetch user");

        const data = await response.json();
        const user = data.results[0];

        clearTimeout(timeout);

        statusText.textContent = "";

        container.innerHTML = `
            <div class="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg text-center transform transition duration-500 opacity-0 scale-95">
                <img src="${user.picture.large}" class="w-24 h-24 rounded-full mx-auto mb-4">
                <h2 class="text-lg font-semibold text-gray-800 dark:text-white">
                    ${user.name.first} ${user.name.last}
                </h2>
                <p class="text-gray-500 dark:text-gray-300">
                    ${user.location.country}
                </p>
            </div>
        `;

        const card = container.firstElementChild;
        setTimeout(() => {
            card.classList.remove("opacity-0", "scale-95");
            card.classList.add("opacity-100", "scale-100");
        }, 50);

    } catch (error) {
        clearTimeout(timeout);
        statusText.textContent = "Error fetching user. Try again";
    }
}

toggle.addEventListener("change", () => {
    html.classList.toggle("dark");

    if (toggle.checked) {
        dot.classList.add("translate-x-4");
    } else {
        dot.classList.remove("translate-x-4");
    }
});

document.addEventListener("keydown", (e) => {
if(e.key === "Enter"){
getUser();
}
});

button.addEventListener("click", getUser);