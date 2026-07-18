import type { Article, ArticleType } from '../types/portfolio';

export const getFeaturedArticles = (articles: Article[]) =>
  articles.filter(a => a.featured);

export const getArticlesByType = (articles: Article[], type: ArticleType) =>
  articles.filter(a => a.type === type);

export const getArticlesByTag = (articles: Article[], tag: string) =>
  articles.filter(a => a.tags.includes(tag));

export const getArticleById = (articles: Article[], id: string) =>
  articles.find(a => a.id === id);

export const getAllTags = (articles: Article[]) =>
  [...new Set(articles.flatMap(a => a.tags))];

export const typeLabels: Record<ArticleType, string> = {
  peerspot: 'PEERSPOT REVIEW',
  casestudy: 'CASE STUDY',
  bugbounty: 'BUG BOUNTY',
  writeup: 'WRITE-UP',
};

export const typeColors: Record<ArticleType, string> = {
  peerspot: '#00ff41',
  casestudy: '#00ffff',
  bugbounty: '#ff00ff',
  writeup: '#ffff00',
};

export function getLinkLabel(article: { link?: string; linkLabel?: string }): string {
  if (article.linkLabel) return article.linkLabel;
  if (!article.link) return 'VIEW PUBLICATION';
  try {
    const host = new URL(article.link).hostname.replace('www.', '');
    if (host.includes('peerspot')) return 'READ FULL REVIEW ON PEERSPOT';
    if (host.includes('linkedin')) return 'VIEW PUBLICATION ON LINKEDIN';
    if (host.includes('qualys')) return 'READ ON QUALYS';
    if (host.includes('github')) return 'VIEW ON GITHUB';
    if (host.includes('medium')) return 'READ ON MEDIUM';
    const parts = host.split('.');
    const domain = parts[parts.length - 2]?.toUpperCase() ?? host.toUpperCase();
    return `VIEW PUBLICATION ON ${domain}`;
  } catch {
    return 'VIEW PUBLICATION';
  }
}
