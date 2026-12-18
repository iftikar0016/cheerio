import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

describe('gh-3237: .attr("value") on valueless <option>', () => {
  it('(valid key) : option without a value attribute should get undefined', () => {
    const $ = load(`
<select class="govuk-select" id="colors" name="colors">
  <option>Red</option>
  <option>Green</option>
  <option>Blue</option>
</select>
`);

    expect($('option:first-child').attr('value')).toBeUndefined();
  });

  it('(valid key) : option with explicit empty value should still get its value', () => {
    const $ = load('<select><option value="">Choose</option></select>');

    expect($('option').eq(0).attr('value')).toBe('');
  });
});
