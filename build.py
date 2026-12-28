import os

def ensure_seo_files():
    os.makedirs("site", exist_ok=True)
    required = ["index.html", "styles.css", "app.js", "gen.js", "printables.js"]
    for fname in required:
        path = os.path.join("site", fname)
        if not os.path.exists(path):
            raise FileNotFoundError(f"Missing required site file: {path}")

    sitemap = '''<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://newdawnkids.github.io/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
'''
    robots = '''User-agent: *
Allow: /
Sitemap: https://newdawnkids.github.io/sitemap.xml
'''
    with open("site/sitemap.xml", "w", encoding="utf-8") as f:
        f.write(sitemap)
    with open("site/robots.txt", "w", encoding="utf-8") as f:
        f.write(robots)
    print("SEO files and site assets verified.")

if __name__ == "__main__":
    ensure_seo_files()
