import { describe, expect, it } from 'vitest';
import { isHeic } from './images';

describe('isHeic', () => {
  it('knows an iPhone photo by its type or, when the browser gives none, its name', () => {
    expect(isHeic(new Blob([], { type: 'image/heic' }))).toBe(true);
    expect(isHeic(new Blob([], { type: 'image/heif' }))).toBe(true);
    expect(isHeic(new Blob([]), 'IMG_0042.HEIC')).toBe(true);
    expect(isHeic(new Blob([]), 'photos/beach.heif')).toBe(true);
    expect(isHeic(new Blob([], { type: 'image/jpeg' }), 'beach.jpg')).toBe(false);
  });
});
