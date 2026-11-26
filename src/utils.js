/**
 * Gera a URL relativa correspondente ao nome da página
 * @param {string} pageName 
 * @returns {string}
 */
export function createPageUrl(pageName) {
  if (!pageName || pageName === 'Home') return '/';
  if (pageName.includes('?')) {
    const [page, query] = pageName.split('?');
    return `/${page.replace(/ /g, '-')}${query ? `?${query}` : ''}`;
  }
  return `/${pageName.replace(/ /g, '-')}`;
}
