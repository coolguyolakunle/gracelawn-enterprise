from flask import Blueprint, jsonify
from app.models import get_content, get_gallery
from app.blueprints.admin import submit_contact

api = Blueprint('api', __name__)

CONTENT_FIELDS = ['hero_title', 'hero_subtitle', 'hero_tagline', 'hero_image', 'about_intro',
                  'phone', 'email', 'address', 'facebook', 'instagram', 'whatsapp', 'tiktok']
GALLERY_FIELDS = ['id', 'image_url', 'media_type', 'label', 'category', 'caption']


@api.route('/content')
def content():
    c = get_content()
    return jsonify({f: getattr(c, f) for f in CONTENT_FIELDS})


@api.route('/gallery')
def gallery():
    return jsonify([{f: getattr(i, f) for f in GALLERY_FIELDS} for i in get_gallery()])


api.add_url_rule('/contact', view_func=submit_contact, methods=['POST'])
