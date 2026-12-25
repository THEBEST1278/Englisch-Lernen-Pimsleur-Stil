"""The pronunciation guide: every English word written the way a German speaker reads letters.

    python3 tools/pron.py          writes app/pron.js with every word the course uses

Where it comes from: the CMU Pronouncing Dictionary (how each word is said in American English, stressed
syllable included) and the hyphenation patterns of Hyphen (pyphen). Words the dictionary lacks go in
EXTRA, written by hand in ARPAbet phonemes.

    pip install cmudict pyphen

How each sound is written (the Sounds tab explains it to the learner):
    ie  the long i of see (final and weak: i)   i   the short i of sit
    uh  food      u   good      ä   cat      ah  hot, father      a   cup     e   bed, about, the
    ör  her (weak: er)   o  law   ey  day    ai  my    ou  go    au  now    oi  boy
    ß   the sharp s of see      s   the buzzing z of zoo      v   the soft v of very
    w   the w of we, round lips   j  yes     dsch job   tsch chair   sch shoe   zh vision
    th  think     dh  this      ng  sing
In a word of two syllables or more the stressed syllable starts with a ' here; the app shows it in
CAPITALS, with hyphens between the syllables (app/lang.js).
"""
import json
import re
import subprocess
from pathlib import Path

import cmudict
import pyphen

ROOT = Path(__file__).resolve().parent.parent
D = cmudict.dict()
HY = pyphen.Pyphen(lang='en_US')

# Words the dictionary does not have, or has a form of we do not want first.
EXTRA = {
    'ok': 'OW2 K EY1',
    'okay': 'OW2 K EY1',
    'wifi': 'W AY1 F AY2',
    'wi-fi': 'W AY1 F AY2',
    'email': 'IY1 M EY2 L',
    'emails': 'IY1 M EY2 L Z',
    'the': 'DH AH0',
    'a': 'AH0',
    'to': 'T UW1',
    'and': 'AE1 N D',
    'for': 'F AO1 R',
    'of': 'AH1 V',
    'or': 'AO1 R',
    'are': 'AA1 R',
    'was': 'W AA1 Z',
    'from': 'F R AH1 M',
    'your': 'Y AO1 R',
    'you’re': 'Y UH1 R',
    "you're": 'Y UH1 R',
    'an': 'AE1 N',
    'can': 'K AE1 N',
    'have': 'HH AE1 V',
    'has': 'HH AE1 Z',
    'does': 'D AH1 Z',
    'that': 'DH AE1 T',
    'what': 'W AH1 T',
    'live': 'L IH1 V',
    'read': 'R IY1 D',
    'tomato': 'T AH0 M EY1 T OW2',
    'often': 'AO1 F AH0 N',
    'route': 'R UW1 T',
    'either': 'IY1 DH ER0',
    'data': 'D EY1 T AH0',
    'via': 'V AY1 AH0',
    'record': 'R EH1 K ER0 D',
    'present': 'P R EH1 Z AH0 N T',
    'object': 'AA1 B JH EH0 K T',
    'desert': 'D EH1 Z ER0 T',
    'contract': 'K AA1 N T R AE2 K T',
    'permit': 'P ER1 M IH2 T',
    'produce': 'P R OW1 D UW0 S',
    'increase': 'IH1 N K R IY2 S',
    'progress': 'P R AA1 G R EH2 S',
    'conduct': 'K AA1 N D AH0 K T',
    'project': 'P R AA1 JH EH0 K T',
    'rebel': 'R EH1 B AH0 L',
    'convert': 'K AA1 N V ER0 T',
    'export': 'EH1 K S P AO2 R T',
    'import': 'IH1 M P AO2 R T',
    'insult': 'IH1 N S AH2 L T',
    'suspect': 'S AH1 S P EH2 K T',
    'refund': 'R IY1 F AH2 N D',
    'update': 'AH1 P D EY2 T',
    'decrease': 'D IY1 K R IY2 S',
    'address': 'AE1 D R EH2 S',
    'garcia': 'G AA0 R S IY1 AH0', 'silva': 'S IH1 L V AH0', 'schmidt': 'SH M IH1 T', 'doggy': 'D AO1 G IY0', 'stomachache': 'S T AH1 M AH0 K EY2 K', 'maketh': 'M EY1 K AH0 TH',
    'leadeth': 'L IY1 D AH0 TH', 'restoreth': 'R IH0 S T AO1 R AH0 TH', 'ation': 'EY1 SH AH0 N',
    'ations': 'EY1 SH AH0 N Z', 'ful': 'F AH0 L', 'gratulate': 'G R AE1 CH AH0 L EY2 T',
    'thirteen': 'TH ER0 T IY1 N', 'fourteen': 'F AO0 R T IY1 N', 'fifteen': 'F IH0 F T IY1 N',
    'sixteen': 'S IH0 K S T IY1 N', 'seventeen': 'S EH2 V AH0 N T IY1 N', 'eighteen': 'EY0 T IY1 N',
    'nineteen': 'N AY0 N T IY1 N', 'engineer': 'EH2 N JH AH0 N IH1 R', 'forty': 'F AO1 R T IY0',
    'thirty': 'TH ER1 T IY0', 'gonna': 'G AA1 N AH0', 'wanna': 'W AA1 N AH0',
}
# The second-syllable forms of words that change their stress (the verb): the Stress page uses them.
VERB = {
    'record': 'R IH0 K AO1 R D', 'present': 'P R IH0 Z EH1 N T', 'object': 'AH0 B JH EH1 K T',
    'desert': 'D IH0 Z ER1 T', 'contract': 'K AH0 N T R AE1 K T', 'permit': 'P ER0 M IH1 T',
    'produce': 'P R AH0 D UW1 S', 'increase': 'IH0 N K R IY1 S', 'progress': 'P R AH0 G R EH1 S',
    'conduct': 'K AH0 N D AH1 K T', 'project': 'P R AH0 JH EH1 K T', 'rebel': 'R IH0 B EH1 L',
    'convert': 'K AH0 N V ER1 T', 'export': 'IH0 K S P AO1 R T', 'import': 'IH0 M P AO1 R T',
    'insult': 'IH0 N S AH1 L T', 'suspect': 'S AH0 S P EH1 K T', 'refund': 'R IH0 F AH1 N D',
    'update': 'AH0 P D EY1 T', 'decrease': 'D IH0 K R IY1 S', 'address': 'AH0 D R EH1 S',
}

