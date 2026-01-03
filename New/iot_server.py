from flask import Flask, jsonify
from flask_cors import CORS
import serial, json, threading, time

app = Flask(__name__)
CORS(app)

arduino = serial.Serial('COM3', 9600, timeout=1)
time.sleep(3)

latest = None

def read_serial():
    global latest
    while True:
        try:
            line = arduino.readline().decode(errors="ignore").strip()
            if line.startswith("{"):
                latest = json.loads(line)
                print("SERIAL:", latest)
        except:
            pass

threading.Thread(target=read_serial, daemon=True).start()

@app.route("/api/iot")
def api_iot():
    if latest is None:
        return jsonify({"status": "waiting"})
    return jsonify(latest)

@app.route("/")
def home():
    return "IoT Server Running"

if __name__ == "__main__":
    app.run(port=5000)
