function isIsomorphic(a, b) {
  if (a.length !== b.length) return false;

  const mapA = {};
  const mapB = {};

  for (let i = 0; i < a.length; i++) {
    const chA = a[i];
    const chB = b[i];

    if (chA in mapA && mapA[chA] !== chB) {
      return false;
    } else {
      mapA[chA] = chB;
    }

    if (chB in mapB && mapB[chB] !== chA) {
      return false;
    } else {
      mapB[chB] = chA;
    }
  }

  return true;
}

console.log(isIsomorphic("kick", "kikk"));
