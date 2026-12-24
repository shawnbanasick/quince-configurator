// Remove DIV wrappers without joining adjacent words. Preserve inline tags.
// Handle both literal tags and the historic doubled placeholder form.
export const stripHtmlDivs = (text: string): string =>
  text
    .replace(/{{{div}}}{{{div}}}|{{{\/div}}}{{{\/div}}}/gi, "")
    .replace(/<\/div\s*>[ \t]*<div(?:\s[^<>]*?)?>/gi, " ")
    .replace(/<\/?div(?:\s[^<>]*?)?>/gi, "");
