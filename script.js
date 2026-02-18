function toggleMenu() {
    var nav = document.getElementById("nav");
    if (nav.style.display === "flex") {
        nav.style.display = "none";
    } else {
        nav.style.display = "flex";
    }
}

function showMessage() {
    document.getElementById("success-message").innerText =
        "Messaggio inviato con successo!";
    return false; 
}
