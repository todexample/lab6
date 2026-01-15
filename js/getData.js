async function loadToasts() {
    const response = await fetch("toasts.json");
    const toasts = await response.json();

    const container = document.getElementById("toastContainer");
    container.innerHTML = "";

    toasts.forEach(t => {
        const div = document.createElement("div");
        div.className = "toast";
        div.style.backgroundColor = t.color;
        div.innerText = t.text;
        container.appendChild(div);
    });
}

// періодичне оновлення
setInterval(loadToasts, 5000);
loadToasts();