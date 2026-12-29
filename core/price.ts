export const toCents = (text: string) => {
  // The site sometimes shows totals like $59.980000000000004. The rounding below turns that into 5998.
  if (!/^\$\d+(\.\d+)?$/.test(text)) throw new Error(`Not a price: "${text}"`);
  return Math.round(Number(text.slice(1)) * 100);
};
