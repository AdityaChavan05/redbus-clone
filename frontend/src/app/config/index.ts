function resolveApiBaseUrl(): string {
  if (typeof window !== 'undefined' && window.location) {
    if (window.location.port === '4200') {
      return 'http://localhost:5000/';
    }
    if (window.location.origin && window.location.origin.startsWith('http')) {
      return window.location.origin.replace(/\/?$/, '/');
    }
  }
  return 'http://localhost:5000/';
}

export const url: string = resolveApiBaseUrl();
