import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

describe('positional selectors in is(), has() and *Until()', () => {
  const listHtml =
    '<ul id="list"><li id="a">A</li><li id="b">B</li><li id="c">C</li><li id="d">D</li></ul>';

  const drinksHtml =
    '<ul id="drinks"><li class="beer">Beer</li><li class="juice">Juice</li><li class="milk">Milk</li><li class="water">Water</li><li class="cider">Cider</li></ul>';

  describe('.is() with positional pseudo-classes', () => {
    it('should resolve :first against the document', () => {
      const $ = load(listHtml);
      expect($('#b').is('li:first')).toBe(false);
    });

    it('should resolve :last against the document', () => {
      const $ = load(listHtml);
      expect($('#b').is('li:last')).toBe(false);
    });

    it('should resolve :eq() against the document', () => {
      const $ = load(listHtml);
      expect($('#b').is('li:eq(1)')).toBe(true);
    });

    it('should resolve :even against the document', () => {
      const $ = load(listHtml);
      expect($('#b').is('li:even')).toBe(false);
    });

    it('should resolve :odd against the document', () => {
      const $ = load(listHtml);
      expect($('#b').is('li:odd')).toBe(true);
    });

    it('should resolve :not(:first) against the document', () => {
      const $ = load(listHtml);
      expect($('#b').is('li:not(:first)')).toBe(true);
    });
  });

  describe('.has() with positional pseudo-classes', () => {
    it('should not throw for :first', () => {
      const $ = load(listHtml);
      expect(() => $('#list').has('li:first')).not.toThrow();
    });
  });

  describe('.nextUntil() and .prevUntil() with positional stop selectors', () => {
    it('should stop at the document-wide last li for nextUntil', () => {
      const $ = load(drinksHtml);
      const elems = $('.beer').nextUntil('li:last');
      expect(elems).toHaveLength(3);
      expect(elems.eq(0).hasClass('juice')).toBe(true);
      expect(elems.eq(1).hasClass('milk')).toBe(true);
      expect(elems.eq(2).hasClass('water')).toBe(true);
    });

    it('should stop at the document-wide first li for prevUntil', () => {
      const $ = load(drinksHtml);
      const elems = $('.cider').prevUntil('li:first');
      expect(elems).toHaveLength(3);
      expect(elems.eq(0).hasClass('water')).toBe(true);
      expect(elems.eq(1).hasClass('milk')).toBe(true);
      expect(elems.eq(2).hasClass('juice')).toBe(true);
    });
  });
});
