export function HashMap() {
  let loadFactor = 0.75;
  let capacity = 16;
  let buckets = new Array(capacity);
  let size = 0;

  const hash = (key) => {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % capacity;
    }

    return hashCode;
  };

  const checkIndex = (index) => {
    if (index < 0 || index >= capacity) {
      throw new Error("Trying to access index out of bounds");
    }
  };

  const resize = () => {
    const oldBuckets = buckets;

    capacity *= 2;
    buckets = new Array(capacity);
    size = 0;

    for (let bucket of oldBuckets) {
      if (!bucket) continue;

      for (let entry of bucket) {
        set(entry.key, entry.value);
      }
    }
  };

  const set = (key, value) => {
    const index = hash(key);
    checkIndex(index);

    if (!buckets[index]) {
      buckets[index] = [];
    }

    const bucket = buckets[index];

    for (let entry of bucket) {
      if (entry.key === key) {
        entry.value = value;
        return;
      }
    }

    bucket.push({ key, value });
    size++;

    if (size / capacity > loadFactor) {
      resize();
    }
  };

  const get = (key) => {
    const index = hash(key);
    checkIndex(index);

    const bucket = buckets[index];
    if (!bucket) return null;

    for (let entry of bucket) {
      if (entry.key === key) {
        return entry.value;
      }
    }

    return null;
  };

  const has = (key) => {
    const index = hash(key);
    checkIndex(index);

    const bucket = buckets[index];
    if (!bucket) return false;

    for (let entry of bucket) {
      if (entry.key === key) return true;
    }

    return false;
  };

  const remove = (key) => {
    const index = hash(key);
    checkIndex(index);

    const bucket = buckets[index];
    if (!bucket) return false;

    for (let [i, entry] of bucket.entries()) {
      if (entry.key === key) {
        bucket.splice(i, 1);
        size--;
        return true;
      }
    }

    return false;
  };

  const clear = () => {
    buckets = new Array(capacity);
    size = 0;
  };

  const keys = () => {
    let allKeys = [];

    for (let bucket of buckets) {
      if (!bucket) continue;

      for (let entry of bucket) {
        allKeys.push(entry.key);
      }
    }

    return allKeys;
  };

  const values = () => {
    let allValues = [];

    for (let bucket of buckets) {
      if (!bucket) continue;

      for (let entry of bucket) {
        allValues.push(entry.value);
      }
    }

    return allValues;
  };

  const entries = () => {
    let allEntries = [];

    for (let bucket of buckets) {
      if (!bucket) continue;

      for (let entry of bucket) {
        allEntries.push([entry.key, entry.value]);
      }
    }

    return allEntries;
  };

  return {
    hash,
    set,
    get,
    has,
    remove,
    length: () => size,
    clear,
    keys,
    values,
    entries,
    currLoad: () => size / capacity,
    currCapacity: () => capacity,
  };
}
