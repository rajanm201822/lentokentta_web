"use strict";

async function Ruuma() {
    const username = document.getElementById("username").value;
    const matkatavarat = prompt("Tuleeko ruumaan matkatavaroita (y/n)?: ");

    if (matkatavarat === "y") {
        const laukku = parseInt(prompt("Anna laukun määrä (vähintään yksi):"));
        const paino = parseFloat(prompt("Anna laukun paino kilogrammoina (1-23 kg on raja):"));

        if (laukku >= 1 && laukku <= 10 && paino >= 1 && paino <= 23) {
            document.getElementById("laukku").innerHTML = `Laukku: ${laukku}`;
            document.getElementById("paino").innerHTML = `Paino: ${paino}`;
            document.getElementById("teksti").innerHTML = `Matkatavarat on laitettu ruumaan.`;

            await fetch("http://127.0.0.1:3000/luggage", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({username: username, luggage: laukku})
            });
        } else {
            document.getElementById("teksti").innerHTML = `Anna laukulle sopiva määrä tai paino.`;
        }
    }

    if (matkatavarat === "n") {
        document.getElementById("teksti").innerHTML = "Matkatavarat ei laitettu ruumaan.";

         await fetch("http://127.0.0.1:3000/luggage", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({username: username, luggage: 0})
            });
    }
}

Ruuma.call()

