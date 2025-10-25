/**
 * Is used to convert bigint to string
 */
export const convertBigIntToString = (value) =>  {
  if (typeof value === 'bigint') return value.toString();

  if (Array.isArray(value)) return value.map(convertBigIntToString);

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, convertBigIntToString(v)])
    );
  }

  return value;
}