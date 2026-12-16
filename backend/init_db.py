from app import create_app, db
from app.models import AdminUser
import os

print("🔧 Initializing database...")

app = create_app()

with app.app_context():
    print("📊 Creating tables...")
    db.create_all()
    
    admin = AdminUser.query.first()
    
    if not admin:
        admin_username = os.getenv('ADMIN_USERNAME', 'admin')
        admin_password = os.getenv('ADMIN_PASSWORD')
        
        if admin_password:
            print(f"👤 Creating admin user: {admin_username}")
            admin = AdminUser(username=admin_username)
            admin.set_password(admin_password)
            db.session.add(admin)
            db.session.commit()
            print(f"✅ Admin user created!")
        else:
            print("❌ ADMIN_PASSWORD not set!")
    else:
        print(f"✅ Admin exists: {admin.username}")

print("🎉 Done!")