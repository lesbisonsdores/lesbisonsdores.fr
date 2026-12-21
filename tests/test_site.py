import tempfile
import unittest
from pathlib import Path

from scripts.check_site import check


class SiteChecks(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        (self.root / ".gitkeep").touch()
        self.index = self.root / "index.html"

    def test_waits_for_site(self):
        self.assertFalse(check(self.root))

    def test_valid_site(self):
        self.index.write_text('<a href="./infos/#top">Lire</a><img src="logo%20or.png?v=2">')
        (self.root / "logo or.png").touch()
        (self.root / "infos").mkdir()
        (self.root / "infos/index.html").write_text('<a href="../">Retour</a><a href="mailto:test@example.org">Mail</a>')
        self.assertTrue(check(self.root))

    def test_incomplete_upload(self):
        (self.root / "main.css").touch()
        with self.assertRaisesRegex(ValueError, "index.html"):
            check(self.root)
        self.index.write_text("   ")
        with self.assertRaisesRegex(ValueError, "index.html"):
            check(self.root)

    def test_invalid_references(self):
        for url in ["missing.png", "../private.txt", "/logo.png"]:
            with self.subTest(url=url), self.assertRaises(ValueError):
                self.index.write_text(f'<img src="{url}">')
                check(self.root)

    def test_secrets_and_links(self):
        self.index.write_text("<h1>Accueil</h1>")
        secret = self.root / ".env"
        secret.touch()
        with self.assertRaises(ValueError):
            check(self.root)
        secret.unlink()
        (self.root / "link").symlink_to(self.index)
        with self.assertRaises(ValueError):
            check(self.root)
