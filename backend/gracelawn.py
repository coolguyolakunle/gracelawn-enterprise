from app import create_app, db
from dotenv import load_dotenv
import os

load_dotenv()

app = create_app()

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    # Only enable debug in development, never in production
    debug_mode = os.getenv('FLASK_ENV') == 'development'
    app.run(debug=debug_mode)