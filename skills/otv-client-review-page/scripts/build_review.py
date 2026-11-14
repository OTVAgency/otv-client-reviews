#!/usr/bin/env python3
"""Build a standalone, dependency-free client review from public-only JSON."""
import argparse
import html
import json
from pathlib import Path
import re
import shutil


def build(config_path, output, overwrite=False):
    config_path = Path(config_path).resolve()
    output = Path(output).resolve()
    data = json.loads(config_path.read_text())
    template = Path(__file__).resolve().parents[1] / 'assets' / 'template'
    if output.exists() and any(output.iterdir()) and not overwrite:
        raise ValueError('Output is not empty; review it before using --overwrite.')
    if not re.fullmatch(r'[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+', data['recipient']):
        raise ValueError('A valid feedback recipient email is required.')
    concepts = data['concepts']
    if not concepts or len({c['title'] for c in concepts}) != len(concepts):
        raise ValueError('Use at least one concept with a unique title for each.')
    asset_root = (config_path.parent / data['asset_dir']).resolve()
    assets = {}

    def esc(value):
        return html.escape(str(value), quote=True)

    def asset(name):
        # Copy only named public assets; never publish a whole working directory.
        if Path(name).name != name or name in ('', '.', '..'):
            raise ValueError('Asset references must be plain filenames.')
        source = (asset_root / name).resolve()
        if source.parent != asset_root or not source.is_file():
            raise ValueError(f'Missing asset or unsafe path: {name}')
        assets[name] = source
        return esc('assets/' + name)

    def lines(values, italic_last=False):
        if not values or not isinstance(values, list):
            raise ValueError('Heading lines must be a nonempty list.')
        chunks = [esc(v) for v in values]
        if italic_last:
            chunks[-1] = '<em>' + chunks[-1] + '</em>'
        return '<br>'.join(chunks)

    values = {key.upper(): esc(data[key]) for key in (
        'brand','reviewer','round','recipient','description','intro','hero_copy',
        'hero_alt','hero_caption','direction_title','direction_copy','direction_rule',
        'compare_copy','feedback_copy','status')}
    values.update(HERO_TITLE=lines(data['hero_title'],True),
                  EXPLORE_TITLE=lines(data['explore_title']),
                  FEEDBACK_TITLE=lines(data['feedback_title'],True),
                  HERO_IMAGE=asset(data['hero_image']))
    cards = []
    options = ['<option>Still deciding</option>']
    for index, concept in enumerate(concepts, 1):
        title, alt, copy = (esc(concept[k]) for k in ('title','alt','description'))
        image = asset(concept['image'])
        number = f'{index:02}'
        cards.append(f'''<article><button class="art-button" data-image="{image}" data-caption="{number} — {title}" aria-label="Enlarge {title}"><img src="{image}" alt="{alt}" width="1024" height="1024" loading="lazy"><span>View larger ↗</span></button><div class="concept-title"><span class="number">{number}</span><h3>{title}</h3></div><p>{copy}</p><button class="choose" data-choice="{title}">Choose this direction <span>↗</span></button></article>''')
        options.append(f'<option>{title}</option>')
    options.append('<option>A mix of directions</option>')
    values['CONCEPTS'] = '\n'.join(cards)
    values['OPTIONS'] = ''.join(options)
    feature = data.get('feature')
    values['FEATURE'] = values['FEATURE_NAV'] = ''
    if feature:
        f = {k: esc(feature[k]) for k in ('nav','eyebrow','alt','copy','note','download_label')}
        values['FEATURE_NAV'] = f'<a href="#one-color">{f["nav"]}</a>'
        values['FEATURE'] = f'''<section id="one-color" class="mono-section"><div class="wrap mono-grid"><div class="mono-art"><img src="{asset(feature['image'])}" alt="{f['alt']}" loading="lazy"></div><div><p class="eyebrow">{f['eyebrow']}</p><h2>{lines(feature['title'])}</h2><p>{f['copy']}</p><p class="muted">{f['note']}</p><a class="button dark" href="{asset(feature['download'])}" download>{f['download_label']} <span aria-hidden="true">↓</span></a></div></div></section>'''
    values['BOARD_LINK'] = (f'<a class="text-link" href="{asset(data["board"])}" download>Download the full review board ↗</a>' if data.get('board') else '')
    source = (template / 'index.html').read_text()
    # Replace in a single pass so client copy cannot inject template substitutions.
    rendered = re.sub(r'@@([A-Z_]+)@@', lambda m: values[m[1]], source)
    output.mkdir(parents=True, exist_ok=True)
    (output/'assets').mkdir(exist_ok=True)
    (output/'index.html').write_text(rendered)
    for name in ('styles.css','app.js'):
        shutil.copy2(template/name, output/name)
    for name, path in assets.items():
        shutil.copy2(path, output/'assets'/name)
    (output/'.nojekyll').touch()
    print(f'Built {data["brand"]}: {output} ({len(assets)} selected assets)')

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('config')
    parser.add_argument('output')
    parser.add_argument('--overwrite', action='store_true', help='Update an inspected existing output without deleting files')
    args = parser.parse_args()
    build(args.config, args.output, args.overwrite)
