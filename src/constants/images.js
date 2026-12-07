const files = import.meta.glob('../assets/img/*.webp', { eager: true, import: 'default' });

export const images = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url]));
