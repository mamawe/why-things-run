#!/usr/bin/env python3
"""Download all images from science.ocaho.com to local images/ directory."""
import json, re, subprocess, concurrent.futures, hashlib
from pathlib import Path

BASE = "https://science.ocaho.com"
IMAGES_DIR = Path("images")
IMAGES_DIR.mkdir(exist_ok=True)

def short_name(url):
    """Generate short filename from URL hash."""
    h = hashlib.md5(url.encode()).hexdigest()[:10]
    ext = url.split('.')[-1].split('?')[0] or 'webp'
    return f"{h}.{ext}"

def download_image(url, dest):
    """Download single image, skip if exists."""
    if dest.exists() and dest.stat().st_size > 100:
        return True, "exists"
    r = subprocess.run(
        ['curl', '-s', '-L', '-m', '30', '-o', str(dest), url],
        capture_output=True
    )
    if r.returncode == 0 and dest.exists() and dest.stat().st_size > 500:
        return True, "ok"
    # cleanup failed download
    if dest.exists():
        dest.unlink()
    return False, "failed"

def main():
    # Load the image mapping
    mapping = json.loads(Path('js/images.json').read_text())
    
    # Build download list
    downloads = []  # (url, dest_path)
    local_map = {}  # slug -> {hero: local_path, images: [local_paths]}
    
    for slug, data in mapping.items():
        slug_dir = IMAGES_DIR / slug
        slug_dir.mkdir(exist_ok=True)
        
        local_map[slug] = {'hero': None, 'images': []}
        
        if data.get('hero'):
            fname = short_name(data['hero'])
            dest = slug_dir / fname
            downloads.append((data['hero'], dest))
            local_map[slug]['hero'] = f"images/{slug}/{fname}"
        
        for i, img_url in enumerate(data.get('images', [])):
            fname = short_name(img_url)
            dest = slug_dir / fname
            downloads.append((img_url, dest))
            local_map[slug]['images'].append(f"images/{slug}/{fname}")
    
    print(f"Total downloads: {len(downloads)}")
    
    # Download concurrently (16 workers for I/O bound)
    done = 0
    skipped = 0
    errors = []
    
    with concurrent.futures.ThreadPoolExecutor(max_workers=16) as pool:
        future_to_url = {pool.submit(download_image, url, dest): (url, dest) 
                        for url, dest in downloads}
        
        for future in concurrent.futures.as_completed(future_to_url):
            url, dest = future_to_url[future]
            try:
                ok, status = future.result()
                done += 1
                if status == "exists":
                    skipped += 1
                if not ok:
                    errors.append(url)
                if done % 20 == 0 or done == len(downloads):
                    print(f"  [{done}/{len(downloads)}] ok={done-skipped} skip={skipped} err={len(errors)}")
            except Exception as e:
                errors.append(url)
                print(f"  ERROR: {url} -> {e}")
    
    print(f"\nDone: {done-skipped} downloaded, {skipped} skipped (already exist)")
    if errors:
        print(f"ERRORS ({len(errors)}):")
        for e in errors[:10]:
            print(f"  {e}")
    
    # Save local mapping for data.js rebuild
    Path('js/images_local.json').write_text(json.dumps(local_map, ensure_ascii=False, indent=2))
    print("\nSaved local path mapping to js/images_local.json")
    
    # Show total size
    total = sum(f.stat().st_size for f in IMAGES_DIR.rglob('*') if f.is_file())
    count = len(list(IMAGES_DIR.rglob('*')))
    print(f"Total: {count} files, {total/1024/1024:.1f} MB")

if __name__ == "__main__":
    main()
