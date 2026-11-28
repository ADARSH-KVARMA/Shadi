# पंकज संग काजल — शादी का निमंत्रण (Flask)

```
app.py              Flask app (कार्यक्रम और Maps लिंक यहीं बदलें)
templates/index.html
static/css/style.css
static/js/main.js
static/images/      photo1-3.jpg
static/audio/       song.mp3  <- आपको रखना है
vercel.json  requirements.txt
```

## Local चलाना
    pip install -r requirements.txt
    python app.py        # http://localhost:5000  (phone: http://<laptop-IP>:5000)

## Vercel पर deploy
1. `static/audio/song.mp3` रखें (4 MB से कम, वरना Vercel function पर लोड नहीं होगा).
2. Vercel CLI: `npm i -g vercel` → इस फ़ोल्डर में `vercel` → `vercel --prod`
   (या GitHub पर push करके vercel.com में Import करें).

## बदलाव
- समय/जगह/ड्रेस कोड/Maps लिंक: `app.py` में `EVENTS` और `MAPS`
- फ़ोटो बदलने के लिए `static/images/` में वही नाम रखें
