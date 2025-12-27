import sqlite3
import os

# Path to the database file
# Assuming this script is in backend/scripts/
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(BASE_DIR, 'instance', 'nolofication.db')

def migrate():
    print(f"Migrating database at {DB_PATH}")
    if not os.path.exists(DB_PATH):
        print("Database file not found!")
        return

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    try:
        # Add url to sites table
        print("Adding url to sites table...")
        cursor.execute("ALTER TABLE sites ADD COLUMN url VARCHAR(500)")
        print("Success.")
    except sqlite3.OperationalError as e:
        print(f"Skipped (maybe already exists): {e}")

    try:
        # Add target_url to notifications table
        print("Adding target_url to notifications table...")
        cursor.execute("ALTER TABLE notifications ADD COLUMN target_url VARCHAR(500)")
        print("Success.")
    except sqlite3.OperationalError as e:
        print(f"Skipped (maybe already exists): {e}")

    try:
        # Add target_url to pending_notifications table
        print("Adding target_url to pending_notifications table...")
        cursor.execute("ALTER TABLE pending_notifications ADD COLUMN target_url VARCHAR(500)")
        print("Success.")
    except sqlite3.OperationalError as e:
        print(f"Skipped (maybe already exists): {e}")
        
    conn.commit()
    conn.close()
    print("Migration complete.")

if __name__ == '__main__':
    migrate()
