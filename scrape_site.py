import os
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin

urls = [
    "https://stefansecker.com",
    "https://stefansecker.com/blog",
    "https://www.stefansecker.com/growth-hacks",
    "https://stefansecker.com/case-studies",
    "https://stefansecker.com/about",
    "https://stefansecker.com/contact",
    "https://www.stefansecker.com/blog/how-to-build-a-viral-growth-loop-in-a-non-viral-b2b-saas",
    "https://www.stefansecker.com/blog/9-lessons-from-growing-paid-search-for-saas-by-10x-in-3-years",
    "https://www.stefansecker.com/blog/semrush-ai-toolkit-review",
    "https://www.stefansecker.com/case-studies/implementing-a-viral-growth-loop",
    "https://www.stefansecker.com/case-studies/programmatic-seo-b2b-saas",
    "https://www.stefansecker.com/case-studies/breaking-through-a-growth-plateau-saas"
]

os.makedirs("cloned_site/content", exist_ok=True)
os.makedirs("cloned_site/images", exist_ok=True)

for url in urls:
    response = requests.get(url)
    soup = BeautifulSoup(response.text, 'html.parser')
    page_name = url.split("/")[-1] or "index"

    # Save Content
    with open(f"cloned_site/content/{page_name}.html", "w", encoding="utf-8") as f:
        f.write(str(soup.find('main') or soup.body))

    # Download Images
    for img in soup.find_all('img'):
        img_url = urljoin(url, img.get('src'))
        try:
            img_data = requests.get(img_url).content
            img_name = img_url.split("/")[-1].split("?")[0]
            with open(f"cloned_site/images/{img_name}", "wb") as f:
                f.write(img_data)
        except:
            continue
