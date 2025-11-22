const str = "aappllee";

function frequency(str) {
  const freq = str.split("").reduce((acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
  }, {});

  console.log("freq", freq);

  for (const ch of str) {
    if (freq[ch] === 1) {
      return ch;
    }
  }
  return -1;
}

console.log(frequency(str));
