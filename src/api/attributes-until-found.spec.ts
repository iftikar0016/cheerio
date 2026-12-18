import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

describe('.attr (hidden="until-found")', () => {
  it('(hidden=until-found) : should preserve the until-found value', () => {
    const $ = load('<div id="hidden-until-found" hidden="until-found"></div>');
    expect($('#hidden-until-found').attr('hidden')).toBe('until-found');
  });
});