VOWEL = {'IY': 'ie', 'IH': 'i', 'UW': 'uh', 'UH': 'u', 'AE': 'ä', 'AA': 'ah', 'AH': 'a', 'ER': 'ör', 'AO': 'o', 'EH': 'e', 'EY': 'ey', 'AY': 'ai', 'OW': 'ou', 'AW': 'au', 'OY': 'oi', 'AH0': 'e', 'IY0': 'i', 'UW0': 'u', 'ER0': 'er'}
CONS = {'B': 'b', 'D': 'd', 'DH': 'dh', 'F': 'f', 'G': 'g', 'HH': 'h', 'K': 'k', 'L': 'l', 'M': 'm', 'N': 'n', 'NG': 'ng', 'P': 'p', 'R': 'r', 'T': 't', 'TH': 'th', 'V': 'v', 'W': 'w', 'CH': 'tsch', 'JH': 'dsch', 'S': 'ß', 'SH': 'sch', 'Y': 'j', 'Z': 's', 'ZH': 'zh'}
# Consonant groups that can start an English syllable (the rest are split between two syllables).
ONSETS = {tuple(o.split()) for o in '''P R|P L|B R|B L|T R|D R|K R|K L|G R|G L|F R|F L|TH R|SH R|S P|S T|S K|S M|S N|S L|S W|
S P R|S T R|S K R|S P L|S K W|T W|D W|K W|G W|TH W|P Y|B Y|F Y|M Y|K Y|V Y|HH Y|S F'''.replace('\n', '').split('|')}


# Words Hyphen does not divide where the voice does (it never leaves one letter alone).
SPLIT = {}
for _w in '''
    a·bout a·bove a·cross a·go a·gree a·maz·ing a·men a·mer·i·can an·y an·y·thing an·y·way a·tion
    a·tions a·way ba·nan·a bat·ter·y bi·ble boy·friend bus·y can·a·da chi·ca·go cit·y cloud·y da·vid
    des·ert di·a·mond di·mond eas·y eight·y e·lev·en eve·ning ev·er·y ev·ery fast·er fa·vor·ite
    fe·ver fif·ty for·ty gon·na gro·cer·y head·ache help·er i·de·a kitch·en li·brar·y ma·keth man·y
    may·be med·i·cine me·di·um men·u min·ute mov·ies o·pen o·pin·ion par·is pres·ent proj·ect read·y
    real·ly rec·i·pe rec·ord res·er·va·tion res·tau·rant re·stor·eth sar·ah sleep·y sto·len
    stom·ach·ache tax·i tel·e·vi·sion tex·as thirst·y u·nit·ed ver·y wheth·er wi·fi wind·y
'''.split():
    SPLIT.setdefault(_w.replace('·', ''), []).append(_w.split('·'))


