let names = [];

document.querySelector("#addBtn").addEventListener("click", addName);

function addName() {
    const input = document.querySelector("#nameInput");
    const name = input.value.trim();

    if (name === "") return;

    names.push(name);

    // Sort alphabetically
    names.sort();

    const list = document.querySelector("#nameList");
    list.innerHTML = "";

    names.forEach(n => {
        const li = document.createElement("li");
        li.textContent = n;
        list.appendChild(li);
    });

    input.value = "";
}