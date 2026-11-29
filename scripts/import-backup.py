#!/usr/bin/env python3
"""Import the old documentation, retaining byte-for-byte source copies.

Usage: python scripts/import-backup.py path/to/verified-backup.tar.gz
Requires scripts/requirements-import.txt. Not run by production builds.
"""
import hashlib
import json
import posixpath
import re
import sys
import tarfile
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit, urlunsplit

from bs4 import BeautifulSoup
from markdownify import markdownify

ROOT = Path(__file__).resolve().parents[1]
BASE_COMMIT = '2cbfecc320e1f79b2818f9e8c5d7fe66bd1fb327'


def digest(data):
    return hashlib.sha256(data).hexdigest()


def classify(name):
    if name in ('docs/ROADMAP.md', 'docs/FUTURE_3_11.md'):
        return 'Native 3.11 reference', 'route', 'native-3.11'
    if name.startswith('errors/'):
        return 'Error reference', 'help', 'historical'
    if name.startswith(('mozhi-pkg/pkg/', 'pkg/physics/')):
        return 'Package library', 'code', 'historical'
    if name.startswith(('examples/', 'templates/')):
        return 'Examples & templates', 'zap', 'historical'
    if name.startswith('site/content/developers/'):
        return 'Developer handbook', 'terminal', 'historical'
    if name.startswith('site/content/users/'):
        return 'User handbook', 'book', 'historical'
    if name in ('docs/WEB_GUIDE.md', 'docs/BUILD.md', 'docs/APP_GUIDE.md', 'docs/packages.md'):
        return 'Build, web & apps', 'terminal', 'historical'
    if name in ('spec.md', 'docs/spec.md', 'LANGUAGE_REFERENCE.md', 'docs/syntax-v250.md'):
        return 'Language reference', 'variable', 'historical'
    if name.endswith('.html'):
        return 'Archived web pages', 'book', 'historical'
    return 'Legacy guides & tooling', 'book', 'historical'


def slug_for(name):
    return 'reference-' + re.sub(r'[^a-z0-9]+', '-', name.rsplit('.', 1)[0].lower()).strip('-') + ('-html' if name.endswith('.html') else '')


def get_title(name, source):
    if name.endswith('.md'):
        title = re.search(r'^#\s+(.+?)\s*#*\s*$', source, re.M)
        text = title.group(1) if title else name.rsplit('/', 2)[-2] if '/' in name else name
    else:
        soup = BeautifulSoup(source, 'html.parser')
        el = soup.select_one('main h1') or soup.h1 or soup.title
        text = el.get_text(' ', strip=True) if el else name
    text = re.sub(r'[*`]', '', text)
    code = PurePosixPath(name).stem
    if name.startswith('errors/') and re.fullmatch(r'[A-Z]+[0-9]+', code) and code not in text:
        text = code + ' — ' + text
    return text.strip()


