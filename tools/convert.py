"""Convert a Design-canvas .dc.html flow into a standalone React+htm module.

Usage: python3 convert.py <in.dc.html> <ComponentName> <out.js> <out.css>
"""
import html
import re
import sys

NS = 'WatchVoteDesignSystem_c234e6.'
VOID = {'img', 'input', 'br', 'hr', 'meta', 'link', 'source', 'area', 'col', 'wbr'}

# /_blob/<id> -> local asset path (relative to index.html)
BLOBS = {
    '18bc076ce9f0f2b4c25771495d91478a': 'assets/img/watches/rolex-day-date-lapis-lazuli.webp',
    'a641013df9e110991e5ffefe4219de49': 'assets/img/watches/rolex-daytona-big-red.webp',
    'ce2cddc0f87e022855359218da654aac': 'assets/img/watches/brew-metric-chrono-taxi.webp',
    '84c85029f0fae7b0f8f1799cdbd93945': 'assets/img/watches/beaubleu-la-piece-moka.webp',
    '54c450fc9a822b30e62922cec70c2758': 'assets/img/avatars/avatar-2.jpg',
    'e3071a0988804c7f69c70e206ad42c87': 'assets/img/avatars/avatar-3.jpg',
    '167f5bc97068acdbe30eb23979784542': 'assets/img/avatars/avatar-4.jpg',
    'bdc5862d532883e427ddeb182f43d6ae': 'assets/img/avatars/avatar-john.png',
    'cfe4ba7b855d1c1bc04c8684131db3b2': 'assets/img/hero-bg.jpg',
    '52c46e6092d841e8dc3d0093029b4d77': 'assets/img/logos/horizontal-color-slogan.svg',
    'f78d90e87263a979abb698b68011ac77': 'assets/img/logos/horizontal-color.svg',
    '96de2ef124f97fc8e74196216ee0c868': 'assets/img/logos/icon-white-check.svg',
    '1dfd5ce8e25ea334c54631dbcab6ff42': 'assets/img/logos/icon-white-x.svg',
    '80c171851dd265068bc6d1e4a98c58cf': 'assets/img/logos/icon-color-check.svg',
    'a9b91db4ee141d7a8861304220e3fefc': 'assets/img/logos/icon-color-x.svg',
}


def map_blobs(s, prefix=''):
    # "/_blob/<id>#" is the base-path trick used in the canvas: point it at the logos folder.
    s = re.sub(r'/_blob/[0-9a-f]{32}#', prefix + 'assets/img/logos', s)

    def rep(m):
        i = m.group(1)
        if i not in BLOBS:
            raise SystemExit('unknown blob ' + i)
        return prefix + BLOBS[i]
    return re.sub(r'/_blob/([0-9a-f]{32})', rep, s)


TOKEN = re.compile(r'<(/?)([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|\'[^\']*\'))?)*)\s*(/?)>', re.S)
ATTR = re.compile(r'([^\s=>/]+)(?:\s*=\s*(?:"([^"]*)"|\'([^\']*)\'))?')
HOLE = re.compile(r'\{\{\s*(.*?)\s*\}\}')


def parse(src):
    root = {'tag': '#root', 'attrs': [], 'children': []}
    stack = [root]
    pos = 0
    for m in TOKEN.finditer(src):
        if m.start() > pos:
            stack[-1]['children'].append(src[pos:m.start()])
        pos = m.end()
        closing, tag, attrs, selfclose = m.group(1), m.group(2), m.group(3), m.group(4)
        if closing:
            node = stack.pop()
            assert node['tag'] == tag, (node['tag'], tag)
            continue
        al = [(a.group(1), a.group(2) if a.group(2) is not None else a.group(3)) for a in ATTR.finditer(attrs)]
        node = {'tag': tag, 'attrs': al, 'children': []}
        stack[-1]['children'].append(node)
        if not selfclose and tag.lower() not in VOID:
            stack.append(node)
    if pos < len(src):
        stack[-1]['children'].append(src[pos:])
    assert len(stack) == 1, [n['tag'] for n in stack]
    return root


def esc(s):
    return s.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')


def expr(e, scope):
    e = e.strip()
    if re.fullmatch(r'-?\d+(\.\d+)?|true|false|null', e):
        return e
    head = re.match(r'[A-Za-z_$][\w$]*', e).group(0)
    return e if head in scope else 'v.' + e


