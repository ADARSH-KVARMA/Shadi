# Wedding invite server — run:  pip install flask && python app.py
# Folder structure:  app.py | index.html | song.mp3  (same folder)
from flask import Flask, send_from_directory
import os

BASE = os.path.dirname(os.path.abspath(__file__))
app = Flask(__name__)

@app.route("/")
def home():
    return send_from_directory(BASE, "index.html")

@app.route("/song.mp3")
def song():
    return send_from_directory(BASE, "song.mp3", conditional=True)  # range requests for mobile audio

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)  # phone se: http://<laptop-ip>:5000
