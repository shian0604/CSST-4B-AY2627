# CSST-4B-AY2627

Computer Vision Lab Activities Summary

This project is a Flask web app for exploring seven computer-vision lab activities. It includes a hanging-card carousel, interactive lab workspaces, image-processing demos, and downloadable lab reports.

## Project contents

- `app.py` — Flask entry point, page routes, and the Lab 05 eigenfaces API.
- `template/` — Main portfolio page and reusable lab activity workspace.
- `static/js/` — Carousel and workspace logic, shared computer-vision utilities, and the seven lab modules.
- `static/style.css` — Main interface and activity workspace styling.
- `static/assets/` — Interface icons, botanical decorations, and mascot artwork.
- `static/reports/` — Downloadable DOCX lab reports.
- `static/data/lfw_eigenfaces.json` — Cached Lab 05 eigenfaces data used by the API.
- `requirements.txt` — Pinned Python dependencies.

## Requirements

- Python 3.13 (tested with Python 3.13.7)
- pip
- A modern web browser
- Internet access to load Bootstrap 5.3.3 from its CDN

The Python dependencies are listed and pinned in `requirements.txt`. They include Flask, NumPy, OpenCV, Pillow, scikit-learn, SciPy, and python-docx, plus their supporting packages. No Node.js or separate JavaScript package installation is required.

## Run locally

From PowerShell:

```powershell
git clone https://github.com/shian0604/CSST-4B-AY2627.git
cd CSST-4B-AY2627
py -3.13 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
python app.py
```

Open [http://127.0.0.1:5000](http://127.0.0.1:5000) in a browser. Stop the Flask server with `Ctrl+C`; leave the virtual environment with `deactivate`.

On macOS or Linux, create and activate the environment with:

```sh
python3.13 -m venv .venv
source .venv/bin/activate
```

Then run the same `pip install` and `python app.py` commands.

## Data note

The Lab 05 eigenfaces response is included as a local JSON cache, so the app can serve it without downloading the LFW dataset. If that cache is removed, the API fetches the dataset through scikit-learn and needs internet access.