def camel(n):
    return re.sub(r'-([a-z])', lambda m: m.group(1).upper(), n)


def text_out(t, scope):
    out, pos = [], 0
    for m in HOLE.finditer(t):
        out.append(esc(html.unescape(t[pos:m.start()])))
        out.append('${' + expr(m.group(1), scope) + '}')
        pos = m.end()
    out.append(esc(html.unescape(t[pos:])))
    return ''.join(out)


def attr_out(name, val, scope):
    if val is None:
        return ' ' + name
    whole = HOLE.fullmatch(val.strip())
    if whole:
        return ' %s=${%s}' % (name, expr(whole.group(1), scope))
    return ' %s="%s"' % (name, text_out(val, scope).replace('"', '&quot;'))


def emit(node, scope, ind=0):
    if isinstance(node, str):
        return text_out(node, scope)
    tag, attrs = node['tag'], dict(node['attrs'])
    kids = lambda sc: ''.join(emit(c, sc, ind) for c in node['children'])
    if tag == 'sc-if':
        cond = expr(HOLE.fullmatch(attrs['value'].strip()).group(1), scope)
        return '${(%s) ? html`%s` : null}' % (cond, kids(scope))
    if tag == 'sc-for':
        lst = expr(HOLE.fullmatch(attrs['list'].strip()).group(1), scope)
        var = attrs['as']
        sc = scope | {var}
        return '${(%s || []).map((%s, %s_i) => html`<${Fragment} key=${%s_i}>%s<//>`)}' % (lst, var, var, var, kids(sc))
    if tag == 'x-import':
        comp = attrs.pop('component-from-global-scope')
        assert comp.startswith(NS), comp
        a = ''.join(attr_out(camel(k), v, scope) for k, v in node['attrs'] if k != 'component-from-global-scope')
        return '<${DS.%s}%s>%s<//>' % (comp[len(NS):], a, kids(scope))
    a = ''.join(attr_out(k, v, scope) for k, v in node['attrs'] if not k.startswith('hint-'))
    if tag.lower() in VOID:
        return '<%s%s />' % (tag, a)
    return '<%s%s>%s</%s>' % (tag, a, kids(scope), tag)


def main(src_path, name, out_js, out_css):
    src = open(src_path, encoding='utf-8').read()
    helmet = re.search(r'<helmet>(.*?)</helmet>', src, re.S).group(1)
    css = re.search(r'<style>(.*?)</style>', helmet, re.S).group(1).strip()
    body = re.search(r'</helmet>(.*?)</x-dc>', src, re.S).group(1).strip()
    script = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', src, re.S).group(1)
    cls = re.search(r'class Component extends DCLogic \{(.*)\}\s*$', script.strip(), re.S).group(1)

    body = map_blobs(body)
    cls = map_blobs(cls)
    css = map_blobs(css, prefix='../../')  # CSS lives in assets/css/

    if 'Mobile' in name:
        # The canvas artboard is a fixed 390 x 844 frame. On a real phone, fill the screen instead.
        body = body.replace('width: 390px; min-height: 844px', 'width: 100%; min-height: 100vh', 1)

    tree = parse(body)
    tpl = ''.join(emit(c, frozenset()) for c in tree['children'])

    js = f'''/*
 * {name}: Watch of the Week prototype ({'desktop, 1440 fluid' if 'Desktop' in name else 'mobile, 390'}).
 * Generated from the Claude Design canvas source ({src_path.split('/')[-1]}) by tools/convert.py.
 * State and copy live in renderVals(); markup lives in render().
 */
(function () {{
  'use strict';
  const {{ html, DS, DCLogic, Fragment }} = window.WV;

  class {name} extends DCLogic {{{cls}
    render() {{
      const v = this.renderVals();
      return html`{tpl}`;
    }}
  }}

  window.WV.{name} = {name};
}})();
'''
    open(out_js, 'w', encoding='utf-8').write(js)
    open(out_css, 'w', encoding='utf-8').write(f'/* {name} styles, extracted from the canvas source. */\n' + css + '\n')


if __name__ == '__main__':
    main(*sys.argv[1:])
