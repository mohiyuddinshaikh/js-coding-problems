function isAnagram(str1, str2) {
  if (!str1 || !str2 || str1.length !== str2.length) return false;

  let target = str2;

  for (let i = 0; i < str1.length; i++) {
    const ch = str1[i];
    const idx = target.indexOf(ch);
    if (idx === -1) return false;

    // remove the matched character so it’s not reused
    target = target.slice(0, idx) + target.slice(idx + 1);
  }

  return true;
}

console.log(isAnagram("abc", "bca")); // false
