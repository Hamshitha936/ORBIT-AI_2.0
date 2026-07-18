import sqlite3
conn = sqlite3.connect('orbit_ai.db')
cur = conn.cursor()
tables = cur.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()
for t in tables:
    print(f"--- {t[0]} ---")
    cols = cur.execute(f"PRAGMA table_info({t[0]})").fetchall()
    for c in cols:
        print(c[1])
conn.close()
