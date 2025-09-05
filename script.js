const apiUrl = "https://cat-fact.herokuapp.com/facts";
listJoke();

const button = document.getElementById("btn");
const setup = document.getElementById("setup");
const punchline = document.getElementById("punchline");
const statusText = document.getElementById("status");

button.addEventListener("click", waitJoke);

async function listJoke() {
    const res = await fetch(apiUrl)
    const result = await res.json();
    renderJoke(result);
}

function waitJoke(){
    setup.innerHTML = "";
    punchline.innerHTML = "";
    statusText.textContent = "Loading";
    listJoke();
}

function renderJoke(data){
    setup.textContent = data.setup;
    punchline.textContent = data.punchline;
    statusText.innerHTML = "";
}


