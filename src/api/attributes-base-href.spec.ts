import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

const html = `
  <head><base href="/sub/dir/"></head>
  <body>
    <a id="a" href="p.html">a</a>
    <area id="area" href="p.html">
    <script id="script" src="j.js"></script>
  </body>`;

describe('.prop resolves URLs like the DOM (gh-5384)', () => {
  it('("href") : should resolve against the first <base href> in the document', () => {
    const $ = load(html, {
      baseURI: 'https://example.com/base/page.html',
    });

    expect($('#a').prop('href')).toBe('https://example.com/sub/dir/p.html');
  });

  it('("href") : should resolve <area href>', () => {
    const $ = load(html, {
      baseURI: 'https://example.com/base/page.html',
    });

    expect($('#area').prop('href')).toBe('https://example.com/sub/dir/p.html');
  });

  it('("src") : should resolve <script src>', () => {
    const $ = load(html, {
      baseURI: 'https://example.com/base/page.html',
    });

    expect($('#script').prop('src')).toBe('https://example.com/sub/dir/j.js');
  });

  it('("href") : should resolve <base href> against the document URL, not itself', () => {
    const $ = load(html, {
      baseURI: 'https://example.com/base/page.html',
    });

    expect($('base').prop('href')).toBe('https://example.com/sub/dir/');
  });

  it('("href") : should ignore <base href> in XML mode', () => {
    const $ = load(html, {
      baseURI: 'https://example.com/base/page.html',
      xmlMode: true,
    });

    expect($('#a').prop('href')).toBe('https://example.com/base/p.html');
  });
});
