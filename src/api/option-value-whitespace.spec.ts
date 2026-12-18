import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

const markup =
  '<form><select name="fruit"><option selected>\n  Red   Orange\n</option></select></form>';

describe('option without a value attribute', () => {
  it('select .val() should use the collapsed option text', () => {
    const $ = load(markup);
    expect($('select').val()).toBe('Red Orange');
  });

  it('option .attr("value") should use the collapsed option text', () => {
    const $ = load(markup);
    expect($('option').attr('value')).toBe('Red Orange');
  });

  it('serializeArray should use the collapsed option text', () => {
    const $ = load(markup);
    expect($('form').serializeArray()).toStrictEqual([
      { name: 'fruit', value: 'Red Orange' },
    ]);
  });

  it('select .val(value) should select the option by its collapsed text', () => {
    const $ = load(markup);
    $('select').val('Red Orange');
    expect($('option').attr('selected')).toBeDefined();
  });
});
