import os
from urllib.parse import urlsplit
from flask import Flask, request
from flask_login import LoginManager
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
import cloudinary

db = SQLAlchemy()
login_manager = LoginManager()
migrate = Migrate()


def create_app():
    app = Flask(__name__)

    @app.after_request
    def allow_local_frontend(response):
        origin = request.headers.get('Origin')
        if origin:
            try:
                parsed_origin = urlsplit(origin)
            except ValueError:
                parsed_origin = None

            if (parsed_origin
                    and parsed_origin.scheme in {'http', 'https'}
                    and parsed_origin.hostname in {'localhost', '127.0.0.1', '::1'}):
                response.headers['Access-Control-Allow-Origin'] = origin
                response.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
                response.headers['Access-Control-Allow-Headers'] = 'Content-Type'
                response.headers.add('Vary', 'Origin')
        return response

    # ─── BASIC CONFIG ─────────────────────────────
    # SECRET_KEY must be set in .env file (no insecure fallback)
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')
    if not app.config['SECRET_KEY']:
        raise ValueError("SECRET_KEY environment variable must be set!")

    # ─── DATABASE (LOCAL + RAILWAY SUPPORT) ───────
    db_url = os.getenv("DATABASE_URL")

    if db_url:
        if db_url.startswith("postgres://"):
                db_url = db_url.replace("postgres://", "postgresql://", 1)
    else:
        db_url = "sqlite:///" + os.path.join(app.root_path, "data.db")

    app.config['SQLALCHEMY_DATABASE_URI'] = db_url
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    # ─── FILE UPLOAD (fallback only) ──────────────
    app.config['UPLOAD_FOLDER'] = os.path.join(app.root_path, 'static', 'uploads')
    app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024

    # ─── DEV SETTINGS ─────────────────────────────
    app.config['TEMPLATES_AUTO_RELOAD'] = True

    # ─── INIT EXTENSIONS ──────────────────────────
    db.init_app(app)
    login_manager.init_app(app)
    migrate.init_app(app, db)

    login_manager.login_view = 'admin.login'
    login_manager.login_message = 'Please log in to access the admin panel.'

    # ─── CLOUDINARY CONFIG (FIXED & SAFE) ─────────
    cloudinary.config(
        cloud_name=os.getenv('CLOUDINARY_CLOUD_NAME'),
        api_key=os.getenv('CLOUDINARY_API_KEY'),
        api_secret=os.getenv('CLOUDINARY_API_SECRET')
    )

    # ─── BLUEPRINTS ──────────────────────────────
    from app.blueprints.routes import main
    from app.blueprints.admin import admin
    from app.blueprints.api import api

    app.register_blueprint(main)
    app.register_blueprint(admin, url_prefix='/admin')
    app.register_blueprint(api, url_prefix='/api')

    # ─── CREATE FOLDERS (LOCAL FALLBACK ONLY) ────
    os.makedirs(os.path.join(app.config['UPLOAD_FOLDER'], 'gallery'), exist_ok=True)
    os.makedirs(os.path.join(app.config['UPLOAD_FOLDER'], 'hero'), exist_ok=True)

    # ─── CONTEXT PROCESSOR ───────────────────────
    @app.context_processor
    def inject_unread():
        from flask_login import current_user
        from app.models import Message

        if current_user.is_authenticated:
            unread = Message.query.filter_by(read=False).count()
            return {'unread_count': unread}

        return {'unread_count': 0}

    # ─── CREATE TABLES ───────────────────────────
    with app.app_context():
        db.create_all()

    return app
