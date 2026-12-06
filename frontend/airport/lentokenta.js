const world = Globe()(document.getElementById('maapallo'))
    .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-night.jpg')
    .backgroundImageUrl('https://unpkg.com/three-globe/example/img/night-sky.png')
    .pointLat('latitude_deg')
    .pointLng('longitude_deg')
    .pointColor(() => '#ffaa00')
    .pointAltitude(0.08)
    .pointRadius(0.6)
    .labelLat('latitude_deg')
    .labelLng('longitude_deg')
    .labelText(d => `${d.name} (${d.ident})`)
    .labelSize(1.5)
    .labelColor(() => '#ffffff')
    .labelAltitude(0.09)
    .ringLat('latitude_deg')
    .ringLng('longitude_deg')
    .ringColor(() => t => `rgba(255, 170, 0, ${1 - t})`)
    .ringMaxRadius(4)
    .ringPropagationSpeed(2)
    .ringRepeatPeriod(1200)
    .atmosphereColor('#3a86ff')
    .atmosphereAltitude(0.2);


world.controls().autoRotate = true
world.controls().autoRotateSpeed=0.7



const input = document.getElementById('kentta');
const nappi = document.getElementById('hae_nappi');
const jatkaLinkki=document.getElementById('jatka');

let nykyinenIcao =localStorage.getItem('icao') || 'EFHK';
haeKentta(nykyinenIcao)
async function haeKentta(hakusana) {
    const matkustaja = localStorage.getItem('username')
    const vastaus = await fetch('http://127.0.0.1:3000/lentokentta', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            kentta: hakusana,
            username: matkustaja
        })
    })
    const kentta = await vastaus.json();

    if (kentta && kentta.latitude_deg) {


        world.controls().autoRotate = false
        world.pointsData([kentta]);
        world.labelsData([kentta]);
        world.ringsData([kentta]);
        world.pointOfView({
        lat: kentta.latitude_deg,
        lng: kentta.longitude_deg,
        altitude: 1.5
    }, 1000);
    jatkaLinkki.style.display = 'inline-block'
    localStorage.setItem('icao', kentta.ident)
        }

    else {

        jatkaLinkki.style.display = 'none';
        input.value = '';
        input.placeholder = "Ei löytynyt lentokenttaa"
    }

        }

nappi.addEventListener('click', (e) => {
    const hakusana=input.value
    if(hakusana){
        haeKentta(hakusana)
    }
})
