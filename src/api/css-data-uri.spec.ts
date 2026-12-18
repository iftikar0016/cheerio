import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

describe('$(...)', () => {
  describe('.css', () => {
    const svgUrl = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg'/>")`;

    it('should not split a data URI whose text after ; contains a colon (gh-5410)', () => {
      const $ = load('<div></div>');
      const $div = $('div');
      $div.attr('style', `background:${svgUrl}`);

      expect($div.css()).toStrictEqual({ background: svgUrl });
    });

    it('should keep such a data URI intact when an unrelated property is set (gh-5410)', () => {
      const $ = load('<div></div>');
      const $div = $('div');
      $div.attr('style', `background:${svgUrl}`);

      $div.css('color', 'red');

      expect($div.css('background')).toBe(svgUrl);
      expect($div.css('color')).toBe('red');
    });

    it('should not split a quoted value containing ; and : (gh-5410)', () => {
      const $ = load(`<li style="content: 'a;b:c'"></li>`);

      expect($('li').css()).toStrictEqual({ content: `'a;b:c'` });
    });
  });
});
