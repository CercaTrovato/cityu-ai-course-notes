"""Match the existing IS5113 draw.io diagram to headings in the two existing note formats."""
from argparse import ArgumentParser
from hashlib import sha256
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import xml.etree.ElementTree as ET

TARGETS = {
    'E': 'section-002', 'R': 'section-005', 'O': 'section-019',
    'SR': 'section-005', 'CR': 'section-005', 'DC': 'section-006', 'EE': 'section-007',
    'K': 'ch-06', 'K1': 'section-010', 'K2': 'section-009',
    'U': 'ch-08', 'AU': 'section-011', 'RU': 'section-013',
    'M': 'section-014', 'B': 'section-014', 'J': 'section-014',
    'SC': 'section-015', 'RT': 'section-015', 'RAW': 'section-016',
    'V': 'section-017', 'VC': 'section-017', 'VM': 'section-017', 'VL': 'section-017',
    'AI_BASIS': 'ch-01', 'AI_APP': 'section-056',
    'AI_FAIR': 'section-020', 'AI_BIAS': 'section-025',
    'AI_METRIC': 'section-027', 'AI_PERSON': 'section-027',
    'AI_PRIV': 'section-035', 'AI_FLOW': 'section-036', 'AI_NECESSITY': 'section-036',
    'AI_GDPR': 'section-051', 'AI_TRANS': 'section-029',
    'AI_AUDIENCE': 'section-029', 'AI_TRUST': 'section-030',
    'AI_ACCOUNT': 'section-032', 'AI_CHAIN': 'section-032', 'AI_REMEDY': 'section-033',
    'AI_TRUTH': 'ch-17', 'AI_EVIDENCE': 'section-043', 'AI_MEDIA': 'section-044',
    'AI_SECURITY': 'ch-15', 'AI_ENTRY': 'section-038',
    'AI_OUTPUT': 'section-039', 'AI_INSTRUCTION': 'section-040',
    'AI_WRITING': 'section-056', 'AI_EXT': 'ch-19', 'AI_IP': 'ch-18',
    'AI_WORK': 'section-047', 'AI_CARE': 'section-048', 'AI_CONTROL': 'ch-20',
    'P_LEGEND': 'top', 'P_GDPR': 'section-051', 'P_LAW': 'section-051',
    'P_PURPOSE': 'section-051', 'P_MIN': 'section-051', 'P_ACCURACY': 'section-052',
    'P_STORAGE': 'section-051', 'P_INTEGRITY': 'section-051', 'P_ACCOUNT': 'section-052',
    'P_RIGHTS': 'section-053', 'P_INFO': 'section-053',
    'P_ERASURE': 'section-053', 'P_AUTOMATED': 'section-053',
    'P_TRANS': 'section-031', 'P_CHALLENGES': 'section-031', 'P_METHODS': 'section-031',
    'P_HITL': 'section-034', 'P_TRAINING': 'section-043', 'P_BIAS': 'section-025',
    'P_ALGO': 'section-025', 'P_DEPLOY': 'section-026',
    'P_TERMS': 'section-054', 'P_ETHICS': 'section-054', 'P_POV': 'section-054',
    'P_RETRIEVAL': 'ch-22', 'P_RECALL': 'section-019',
    'P_SHORT': 'section-055', 'P_CASE': 'section-056',
}
SVG = '{http://www.w3.org/2000/svg}'
XLINK = '{http://www.w3.org/1999/xlink}'


class NoteHeadings(HTMLParser):
    def __init__(self):
        super().__init__()
        self.anchor = self.heading = ''
        self.text = []
        self.headings = {}

    def handle_starttag(self, tag, attrs):
        ident = dict(attrs).get('id', '')
        if ident.startswith(('section-', 'ch-')):
            self.anchor = ident
        if ident == 'top':
            self.headings[ident] = '怎样找题与看原文'
        if tag in ('h2', 'h3') and self.anchor:
            self.heading = tag
            self.text = []

    def handle_data(self, data):
        if self.heading:
            self.text.append(data)

    def handle_endtag(self, tag):
        if tag == self.heading:
            self.headings[self.anchor] = ''.join(self.text).strip()
            self.anchor = self.heading = ''


