from backend.tietokanta import matkalaukku_update, matkalaukun_haku
from tietokanta import luo_yhteys,pelaajan_tarkistus,pelaajan_lisays
from flask import Flask,request,jsonify
from flask_cors import CORS


app = Flask(__name__)
CORS(app)
@app.route('/register', methods=['POST'])
def register():
    data=request.get_json()
    matkustaja= data.get("username")

    yhteys=luo_yhteys()

    if pelaajan_tarkistus(yhteys,matkustaja):
         return jsonify({"error": "pelaaja on jo olemassa"})

    pelaajan_lisays(yhteys,matkustaja)
    return jsonify({"message": f"matkustaja {matkustaja} luotu"})


@app.route('/login', methods=['POST'])
def login():
    data=request.get_json()
    matkustaja= data.get("username")

    yhteys=luo_yhteys()

    if not pelaajan_tarkistus(yhteys,matkustaja):
         return jsonify({"error": "pelaaja ei löytynyt"})


    return jsonify({"message": f"Tervetuloa {matkustaja}  peliin"})

@app.route('/luggage', methods=['POST'])
def luggage():
    data = request.get_json()
    matkustaja = data.get("username")
    laukku_maara = data.get("luggage")
    yhteys = luo_yhteys()

    matkalaukku_update(yhteys, matkustaja, laukku_maara)

    return jsonify({"message": "Matkatavarat päivitetty tietokantaan.", "luggage": laukku_maara})

@app.route('/luggage_search', methods=['POST'])
def luggage_search():
    data = request.get_json()
    matkustaja = data.get("username")
    yhteys = luo_yhteys()

    tulos = matkalaukun_haku(yhteys, matkustaja)

    if tulos is None:
        return jsonify({"error": "Player not found"}), 404

    return jsonify({"luggage": tulos[0]})

if __name__ == '__main__':
    app.run(use_reloader=True, host='127.0.0.1', port=3000)

