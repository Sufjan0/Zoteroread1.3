"""Build the installable .xpi archive for the Zotero plugin."""

from pathlib import Path
import hashlib
import json
import zipfile


ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT.parent / "dist"


def main():
    manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
    version = manifest["version"]
    DIST.mkdir(parents=True, exist_ok=True)
    output = DIST / f"zotero-deepseek-translate-{version}.xpi"
    files = [
        ROOT / "manifest.json",
        ROOT / "bootstrap.js",
        ROOT / "prefs.js",
    ]
    files.extend(
        sorted(
            path
            for path in (ROOT / "content").rglob("*")
            if path.is_file()
        )
    )

    with zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for path in files:
            archive.write(path, path.relative_to(ROOT).as_posix())

    digest = hashlib.sha256(output.read_bytes()).hexdigest()
    (DIST / f"{output.stem}.sha256").write_text(f"{digest}  {output.name}\n", encoding="utf-8")
    print(f"Built {output} ({output.stat().st_size} bytes)")
    print(f"SHA-256 {digest}")


if __name__ == "__main__":
    main()
