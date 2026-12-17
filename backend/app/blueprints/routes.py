import os
from flask import Blueprint, redirect, url_for

main = Blueprint('main', __name__)


# The public pages live on Netlify now. "View website" links in the admin land here.
@main.route('/')
def index():
    if os.getenv('FLASK_ENV') == 'development':
        destination = os.getenv('LOCAL_FRONTEND_URL', 'http://localhost:8888')
    else:
        destination = os.getenv('FRONTEND_URL')
    return redirect(destination or url_for('admin.dashboard'))
