#!/usr/bin/env python3
"""
Standalone Official Govt Portal Monitor for GitHub Actions (zero external secrets required
unless TELEGRAM_BOT_TOKEN & TELEGRAM_CHAT_ID are configured in GitHub Repo Secrets).
"""

import hashlib
import json
import os
from datetime import datetime, timezone
from html.parser import HTMLParser
from urllib.parse import urljoin

import requests


class _LinkExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.links: list[tuple[str, str]] = []
        self._href: str | None = None
        self._buf: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag.lower() == "a":
            href = dict(attrs).get("href")
            if href:
                self._href = href
                self._buf = []

    def handle_data(self, data: str) -> None:
        if self._href is not None:
            self._buf.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() == "a" and self._href is not None:
            self.links.append((self._href.strip(), " ".join("".join(self._buf).split())))
            self._href = None
            self._buf = []

SOURCES = [
    ("rrb_apply", "https://www.rrbapply.gov.in/", ["CEN", "NTPC", "ALP", "GROUP", "CBT", "NOTICE", "RESULT", "ADMIT", "RAILWAY"]),
    ("upsc_whatsnew", "https://upsc.gov.in/whats-new", ["CIVIL", "NDA", "CDS", "CAPF", "EXAMINATION", "RESULT", "RECRUITMENT"]),
    ("mpsc", "https://mpsc.gov.in/", ["GROUP", "COMBINED", "ADVT", "CORRIGENDUM", "PRELIM", "MAINS", "EXAM", "गट"]),
    ("ssc", "https://ssc.gov.in/", ["CGL", "CHSL", "MTS", "GD", "NOTICE", "EXAMINATION", "RESULT"]),
]

HEADERS = {"User-Agent": "Mozilla/5.0 SelectionMafiaCloudMonitor/1.0"}


def main() -> None:
    found = []
    for sid, url, kws in SOURCES:
        try:
            r = requests.get(url, headers=HEADERS, timeout=20)
            r.raise_for_status()
            parser = _LinkExtractor()
            parser.feed(r.text)
            count = 0
            for href, text in parser.links:
                if len(text) < 12 or href.startswith("#") or href.lower().startswith("javascript:"):
                    continue
                if any(k in text.upper() for k in kws):
                    full = urljoin(url, href)
                    h = hashlib.sha256(f"{sid}|{text}|{full}".encode()).hexdigest()[:12]
                    found.append({"id": h, "source": sid, "title": text[:160], "url": full})
                    count += 1
                    if count >= 4:
                        break
        except Exception as exc:
            print(f"[{sid}] warning: {exc}")

    print(json.dumps({"checked_at": datetime.now(timezone.utc).isoformat(), "items": found}, ensure_ascii=False, indent=2))

    tg_token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    tg_chat = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
    if tg_token and tg_chat and found:
        lines = ["🔍 <b>Selection Mafia Daily Official Digest</b>"]
        for it in found[:10]:
            lines.append(f"• <b>[{it['source']}]</b> {it['title']}\n  {it['url']}")
        requests.post(
            f"https://api.telegram.org/bot{tg_token}/sendMessage",
            data={"chat_id": tg_chat, "text": "\n".join(lines)[:4096], "parse_mode": "HTML", "disable_web_page_preview": True},
            timeout=20,
        )


if __name__ == "__main__":
    main()
