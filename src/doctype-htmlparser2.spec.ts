import { parseDocument } from 'htmlparser2';
import { describe, expect, it } from 'vitest';
import { load } from './index.js';

describe('.load with a pre-parsed htmlparser2 document', () => {
  it('should render the doctype without mutilating it (gh-4068)', () => {
    const html = '<!DOCTYPE html><html></html>';
    const $ = load(parseDocument(html, {}));

    expect($.html()).toBe(html);
  });
});
