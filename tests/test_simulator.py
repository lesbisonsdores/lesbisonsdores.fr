import unittest
from pathlib import Path
from urllib.parse import unquote, urlsplit
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

from scripts.check_site import References


SITE = Path(__file__).resolve().parents[1] / "site"
SIMULATOR = SITE / "simulateur"


class SimulatorPage(References):
    def __init__(self):
        super().__init__()
        self.meta = {}

    def handle_starttag(self, tag, attrs):
        super().handle_starttag(tag, attrs)
        if tag == "meta":
            fields = dict(attrs)
            self.meta[fields.get("name")] = fields.get("content", "")


class SimulatorChecks(unittest.TestCase):
    def test_page_directives_and_shared_assets(self):
        html = (SIMULATOR / "index.html").read_text(encoding="utf-8")
        page = SimulatorPage()
        page.feed(html)
        directives = {word.strip() for word in page.meta["robots"].split(",")}
        self.assertTrue({"noindex", "nofollow"} <= directives)
        self.assertEqual(page.meta["referrer"], "no-referrer")
        self.assertIn("../style.css", page.urls)
        self.assertIn("../assets/logo-officiel.webp", page.urls)
        self.assertNotIn(";base64,", html)

    def test_crawl_rules(self):
        # A prefix covers both forms of the URL without publishing the full path.
        robots = (SITE / "robots.txt").read_text(encoding="utf-8")
        self.assertNotIn("/simulateur", robots)
        rules = RobotFileParser()
        rules.parse(robots.splitlines())
        for path in ("/simulateur", "/simulateur/", "/simulateur/index.html"):
            self.assertFalse(rules.can_fetch("*", path), path)
        for path in ("/", "/style.css", "/assets/logo-officiel.webp"):
            self.assertTrue(rules.can_fetch("*", path), path)

    def test_no_public_links(self):
        sitemap = ElementTree.parse(SITE / "sitemap.xml")
        for loc in sitemap.findall(".//{*}loc"):
            self.assertNotIn("simulateur", urlsplit(loc.text).path.split("/"))

        for page in SITE.rglob("*.html"):
            if SIMULATOR in page.parents:
                continue
            references = References()
            references.feed(page.read_text(encoding="utf-8"))
            for url in references.urls:
                path = unquote(urlsplit(url).path)
                self.assertNotIn("simulateur", path.split("/"), f"{page}: {url}")
