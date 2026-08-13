#!/usr/bin/env python3
"""Extract hero + inline images from science.ocaho.com for all articles."""
import json, re, subprocess, concurrent.futures
from pathlib import Path

BASE = "https://science.ocaho.com"

def extract_images(slug):
    url = f"{BASE}/articles/{slug}"
    r = subprocess.run(['curl', '-s', '-L', '-m', '15', url], capture_output=True, text=True)
    html = r.stdout
    if not html:
        return slug, None, []
    
    # Find all image src in _astro directory
    imgs = re.findall(r'src="(/_astro/[^"]+)"', html)
    # First image is usually hero
    hero = None
    inline = []
    seen = set()
    for src in imgs:
        if src in seen:
            continue
        seen.add(src)
        abs_src = BASE + src
        if hero is None:
            hero = abs_src
        else:
            inline.append(abs_src)
    
    return slug, hero, inline[:3]

def main():
    # Load existing article IDs
    js = Path('js/data.js').read_text()
    ids = re.findall(r"id: `([^`]+)`", js)
    print(f"Processing {len(ids)} articles...")
    
    # Fetch concurrently
    results = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        futures = {pool.submit(extract_images, slug): slug for slug in ids}
        for i, future in enumerate(concurrent.futures.as_completed(futures)):
            slug, hero, inline = future.result()
            results[slug] = {'hero': hero, 'images': inline}
            if (i+1) % 10 == 0 or (i+1) == len(ids):
                print(f"  [{i+1}/{len(ids)}] {slug}: {'YES' if hero else 'NO'} hero")
    
    # Count stats
    has_hero = sum(1 for v in results.values() if v['hero'])
    no_hero = sum(1 for v in results.values() if not v['hero'])
    print(f"\nResults: {has_hero} with hero, {no_hero} without")
    
    # Save mapping
    Path('js/images.json').write_text(json.dumps(results, ensure_ascii=False, indent=2))
    print("Saved to js/images.json")

if __name__ == "__main__":
    main()