def rect_box(rect, parent):
    x, y, width, height = (float(rect.get(k, 0)) for k in ('x', 'y', 'width', 'height'))
    current = rect
    while current is not None:
        value = current.get('transform')
        if value:
            offset = re.fullmatch(r'translate\(([+-]?[\d.]+)[ ,]+([+-]?[\d.]+)\)', value)
            if not offset:
                raise ValueError(f'Unexpected SVG transform: {value}')
            dx, dy = map(float, offset.groups())
            x += dx
            y += dy
        current = parent.get(current)
    return [x, y, width, height]


def compile_links(svg_file, notes_html, notes_md):
    source = svg_file.read_bytes()
    svg = ET.fromstring(source)
    viewbox = [float(x) for x in svg.get('viewBox', '').split()]
    if viewbox[:2] != [0, 0] or len(viewbox) != 4:
        raise ValueError('Expected a draw.io viewBox starting at 0,0')
    width, height = viewbox[2:]
    parents = {child: parent for parent in svg.iter() for child in parent}
    notes = NoteHeadings()
    notes.feed(notes_html.read_text('utf-8'))
    headings = re.findall(r'^#{2,3} (.+)$', notes_md.read_text('utf-8'), re.M)
    nodes = []
    sources = {}
    for group in svg.iter(SVG+'g'):
        key = group.get('data-cell-id')
        if not key or any(g is not group and g.get('data-cell-id') for g in group.iter(SVG+'g')):
            continue
        rectangles = list(group.iter(SVG+'rect'))
        if not rectangles:
            continue
        if len(rectangles) != 1:
            raise ValueError(f'Expected a single box for {key}')
        anchor = TARGETS[key]
        heading = notes.headings[anchor]
        if len([h for h in headings if h == heading or h.partition(' ')[2] == heading]) != 1:
            raise ValueError(f'Expected a single Markdown destination for {anchor}: {heading}')
        text = next(group.iter(SVG+'foreignObject'))
        label = next(s.strip() for s in text.itertext() if s.strip())
        rect = rect_box(rectangles[0], parents)
        x, y, w, h = rect
        if not (0 <= x < x+w <= width and 0 <= y < y+h <= height):
            raise ValueError(f'Box outside the SVG viewport: {key}')
        nodes.append({'id':key, 'anchor':anchor, 'heading':heading, 'label':label, 'rect':rect})
        for a in group.iter(SVG+'a'):
            href = a.get('href') or a.get(XLINK+'href')
            match = re.fullmatch(r'https://eur-lex\.europa\.eu/legal-content/EN/TXT/HTML/\?uri=CELEX:32016R0679#art_(\d+)', href or '')
            if match:
                sources[int(match[1])] = href
    if len(nodes) != len(TARGETS) or {n['id'] for n in nodes} != set(TARGETS):
        raise ValueError('The SVG knowledge box inventory does not match its note links')
    for i, node in enumerate(nodes):
        x, y, w, h = node['rect']
        for other in nodes[i+1:]:
            a, b, c, d = other['rect']
            if min(x+w, a+c) > max(x, a) and min(y+h, b+d) > max(y, b):
                raise ValueError(f'Clickable boxes overlap: {node["id"]} and {other["id"]}')
    return {'svg_sha256':sha256(source).hexdigest(), 'width':width, 'height':height,
            'nodes':nodes, 'sources':[{'article':i,'url':sources[i]} for i in sorted(sources)]}


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    for name in ('svg', 'notes_html', 'notes_md', 'output'):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    data = compile_links(args.svg, args.notes_html, args.notes_md)
    args.output.write_text(json.dumps(data, ensure_ascii=False, indent=2)+'\n', 'utf-8', newline='\n')
    print(f'{len(data["nodes"])} knowledge boxes, {len(data["sources"])} official article links')
