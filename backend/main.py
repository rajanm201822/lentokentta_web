from flask import Flask,request,jsonify
from flask_cors import CORS
from tietokanta import luo_yhteys, lipun_update, sijainnin_paivitys, lentokentta, turvatarkastus_haku, turvatarkastus_update
app = Flask(__name__)
CORS(app)


@app.route('/security/<matkustaja>')
def hae_security(matkustaja):
    yhteys = luo_yhteys()
    tulos = turvatarkastus_haku(yhteys, matkustaja)
    yhteys.close()
    if not tulos:
        return {"virhe": "pelaajaa ei löytynyt"}, 404
    return {"nimi": matkustaja, "security": tulos[0]}


@app.route('/security/<matkustaja>/<int:arvo>')
def security(matkustaja, arvo):
    if arvo not in (0, 1):
        return {"virhe": "arvon pitää olla 0 tai 1"}, 400

    yhteys = luo_yhteys()
    turvatarkastus_update(yhteys, matkustaja, arvo)
    yhteys.close()
    return {"nimi": matkustaja, "security": arvo}

@app.route('/ticket/<matkustaja>/<int:arvo>')
def ticket(matkustaja, arvo):
    if arvo not in (0, 1):
        return {"virhe": "arvon pitää olla 0 tai 1"}, 400

    yhteys = luo_yhteys()
    lipun_update(yhteys, matkustaja, arvo)
    yhteys.close()
    return {"nimi": matkustaja, "has_ticket": arvo}

@app.route('/lentokentta',methods=['POST'])
def hae_kentta():
    data = request.get_json()
    hakusana= data.get("kentta")
    matkustaja= data.get("username")
    tulos=lentokentta(hakusana)
    if not tulos:
        return jsonify(None)
    if matkustaja:
        sijainnin_paivitys(tulos[0],matkustaja)

    return jsonify({
        "ident": tulos[0],
        "name": tulos[1],
        "latitude_deg": tulos[2],
        "longitude_deg":tulos[3]


    })



if __name__ == '__main__':
    app.run(use_reloader=True, host='127.0.0.1', port=3000)


