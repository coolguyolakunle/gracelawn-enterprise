import os
from flask import Blueprint, redirect, url_for

main = Blueprint('main', __name__)


# The public pages live on Netlify now. "View website" links in the admin land here.
@main.route('/')
def index():
    return redirect(os.getenv('FRONTEND_URL') or url_for('admin.dashboard'))
