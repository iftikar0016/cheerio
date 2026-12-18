import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

describe('selected disabled options', () => {
  it('(val): multiple select should leave out selected disabled options and options in disabled optgroups', () => {
    const $ = load(
      '<form><select name="choice" multiple>' +
        '<option selected disabled value="a">a</option>' +
        '<optgroup disabled><option selected value="b">b</option></optgroup>' +
        '<option selected value="c">c</option></select></form>',
    );

    expect($('select').val()).toStrictEqual(['c']);
  });

  it('(val): single select should not return a selected disabled option', () => {
    const $ = load(
      '<select name="choice"><option selected disabled value="a">a</option>' +
        '<option value="b">b</option></select>',
    );

    expect($('select').val()).not.toBe('a');
  });

  it('(serialize): should leave selected disabled options out of form data', () => {
    const $ = load(
      '<form><select name="choice" multiple>' +
        '<option selected disabled value="a">a</option>' +
        '<optgroup disabled><option selected value="b">b</option></optgroup>' +
        '<option selected value="c">c</option></select></form>',
    );

    expect($('form').serialize()).toBe('choice=c');
  });
});
