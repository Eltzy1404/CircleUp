
export function formatCurrentTime() {
  return new Date()
    .toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    .replace('.', ':');
}

export function getUserInitials(name = 'CU') {
  const parts = String(name || 'CU')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'CU';
  return parts
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

// ============================================================================
// BRAND MARK, GOOGLE ICON & MASCOT ARTWORKS (INLINE SVG)
// ============================================================================
