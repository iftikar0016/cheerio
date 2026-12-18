import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

describe('.val (checkbox and radio inputs)', () => {
  it('(values): on checkbox should check the inputs whose value is in the array', () => {
    const $ = load(
      '<input type="checkbox" value="1" checked><input type="checkbox" value="2">',
    );
    $('input').val(['2']);
    const [first, second] = $('input').toArray();
    expect($(first).attr('value')).toBe('1');
    expect($(first).attr('checked')).toBeUndefined();
    expect($(second).attr('value')).toBe('2');
    expect($(second).attr('checked')).toBeDefined();
  });

  it('(values): on radio should check the input whose value is in the array', () => {
    const $ = load(
      '<input type="radio" name="r" value="a" checked><input type="radio" name="r" value="b">',
    );
    $('input').val(['b']);
    const [first, second] = $('input').toArray();
    expect($(first).attr('value')).toBe('a');
    expect($(first).attr('checked')).toBeUndefined();
    expect($(second).attr('value')).toBe('b');
    expect($(second).attr('checked')).toBeDefined();
  });
});
