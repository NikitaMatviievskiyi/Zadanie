function pokazID() {
    const opis = document.getElementById("opis");
    opis.textContent = "Kliknięto element o id: " + this.id;
}

document.getElementById("przycisk").addEventListener("click", pokazID);
document.getElementById("elementDiv").addEventListener("click", pokazID);
document.getElementById("elementSpan").addEventListener("click", pokazID);
