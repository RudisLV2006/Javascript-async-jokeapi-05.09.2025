const apiUrl = "https://official-joke-api.appspot.com/random_joke";

const button = document.getElementById("btn");
const setup = document.getElementById("setup");
const punchline = document.getElementById("punchline");
const status = document.getElementById("status");


button.addEventListener("click", async function(){
    try {
        const res = await fetch(apiUrl)
        const result = await res.json();
        renderJoke(result);
    } catch (error) {
        console.log(error.message);
    }
});

function renderJoke(data){
    setup.textContent = data.setup;
    punchline.textContent = data.punchline;
}


