const norm = (v) => String(v ?? "").trim().toLowerCase();

// Several colours can share one design code, so match on colour before code.
export const findVariant = (product, color, fabric, code) => {
  const variants = product?.variants || [];
  const c = norm(color);
  const f = norm(fabric);
  const k = norm(code);
  const sameCode = (v) => k && norm(v.code) === k;
  const sameColor = (v) => c && norm(v.color) === c;
  const sameFabric = (v) => f && (norm(v.fabric) === f || norm(v.type) === f);

  return (
    variants.find((v) => sameCode(v) && sameColor(v) && sameFabric(v)) ||
    variants.find((v) => sameCode(v) && sameColor(v)) ||
    variants.find((v) => sameColor(v) && sameFabric(v)) ||
    variants.find(sameColor) ||
    variants.find(sameCode) ||
    variants[0] ||
    null
  );
};
