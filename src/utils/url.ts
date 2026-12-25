// A URL is "http(s)://" plus anything without whitespace; everything else is a search term.
// (The previous domain-name regex rejected valid URLs whose path contains (), @ or non-ASCII chars.)
export const checkURL = (str: string): boolean => /^https?:\/\/\S+$/i.test(str);
