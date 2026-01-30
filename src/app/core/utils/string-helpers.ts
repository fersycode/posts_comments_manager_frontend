export class StringHelpers {
  static truncate(text: string, length: number = 100, ellipsis: string = '...'): string {
    if (!text || text.length <= length) {
      return text;
    }
    return text.substring(0, length).trim() + ellipsis;
  }

  static capitalize(text: string): string {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }

  static capitalizeWords(text: string): string {
    if (!text) return '';
    return text
      .split(' ')
      .map((word) => this.capitalize(word))
      .join(' ');
  }

  static slugify(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  static excerpt(text: string, maxLength: number = 150): string {
    if (!text || text.length <= maxLength) {
      return text;
    }

    const trimmed = text.substring(0, maxLength);
    const lastSpace = trimmed.lastIndexOf(' ');

    return lastSpace > 0 ? trimmed.substring(0, lastSpace) + '...' : trimmed + '...';
  }

  static wordCount(text: string): number {
    if (!text) return 0;
    return text.trim().split(/\s+/).length;
  }

  static readingTime(text: string, wordsPerMinute: number = 200): number {
    const words = this.wordCount(text);
    return Math.ceil(words / wordsPerMinute);
  }

  static removeHtml(text: string): string {
    return text.replace(/<[^>]*>/g, '');
  }

  static isValidEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  static highlightText(text: string, searchTerm: string): string {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }
}
