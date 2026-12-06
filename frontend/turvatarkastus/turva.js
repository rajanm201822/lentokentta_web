const laitonLista = ["aseet", "räjähteet", "huumeet"];
let matkalaukku = [];
let lukittu = false;


const matkustaja = localStorage.getItem("matkustaja");

const lomake = document.getElementById("tavaralomake");
const input = document.getElementById("tavarainput");
const lista = document.getElementById("tavaralista");
const tyhja = document.getElementById("tyhja");
const tarkastaNappi = document.getElementById("tarkastanappi");
const tulos = document.getElementById("tulos");
const jatkaLinkki = document.getElementById("jatkalinkki");
const kielletytLista = document.getElementById("kielletytlista");

laitonLista.forEach((esine) => {
    const li = document.createElement("li");
    li.textContent = esine;
    kielletytLista.appendChild(li);
});

async function paivitaSecurity(security) {
    try {
        const vastaus = await fetch(
            `http://127.0.0.1:3000/security/${encodeURIComponent(matkustaja)}/${security}`
        );
        const data = await vastaus.json();
        console.log("Tietokanta päivitetty:", data);
    } catch (virhe) {
        console.error("Tietokannan päivitys epäonnistui:", virhe);
    }
}

function piirraLista() {
    lista.innerHTML = "";
    tyhja.hidden = matkalaukku.length > 0;

    matkalaukku.forEach((tavara, index) => {
        const li = document.createElement("li");
        li.textContent = tavara;

        const poista = document.createElement("button");
        poista.textContent = "✕";
        poista.disabled = lukittu;
        poista.addEventListener("click", () => {
            matkalaukku.splice(index, 1);
            piirraLista();
        });

        li.appendChild(poista);
        lista.appendChild(li);
    });

    paivitaTila();
}

function paivitaTila() {
    if (lukittu) return;

    const onLaiton = matkalaukku.some((t) => laitonLista.includes(t));

    // Tarkasta-nappi toimii vain, kun laittomia esineitä ei ole
    tarkastaNappi.disabled = onLaiton;

    if (!onLaiton) {
        tulos.textContent = "";
        tulos.className = "";
    }
}

function lukitse() {
    lukittu = true;
    input.disabled = true;
    tarkastaNappi.disabled = true;
    lomake.querySelector("button").disabled = true;
}


lomake.addEventListener("submit", (e) => {
    e.preventDefault();
    if (lukittu) return;

    const tavara = input.value.trim().toLowerCase();
    if (tavara === "") return;

    matkalaukku.push(tavara);
    input.value = "";
    input.focus();


    piirraLista();

    if (laitonLista.includes(tavara)) {
        tulos.textContent = `"${tavara}" ei ole sallittua, et pääse!`;
        tulos.className = "virhe";
        paivitaSecurity(0);
    }
});

tarkastaNappi.addEventListener("click", () => {
    if (lukittu) return;

    if (matkalaukku.length === 0) {
        tulos.textContent = "Lisää ensin tavaroita matkalaukkuun.";
        tulos.className = "";
        return;
    }

    lukitse();
    tulos.textContent = "Matkalaukkusi on hyvä. Voit jatkaa!";
    tulos.className = "ok";
    jatkaLinkki.hidden = false;
    paivitaSecurity(1);
    piirraLista();
});

piirraLista();