"""Check the publish directory without running any site JavaScript."""
import os
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class References(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if value and (key in ("src", "poster") or
                          (key == "href" and tag in ("a", "link"))):
                self.urls.append(value.strip())


def check(folder):
    if folder.is_symlink() or not folder.is_dir():
        raise ValueError("The site directory is missing or is a symbolic link.")
    root = folder.resolve()
    files = []
    for item in root.rglob("*"):
        rel = item.relative_to(root)
        if item.is_symlink():
            raise ValueError(f"Symbolic link in site directory: {rel}")
        if rel.as_posix() == ".gitkeep":
            continue
        if item.name.startswith(".") or item.name == "node_modules" or (
                item.suffix.lower() in {".pem", ".key", ".zip"}):
            raise ValueError(f"Remove this file or directory before publication: {rel}")
        if item.is_file():
            files.append(item)
    if not files:
        return False

    index = root / "index.html"
    if not index.is_file() or not index.read_text(encoding="utf-8-sig").strip():
        raise ValueError("Add a non-empty site/index.html before deploying.")

    for page in files:
        if page.suffix.lower() not in {".htm", ".html"}:
            continue
        parser = References()
        parser.feed(page.read_text(encoding="utf-8-sig"))
        parser.close()
        for url in parser.urls:
            parts = urlsplit(url)
            if parts.scheme or parts.netloc or not parts.path:
                continue
            path = unquote(parts.path)
            # Project Pages serves this site under /lesbisonsdores.fr/.
            if path.startswith("/"):
                raise ValueError(f"{page.relative_to(root)}: use a relative URL for {path}")
            target = (page.parent / path).resolve()
            if root not in target.parents and target != root:
                raise ValueError(f"{page.relative_to(root)}: path outside site: {path}")
            if target.is_dir():
                target /= "index.html"
            if not target.is_file():
                raise ValueError(f"{page.relative_to(root)}: missing file: {path}")
    return True


if __name__ == "__main__":
    ready = check(Path("site"))
    print("Site checks passed." if ready else "Waiting for the first site files. Deployment skipped.")
    if "GITHUB_OUTPUT" in os.environ:
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
            print(f"ready={str(ready).lower()}", file=output)
