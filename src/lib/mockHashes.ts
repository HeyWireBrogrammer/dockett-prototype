// Generate realistic-looking hex hashes for SCTs and proof steps
// Uses a simple deterministic hash-like function seeded by string input

export function generateHash(seed: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }

  // Generate 64 hex chars from the seed by iterating
  let result = '0x';
  let current = hash;
  for (let i = 0; i < 64; i++) {
    current = Math.imul(current, 0x5bd1e995) ^ (current >>> 15);
    result += ((current >>> 0) % 16).toString(16);
  }
  return result;
}

export function truncateHash(hash: string, chars: number = 8): string {
  return `${hash.slice(0, chars + 2)}...`;
}
