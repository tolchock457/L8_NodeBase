function normalizeForSort(str) {
  return String(str).replace(/\s+/g, '').toLowerCase();
}

function sortStringsWithoutSpaces(arr, compareFn) {
  if (!Array.isArray(arr)) {
    throw new TypeError('Ожидается массив строк');
  }

  return [...arr].sort((a, b) => {
    const normA = normalizeForSort(a);
    const normB = normalizeForSort(b);
    if (compareFn) {
      return compareFn(normA, normB);
    }
    return normA.localeCompare(normB, 'ru', { sensitivity: 'base' });
  });
}

module.exports = {
  sortStringsWithoutSpaces,
};