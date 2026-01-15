function createToast() {
    const text = document.getElementById("toastText").value;
    const color = document.getElementById("toastColor").value;

    const toast = {
        text: text,
        color: color,
        time: new Date().toISOString()
    };

    // показати на сторінці
    const div = document.createElement("div");
    div.className = "toast";
    div.style.backgroundColor = color;
    div.innerText = text;
    document.getElementById("toastContainer").appendChild(div);

    // відправити на сервер
    saveToast(toast);
}

function saveToast(toast) {
    fetch("save.php", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(toast)
    });
}
