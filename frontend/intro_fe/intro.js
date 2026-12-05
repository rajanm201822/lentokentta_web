function tallenna(arvo) {
    const nimi = localStorage.getItem("screen_name");
    fetch("http://127.0.0.1:3000/ticket/" + nimi + "/" + arvo)
        .then(vastaus => vastaus.json())
        .then(data => console.log(data))
        .catch(virhe => console.log("Virhe:", virhe));
}

function intro() {
    document.getElementById("vastaus").textContent = "Sinulla on lippu! Pääset jatkamaan peliä.";
    document.getElementById("jatkalinkki").hidden = false;
    tallenna(1);
}

function eiLippua() {
    document.getElementById("vastaus").textContent = "Ei ole lippua! Et voi jatkaa peliä.";
    document.getElementById("jatkalinkki").hidden = true;
    tallenna(0);
}
