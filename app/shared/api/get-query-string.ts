type Primitive = string | number | boolean | null | undefined;
type QueryValue = Primitive | Primitive[];
type Params = Record<string, QueryValue>;

export const getQueryString = (params?: Params | null): string => {
  if (!params) return '';

  const normalizedParams: Record<string, string> = {};

  for (const key in params) {
    const value = params[key];
    if (value === null || value === undefined || value === '' || (Array.isArray(value) && !value.length)) continue;
    normalizedParams[key] = value.toString();
  }

  const query = new URLSearchParams(normalizedParams);

  return query.toString();
};
