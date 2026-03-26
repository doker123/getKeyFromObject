
export function getKeys(obj) {
  const allKeys = [];
  for (let i = 0; i < Object.keys(obj).length; i++) {
    const key = Object.keys(obj)[i];
    const value = obj[key];

    if (key !== 'id') {
      const emptyCheck1 = isEmpty(value);
      if (emptyCheck1 === true) {

        continue;
      }

      const isObj = typeof value === 'object';
      const isArr = Array.isArray(value);
      const notNull = value !== null;

      if (isObj && notNull && !isArr) {
        
        const nestedResult = getKeys(value);
        for (let j = 0; j < nestedResult.length; j++) {
          const nestedKey = nestedResult[j];

          
          const combinedKey = key + '.' + nestedKey;

          
          allKeys.push(combinedKey);
        }
      } else {
        
        allKeys.push(key);
      }
    }
  }

  
  return allKeys;
}

function isEmpty(val) {

  const checkNull = val == null;
  if (checkNull === true) {
    return true;
  }

  // Проверка на пустую строку
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (trimmed === '') {
      return true;
    }
  }

  if (Array.isArray(val)) {
    if (val.length === 0) {
      return true;
    }
  }

  const isObjectType = typeof val === 'object' && val !== null;
  if (isObjectType) {
    const keysCount = Object.keys(val).length;
    if (keysCount === 0) {
      return true;
    }
  }
  return false;
}