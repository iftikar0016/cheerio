import type { Element } from 'domhandler';
import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

describe('.closest document order', () => {
  it('returns results in document order for a reversed prevAll() selection', () => {
    const $ = load(
      '<ul><li class="apple"></li><li class="orange"></li><li class="pear"></li></ul>',
    );
    const classes = $('.pear')
      .prevAll()
      .closest('li')
      .map((_, el) => $(el).attr('class'))
      .get();
    expect(classes).toEqual(['apple', 'orange']);
  });

  it('returns closest ancestors in document order for a reversed descendant selection', () => {
    const $ = load(
      '<section><p class="one"><span class="x"></span></p><p class="two"><span class="y"></span></p></section>',
    );
    const reversed = $('span').toArray().reverse() as Element[];
    const classes = $(reversed)
      .closest('p')
      .map((_, el) => $(el).attr('class'))
      .get();
    expect(classes).toEqual(['one', 'two']);
  });
});
