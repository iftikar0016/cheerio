import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

describe('$(...)', () => {
  describe('empty attribute removal (gh-4395)', () => {
    it('.removeClass: should remove the class attribute when no classes remain', () => {
      const $ = load('<p class="my-class">Hello World</p>', { xml: true });
      $('p').removeClass('my-class');
      expect($.html()).toBe('<p>Hello World</p>');
    });

    it('.css: should remove the style attribute when no properties remain', () => {
      const $ = load('<p style="color: red;">Hello World</p>', { xml: true });
      $('*').css('color', '');
      expect($.html()).toBe('<p>Hello World</p>');
    });
  });
});
