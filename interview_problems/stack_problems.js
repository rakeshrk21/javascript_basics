function isValidParanthes(s) {
  const map = { "{": "}", "[": "]", "(": ")" };
  let a = [];
  for (let i = 0; i < s.length; i++) {
    let c = s.charAt(i);
    if (c in map) {
      a.push(map[c]);
    } else {
      if (c === map[a.pop()]) return false;
    }
  }
  return true;
}

console.log(isValidParanthes('()'))