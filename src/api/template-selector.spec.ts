import { describe, expect, it } from 'vitest';
import { cheerio } from '../__fixtures__/fixtures.js';

describe('$(...)', () => {
  describe('template contents', () => {
    it('() : should not match elements inside a template', () => {
      const $ = cheerio.load(`<template id="temp">
  <div id="insert">
    <p>In a template</p>
  </div>
</template>
<div id="container"></div>`);

      expect($('#insert').length).toBe(0);
      expect($('template p').length).toBe(0);
    });
  });
});
