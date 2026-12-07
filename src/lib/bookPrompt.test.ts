import { describe, expect, it } from 'vitest';
import { FAMILY_DOC_PROMPT, promptBody } from './bookPrompt';

describe('family document prompt', () => {
  it('drops the maintainers’ header and ends with the schema the importer reads', () => {
    expect(promptBody('<!-- notes -->\n---\nHello\n')).toBe('Hello');
    expect(FAMILY_DOC_PROMPT.startsWith('I’ve attached'.replace('’', "'"))).toBe(true);
    expect(FAMILY_DOC_PROMPT).not.toContain('maintainers');
    const schema = JSON.parse(FAMILY_DOC_PROMPT.slice(FAMILY_DOC_PROMPT.lastIndexOf('```json') + 7, FAMILY_DOC_PROMPT.lastIndexOf('```')));
    expect(schema.properties.bundle_version.const).toBe('1.0');
  });
});

describe('the photo option', () => {
  it('adds the crop-and-zip instructions to either prompt, and nothing without photos', async () => {
    const { familyPrompt, BOOK_PROMPT } = await import('./bookPrompt');
    expect(familyPrompt('json', false)).toBe(FAMILY_DOC_PROMPT);
    expect(familyPrompt('json', true)).toContain('photos/photo-list.csv');
    expect(familyPrompt('json', true)).toContain('firstname_lastname_pNNN_n.jpg');
    expect(familyPrompt('ged', true).startsWith(BOOK_PROMPT.trimEnd())).toBe(true);
    expect(familyPrompt('ged', true)).toContain('2 FILE photos/<name>');
  });
});
