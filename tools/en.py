"""English text helpers for the tools: words and their keys (the same rules as app/lang.js)."""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
LETTERS = "A-Za-z'’\\-"  # letters, the apostrophe of don't and the hyphen (app/lang.js: notLetters)
WORD_RE = re.compile(r"[A-Za-z]+(?:['’-][A-Za-z]+)*")
UNIT_RE = re.compile('[^\\s—–]+')
_names = re.search(r"const NAMES = \[([^\]]*)\]", (ROOT / 'app' / 'lang.js').read_text(encoding='utf-8'))
NAMES = set(re.findall(r"'([^']+)'", _names.group(1))) if _names else set()


def word_ends(text):
    """Where each word ends in the text (character index after its last letter)."""
    return {m.end() for m in WORD_RE.finditer(text)}


def count_words(piece):
    """How many pronunciation-guide units a piece of text has (app/lang.js: romUnit)."""
    return max(1, len([u for u in UNIT_RE.findall(piece) if WORD_RE.search(u)]))


def word_key(text, start, end):
    """The key of a word's own recording and meaning, as app/lang.js: wordKey makes it."""
    w = re.sub(f'[^{LETTERS}]', '', text[start:end]).replace('’', "'").strip("-'")
    first = re.search('[A-Za-z]', text[start:end])
    before = re.sub(r'[\s"“”\'()—–-]+$', '', text[:start + (first.start() if first else 0)])
    starts = not before or before[-1] in '.!?…:'
    if starts and w[:1].isupper() and w.lower() not in NAMES and not re.fullmatch('[A-Z]{2,}', w):
        return w[:1].lower() + w[1:]
    return w
