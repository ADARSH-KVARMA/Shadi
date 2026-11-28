"""पंकज संग काजल — शादी का निमंत्रण (Flask)
Local:  pip install -r requirements.txt && python app.py
Vercel: vercel.json के साथ सीधे deploy करें (README देखें)
"""
from flask import Flask, render_template

app = Flask(__name__)

VENUE = "घमापुर बाई का बगीचा सामुदायिक भवन, पेट्रोल पंप के सामने, जबलपुर"

# Google Maps के लिंक
MAPS = {
    "haldi": "https://maps.app.goo.gl/gaQwdrkw3CvBDP4S8",
    "sagai": "https://maps.app.goo.gl/pGUVk59d8NzNsCeM6",
    "baraat": "https://maps.app.goo.gl/pGUVk59d8NzNsCeM6",
}
MAPS["main"] = MAPS["baraat"]  # "स्थान" वाले बटन का लिंक

# s / e = कैलेंडर (.ics) के लिए शुरू / ख़त्म का समय
EVENTS = [
    {"ic": "🌼", "n": "हल्दी भोज", "d": "शनिवार, 5 दिसंबर 2026",
     "t": "दोपहर 12:00 से 3:00 बजे तक",
     "p": "स्टेप इन रेस्टोरेंट, होटल मिडटाउन के पीछे, एसबीआई चौक, यवतमाल - 445001",
     "dc": "पीले वस्त्र पहनें", "s": "20261205T120000", "e": "20261205T150000",
     "map": MAPS["haldi"]},
    {"ic": "💍", "n": "सगाई", "d": "सोमवार, 7 दिसंबर 2026",
     "t": "दोपहर 12:00 बजे", "p": VENUE,
     "dc": "पारंपरिक", "s": "20261207T120000", "e": "20261207T150000",
     "map": MAPS["sagai"]},
    {"ic": "🔥", "n": "बारात एवं फेरे", "d": "सोमवार, 7 दिसंबर 2026",
     "t": "बारात शाम 7:00 बजे · फेरे एवं कन्यादान रात्रि शुभ बेला", "p": VENUE,
     "dc": "उत्सवी", "s": "20261207T190000", "e": "20261207T235900",
     "map": MAPS["baraat"]},
]


@app.route("/")
def home():
    return render_template("index.html", events=EVENTS, maps=MAPS)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