def main(archive):
    files = {}
    skipped = []
    with tarfile.open(archive, 'r:gz') as tar:
        for member in tar.getmembers():
            path = PurePosixPath(member.name)
            if path.is_absolute() or '..' in path.parts or not member.isfile():
                raise ValueError('Unsafe archive member: ' + member.name)
            data = tar.extractfile(member).read()
            if data.startswith(b'\x7fELF'):
                skipped.append({'path': member.name, 'reason': 'Compiled executable; not documentation'})
                continue
            files[member.name] = data
    documents = {name: slug_for(name) for name in files if name.endswith(('.md', '.html'))}
    if len(set(documents.values())) != len(documents):
        raise ValueError('Duplicate generated document slug')

    def resolve_link(href, source):
        parts = urlsplit(href)
        if href.startswith(('#', 'mailto:', 'data:', 'tel:')):
            return href
        target = None
        if parts.netloc:
            if parts.netloc == 'crossberry-in.github.io' and parts.path.startswith('/mozhi-doc/'):
                target = parts.path[len('/mozhi-doc/'):]
            elif parts.netloc in ('github.com', 'raw.githubusercontent.com'):
                match = re.match(r'^/crossberry-in/mozhi-doc/(?:(?:blob|raw)/)?(?:main|master)/(.+)$', parts.path)
                if match:
                    target = match.group(1)
            if target is None:
                return href
        else:
            target = posixpath.normpath(posixpath.join(posixpath.dirname(source), unquote(parts.path)))
            if parts.path.startswith('/'):
                target = unquote(parts.path).lstrip('/')
        target = unquote(target).rstrip('/')
        candidates = [target, target + '.html', target + '/README.md', target + '/index.html']
        found = next((candidate for candidate in candidates if candidate in files), None)
        if found in documents:
            return urlunsplit(('', '', '/docs/' + documents[found] + '/', parts.query, parts.fragment))
        if found:
            return urlunsplit(('', '', '/reference/' + found, parts.query, parts.fragment))
        return urlunsplit(('https', 'github.com', '/crossberry-in/mozhi-doc/blob/' + BASE_COMMIT + '/' + target, parts.query, parts.fragment))

    def rewrite_markdown(source, filename):
        # Fenced examples are preserved literally; only prose links are rewritten.
        pieces = re.split(r'(^```[^\n]*\n[\s\S]*?^```\s*$)', source, flags=re.M)
        for i in range(0, len(pieces), 2):
            pieces[i] = re.sub(r'(\]\()([^\s)]+)([^)\n]*\))', lambda m: m[1] + resolve_link(m[2], filename) + m[3], pieces[i])
        return ''.join(pieces)

    entries = []
    for order, (name, slug) in enumerate(documents.items(), 100):
        source = files[name].decode('utf8')
        title = get_title(name, source)
        section, icon, scope = classify(name)
        anchor_titles = {}
        if name.endswith('.html'):
            soup = BeautifulSoup(source, 'html.parser')
            body = soup.find('main') or soup.body or soup
            anchor_titles = {h['id']: h.get_text(' ', strip=True) for h in body.select('h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]')}
            for el in list(body.select('script, style, nav, aside, header, footer, button, .md-drawer, .sidebar, .msym, .crumb, .md-code-head')):
                el.decompose()
            for link in body.find_all('a', href=True):
                link['href'] = resolve_link(link['href'], name)
            for image in body.find_all('img', src=True):
                image['src'] = resolve_link(image['src'], name)
            for pre in body.find_all('pre'):
                pre['class'] = ['language-' + (pre.get('data-lang') or 'text')]
            def language(pre):
                return (pre.get('class') or ['language-text'])[0].replace('language-', '')
            content = markdownify(str(body), heading_style='ATX', code_language_callback=language, bullets='-')
        else:
            # Keep original frontmatter in the source download, not as article text.
            content = re.sub(r'\A---\s*\n[\s\S]*?\n---\s*\n', '', source, count=1)
            content = rewrite_markdown(content, name)
        # A single page title is supplied by the application shell.
        content = re.sub(r'\A\s*# [^\n]*\n', '', content, count=1).strip() + '\n'
        description = ('Recorded native 3.11.0 scope and plans' if scope == 'native-3.11' else 'Historical documentation; release-specific behavior') + ' · ' + name
        if name in ('spec.md', 'docs/spec.md'):
            anchor_titles['15-package-manager'] = '15. Package Manager (mzpkg)'
        metadata = {'anchorTitles': anchor_titles, 'title': title, 'description': description, 'section': section, 'icon': icon, 'order': order, 'sourcePath': name, 'scope': scope, 'imported': True}
        # JSON scalar values are valid YAML, without hand-escaping source titles.
        frontmatter = '\n'.join(key + ': ' + json.dumps(value, ensure_ascii=False) for key, value in metadata.items())
        output = '---\n' + frontmatter + '\n---\n\n' + content
        path = ROOT / 'content' / (slug + '.md')
        path.write_text(output)
        entries.append({'source': name, 'slug': slug, 'href': '/docs/' + slug + '/', 'scope': scope, 'sha256': digest(files[name]), 'contentSha256': digest(output.encode())})

    originals = []
    for name, data in files.items():
        path = ROOT / 'public' / 'reference' / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
        originals.append({'path': name, 'sha256': digest(data), 'bytes': len(data)})
    manifest = {'sourceCommit': BASE_COMMIT, 'documents': entries, 'files': originals, 'excluded': skipped, 'policy': 'All Markdown and HTML pages imported. All non-executable source files and image assets preserved byte-for-byte. Compiled binaries and the backup archive itself are not published.'}
    (ROOT / 'public' / 'reference' / 'migration-manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
    redirects = ['# Historical documentation URLs → migrated pages. Generated by import-backup.py.']
    for entry in entries:
        redirects.append('/' + entry['source'] + ' ' + entry['href'] + ' 301')
        if entry['source'].endswith('.html'):
            redirects.append('/' + entry['source'][:-5] + ' ' + entry['href'] + ' 301')
    (ROOT / 'public' / '_redirects').write_text('\n'.join(redirects) + '\n')
    print(f'Imported {len(entries)} pages; preserved {len(originals)} original files; excluded {len(skipped)} compiled binaries.')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(sys.argv[1])
