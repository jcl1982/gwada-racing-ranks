import { describe, expect, it, vi } from 'vitest';
import { createPrintWindow } from '@/utils/printWindow';

describe('createPrintWindow', () => {
  it('treats a crafted championship title as plain text without injecting scripts', () => {
    const printDoc = document.implementation.createHTMLDocument('');
    const fakeWindow = { document: printDoc } as unknown as Window;
    const openSpy = vi.spyOn(window, 'open').mockReturnValue(fakeWindow);

    const sourceEl = document.createElement('div');
    sourceEl.textContent = 'Classement Général';

    const maliciousTitle = '</title><script>window.__xss = true;</script>';
    const result = createPrintWindow(sourceEl, maliciousTitle, 'body { color: black; }');

    expect(result).toBe(fakeWindow);
    expect(printDoc.title).toBe(maliciousTitle);
    expect(printDoc.querySelectorAll('script').length).toBe(0);
    expect(printDoc.body.textContent).toContain('Classement Général');

    openSpy.mockRestore();
  });
});