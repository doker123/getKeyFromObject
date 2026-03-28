
export function getKeys(obj) {
  const allKeys = [];
  const keys = Object.keys(obj);
  for (const key of keys) {
    if (key === 'id') continue;

    const value = obj[key];
    if (isEmpty(value)) continue;

    if (value && typeof value === 'object' && !Array.isArray(value)) {
      const nestedKeys = getKeys(value);
      for (const nestedKey of nestedKeys) {
        allKeys.push(`${key}.${nestedKey}`);
      }
    } else {
      allKeys.push(key);
    }
  }
  return allKeys;
}

function isEmpty(val) {
  if (val == null) return true;
  if (typeof val === 'string') return val.trim() === '';
  if (Array.isArray(val)) return val.length === 0;

  if (typeof val === 'object') {
    return Object.keys(val).length === 0;
  }
  return false;
}