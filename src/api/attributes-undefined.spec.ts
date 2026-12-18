import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

describe('gh-3307: setting an existing attribute to undefined', () => {
  it('(key, undefined) : should remove an existing attribute like null does', () => {
    const $ = load('<ul><li class="pear" foo="bar">Pear</li></ul>');
    const $pear = $('.pear');
    expect($pear.attr('foo')).toBe('bar');

    $pear.attr('foo', undefined);

    expect($pear.attr('foo')).toBeUndefined();
    expect($pear[0].attribs).not.toHaveProperty('foo');
  });
});
