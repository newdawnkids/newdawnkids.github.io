import os

def build():
    os.makedirs("site", exist_ok=True)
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
    print("Built site/sitemap.xml and site/robots.txt")

if __name__ == "__main__":
    build()
