import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

describe('prop(tagName) and prop(nodeName) case', () => {
  it('should keep the qualified name as written in XML mode', () => {
    const $ = load('<feed><Entry/></feed>', { xml: true });
    expect($('Entry').prop('tagName')).toBe('Entry');
    expect($('Entry').prop('nodeName')).toBe('Entry');
  });

  it('should keep the qualified name of SVG elements in HTML mode', () => {
    const $ = load('<svg><foreignObject></foreignObject></svg><div></div>');
    expect($('svg').prop('tagName')).toBe('svg');
    expect($('svg').children().prop('tagName')).toBe('foreignObject');
    expect($('div').prop('tagName')).toBe('DIV');
  });
});
