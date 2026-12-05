"use strict";

function Ruuma() {
    const username = localStorage.getItem("username");
    let laukku = 0;

    const kysymys1 = document.getElementById("kysymys1");
    const kysymys2 = document.getElementById("kysymys2");
    const kysymys3 = document.getElementById("kysymys3");
    const teksti = document.getElementById("teksti");
    const jatka = document.getElementById("jatka");

    document.getElementById("joo").addEventListener("click", () => {
        kysymys1.hidden = true;
        kysymys2.hidden = false;
    });

    document.getElementById("ei").addEventListener("click",async () => {
        kysymys1.hidden = true;
        jatka.hidden = false;
        document.getElementById("teksti").innerHTML = "Matkatavaraa ei laitettu ruumaan, voit jatkaa."

        await fetch("http://127.0.0.1:3000/luggage", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({username: username, luggage: 0})
            });
    });

    document.getElementById("syötä_määrä").addEventListener("click", () => {
        const maara = parseInt(document.getElementById("laukun_määrä").value);
        document.getElementById(("laukun_määrä")).value = "";

        if (maara >= 1 && maara <= 10) {
            laukku = maara;
            teksti.innerHTML = ""
            kysymys2.hidden = true;
            kysymys3.hidden = false;
            document.getElementById("laukku").innerHTML = `Laukku: ${laukku}`;
        } else {
            document.getElementById("teksti").innerHTML = `Anna sopiva laukun määrä.`;
        }
    });

    document.getElementById("syötä_paino").addEventListener("click", async () => {
        const paino = parseInt(document.getElementById("laukun_paino").value);
        document.getElementById("laukun_paino").value = "";

        if (paino >= 1 && paino <= 23) {
            kysymys3.hidden = true;
            jatka.hidden = false;
            document.getElementById("paino").innerHTML = `Paino: ${paino}`;
            document.getElementById("teksti").innerHTML = `Matkatavarat on laitettu ruumaan. Voit jatkaa.`;

            await fetch("http://127.0.0.1:3000/luggage", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({username: username, luggage: laukku})
            });
        } else {
            document.getElementById("teksti").innerHTML = `Anna sopiva laukun painon määrä.`;
        }
    });

    jatka.addEventListener("click", () => {
        window.location.href = "../turvatarkastus/turvatarkastus.html";
    })
}

Ruuma()

