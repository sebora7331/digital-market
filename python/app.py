from pathlib import Path
from flask import Flask, render_template, send_from_directory

BASE_DIR = Path(__file__).resolve().parent.parent

app = Flask(
    __name__,
    template_folder=str(BASE_DIR / "templates"),
    static_folder=str(BASE_DIR / "css"),
    static_url_path="/css"
)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/catalog")
def catalog():
    import json
    data = (BASE_DIR / "python" / "products.json").read_text(encoding="utf-8")
    return render_template("catalog.html", products=json.loads(data))

@app.route("/img/<path:filename>")
def images(filename):
    return send_from_directory(BASE_DIR / "img", filename)

if __name__ == "__main__":
    app.run(debug=True)
