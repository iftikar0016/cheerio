import { describe, expect, it } from 'vitest';
import { load } from '../index.js';

describe(':scope selector', () => {
  it('should match direct children of the root nodes in xml mode (gh-4509)', () => {
    const html = `
<collection>
  <id value="a"/>
  <relatedCollections>
    <collection>
      <id value="a1"/>
    </collection>
  </relatedCollections>
</collection>
<collection>
  <id value="b"/>
  <relatedCollections>
    <collection>
      <id value="b1"/>
    </collection>
  </relatedCollections>
</collection>
`;
    const $ = load(html, { xml: true }, false);

    const values = $(':scope> collection > id')
      .map((_, el) => $(el).attr('value'))
      .get();

    expect(values).toEqual(['a', 'b']);
  });
});
