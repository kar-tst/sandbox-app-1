import requests
from flask import Flask

app = Flask(__name__)


@app.get("/")
def index():
    return {"message": "Hello, World", "requests_version": requests.__version__}
