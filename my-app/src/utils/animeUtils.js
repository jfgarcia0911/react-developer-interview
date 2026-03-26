  export function formatDuration(anime) {
  if (!anime?.duration) return 'Unknown';
  if (anime.type === 'TV') return anime.duration.replace('per ep', '/ep');
  return anime.duration;
}