from flask import Flask
from flask_pymongo import PyMongo
from flask_cors import CORS
from flask_restx import Api
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)

# Configuration
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret-key")
app.config["MONGO_URI"] = os.getenv("MONGODB_URI", "mongodb://localhost:27017/livesitter")

# Initialize extensions
mongo = PyMongo(app)
CORS(app, origins=["http://localhost:3000"])

# Initialize API
api = Api(
    app,
    version='1.0',
    title='Livesitter API',
    description='API for managing livestream overlays',
    doc='/docs/'
)

# Import and register routes after app initialization
def register_routes():
    from routes.overlays import create_overlay_api
    overlay_api = create_overlay_api(mongo)
    api.add_namespace(overlay_api, path='/api/overlays')

    from routes.stream import create_stream_api
    stream_api = create_stream_api()
    api.add_namespace(stream_api, path='/api/stream')

# Register routes
register_routes()

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)