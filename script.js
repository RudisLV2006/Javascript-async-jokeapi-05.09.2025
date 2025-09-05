const apiUrl = "https://official-joke-api.appspot.com/random_joke";

const button = document.getElementById("btn");
const setup = document.getElementById("setup");
const punchline = document.getElementById("punchline");
const status = document.getElementById("status");


button.addEventListener("click", listJoke);

async function listJoke() {
    const res = await fetch(apiUrl)
    const result = await res.json();
    renderJoke(result);
}

function renderJoke(data){
    setup.textContent = data.setup;
    punchline.textContent = data.punchline;
}


