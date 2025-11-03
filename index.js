// solution here

function longestRepeatingSubstring(str) {
  let curr = "";
  const longestStrings = [];

  for (let i = 0; i < str.length; i++) {
    const letter = str[i];
    if (curr.includes(letter)) {
      longestStrings.push(curr);
      curr = curr.slice(curr.indexOf(letter) + 1);
    }
    curr = curr + letter;
  }

  const longest = longestStrings.reduce(
    (a, b) => (b.length > a.length ? b : a),
    ""
  );
  console.log("longest", longest);
}

const str = "abcabcbb";
longestRepeatingSubstring(str);