def syllables(phones):
    """[(onset+vowel+coda phones, stress)] by the maximal-onset rule."""
    ph = [p.rstrip('012') for p in phones]
    # unstressed: the schwa of about is e; the short ends of happy, into are i, u
    ph = [{'AH': 'AH0', 'IY': 'IY0', 'UW': 'UW0', 'ER': 'ER0'}.get(p, p) if phones[i][-1] == '0' else p for i, p in enumerate(ph)]
    vs = [i for i, p in enumerate(phones) if p[-1].isdigit()]
    if not vs:
        return [(ph, 0)]
    cuts = [0]
    for a, b in zip(vs, vs[1:]):
        cl = list(range(a + 1, b))
        k = len(cl)
        # take as many consonants into the next syllable as make a possible start
        take = 0
        for t in range(k, 0, -1):
            group = tuple(ph[i] for i in cl[k - t:])
            if t == 1 or (group in ONSETS and (group[0] != 'S' or t < k or phones[b][-1] == '1')):
                take = t
                break
        if ph[b - 1] == 'NG' and take:  # ng never starts a syllable
            take = 0
        cuts.append(b - take)
    cuts.append(len(ph))
    out = []
    for n, (s, e) in enumerate(zip(cuts, cuts[1:])):
        out.append((ph[s:e], int(phones[vs[n]][-1])))
    return out


def spell(syl, stressed, mark):
    s = "'" if stressed and mark else ''
    for i, p in enumerate(syl):
        if p in VOWEL:
            s += VOWEL[p]
        else:
            c = CONS[p]
            if p == 'NG' and i + 1 < len(syl) and syl[i + 1] in ('K', 'G'):
                c = 'n'
            nxt = VOWEL.get(syl[i + 1], '') if i + 1 < len(syl) else ''
            if c == 'g' and nxt[:1] in () and nxt[:2] not in ('eu',):
                c = 'gu'
            s += c
    return s


def spell_word(syls, first, mark):
    # ng at the end of a syllable before g or k at the start of the next is just n (ín·glish)
    out = [spell(p, i == first, mark) for i, (p, _) in enumerate(syls)]
    for i in range(len(out) - 1):
        if out[i].endswith('ng') and syls[i + 1][0][:1] and syls[i + 1][0][0] in ('G', 'K'):
            out[i] = out[i][:-1]
    return out


def guide(phones):
    syls = syllables(phones)
    rank = {1: 2, 2: 1, 0: 0}
    first = max(range(len(syls)), key=lambda i: (rank[syls[i][1]], -i))
    return spell_word(syls, first, len(syls) > 1), first


def phones_of(w, verb=False):
    k = w.lower().replace('’', "'")
    if verb and k in VERB:
        return VERB[k].split()
    if k in EXTRA:
        return EXTRA[k].split()
    if k in D:
        return D[k][0]
    # hyphenated: each part
    if '-' in k and all(p in D or p in EXTRA for p in k.split('-') if p):
        return None
    return None


def entry(w, verb=False):
    k = w.lower().replace('’', "'")
    if '-' in k and k not in D and k not in EXTRA:
        parts = [entry(p) for p in k.split('-') if p]
        if any(p is None for p in parts):
            return None
        return {'g': '-'.join(p['g'] for p in parts), 's': None, 'k': None}
    ph = phones_of(k, verb)
    if ph is None:
        return None
    gs, first = guide(ph)
    letters = k.replace("'", '')
    hy = HY.inserted(k).split('-')
    sp = next((x for x in [hy] + SPLIT.get(k, []) if len(x) == len(gs)), None) if "'" not in k else None
    return {'g': '·'.join(gs), 's': '·'.join(sp) if sp else None, 'k': first}


def words_in(texts):
    out = set()
    for t in texts:
        for m in re.finditer(r"[A-Za-z]+(?:['’-][A-Za-z]+)*", t):
            out.add(m.group(0).lower().replace('’', "'"))
    return out


def main():
    texts = json.loads(subprocess.check_output(['node', str(ROOT / 'tools/list-texts.js')]))
    pron, missing = {}, []
    for w in sorted(words_in(texts)):
        e = entry(w)
        if e is None:
            missing.append(w)
            continue
        pron[w] = e['g'] if not e['s'] else [e['g'], e['s']]
    # the verb forms for the Stress page (key: word + '>')
    for w in VERB:
        e = entry(w, verb=True)
        pron[w + '>'] = [e['g'], e['s']] if e['s'] else e['g']
    js = ('// Generated by tools/pron.py from the CMU Pronouncing Dictionary (BSD licence) and the patterns of\n'
          "// Hyphen: word -> pronunciation guide by syllables (· between them, ' before the stressed one),\n"
          '// or [guide, the word written in syllables] when both have the same syllables.\n'
          'window.PRON = ' + json.dumps(pron, ensure_ascii=False, separators=(',', ':')) + ';\n')
    (ROOT / 'app/pron.js').write_text(js)
    print(f'{len(pron)} words; missing: {missing}')


if __name__ == '__main__':
    import sys
    if len(sys.argv) > 1:  # python3 tools/pron.py word …: just show the guide ("to record": the verb)
        for w in sys.argv[1:]:
            m = re.match(r'(?:(a|an|the|to) )?(.+)$', w)
            e = entry(m.group(2), verb=m.group(1) == 'to')
            print(w, '=', '-'.join(x[1:].replace('ß', '\x01').upper().replace('\x01', 'ß') if x[:1] == "'" else x for x in e['g'].split('·')) if e else None)
    else:
        main()
