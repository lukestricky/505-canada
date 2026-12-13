import { marked } from 'https://cdn.jsdelivr.net/npm/marked@12.0.2/+esm';
import DOMPurify from 'https://cdn.jsdelivr.net/npm/dompurify@3.1.6/+esm';
import { ROOT } from './dom.js';

// Site-relative images (legacy posts) resolve against the site root, not the current page.
DOMPurify.addHook('afterSanitizeAttributes', n => {
  if (n.tagName === 'IMG') { const s = n.getAttribute('src') || ''; if (s.startsWith('content/')) n.setAttribute('src', ROOT + s); n.setAttribute('loading', 'lazy'); }
  if (n.tagName === 'A' && n.getAttribute('href')?.startsWith('http')) n.setAttribute('rel', 'noopener noreferrer');
});

export const renderMd = md => DOMPurify.sanitize(marked.parse(md || '', { gfm: true, breaks: false }));
