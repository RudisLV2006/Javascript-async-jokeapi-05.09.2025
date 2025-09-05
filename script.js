const apiUrl = "https://randomuser.me/api/";
listData();

const button = document.getElementById("btn");
const setup = document.getElementById("name");
const punchline = document.getElementById("age");
const statusText = document.getElementById("status");

button.addEventListener("click", loading);

async function listData() {
    const res = await fetch(apiUrl)
    const result = await res.json();
    renderText(result);
}

function loading(){
    setup.innerHTML = "";
    punchline.innerHTML = "";
    statusText.textContent = "Loading";
    listData();
}

function renderText(data){
    setup.textContent = data.results[0].name.first;
    punchline.textContent = data.results[0].name.last;
    statusText.innerHTML = "";
}


