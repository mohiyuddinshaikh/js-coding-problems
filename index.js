// solution here

const arr = ["2.1", "1", "1.1", "1.2.1", "1.2"];

function sortVersion(arr) {
  if (!arr) return;
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - 1; j++) {
      if (compare(arr[j], arr[j + 1]) > 0) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }

  console.log("arr", arr);
}

function compare(a, b) {
  const partsA = a.split(".").map(Number);
  const partsB = b.split(".").map(Number);

  const len = Math.max(partsA.length, partsB.length);

  for (let i = 0; i < len; i++) {
    const numA = partsA[i] ?? 0;
    const numB = partsB[i] ?? 0;
    if (numA !== numB) return numA - numB;
  }
  return 0;
}

sortVersion(arr);
