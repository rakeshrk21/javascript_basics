function isIsometric(s1, s2) {
  // if len of strings are not the same - then not isometric
  if (s1.length !== s2.length) return false;

  const flookUp = new Map();
  const rlookUp = new Map();

  for (let i = 0; i < s1.length; i++) {
    const c1 = s1.charAt(i);
    const c2 = s2.charAt(i);

    // if c1 exists in flookUp and flookup.get(c1) != c2 return false
    if (flookUp.has(c1) && flookUp[c1] !== c2) return false;
    if (rlookUp.has(c2) && rlookUp[c2] !== c1) return false;

    flookUp.set(c1, c2);
    rlookUp.set(c1, c1);
  }

  return true;
}

function main() {
  console.log(isIsometric("caa", "dkp"));
}

main();
