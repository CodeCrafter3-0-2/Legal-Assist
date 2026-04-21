import requests
from bs4 import BeautifulSoup
import json
import time

BASE_URL = "https://indiacode.nic.in/handle/123456789/"  # base may vary

headers = {
    "User-Agent": "Mozilla/5.0"
}

dataset = []

def clean_text(text):
    return " ".join(text.split())

def scrape_section(section_number):
    try:
        url = f"{BASE_URL}{section_number}"  # this may need adjustment
        response = requests.get(url, headers=headers, timeout=10)

        if response.status_code != 200:
            return None

        soup = BeautifulSoup(response.text, "html.parser")

        # Try extracting title
        title_tag = soup.find("h2") or soup.find("h1")
        title = clean_text(title_tag.text) if title_tag else f"IPC {section_number}"

        # Extract description
        content_div = soup.find("div", {"class": "content"}) or soup.find("div", {"class": "container"})
        description = clean_text(content_div.text) if content_div else "Not available"

        # Basic punishment extraction (optional improvement)
        punishment = "Not specified"

        if "imprisonment" in description.lower():
            punishment = "Mentioned in description"

        return {
            "section": f"IPC {section_number}",
            "title": title,
            "description": description,
            "punishment": punishment
        }

    except Exception as e:
        print(f"Error in section {section_number}: {e}")
        return None


# LOOP THROUGH IPC SECTIONS
for i in range(1, 512):
    print(f"Scraping IPC Section {i}...")

    data = scrape_section(i)

    if data:
        dataset.append(data)

    time.sleep(1)  # avoid getting blocked


# SAVE TO FILE
with open("ipc_dataset.json", "w", encoding="utf-8") as f:
    json.dump(dataset, f, indent=4, ensure_ascii=False)

print("✅ Scraping completed. Data saved to ipc_dataset.json")