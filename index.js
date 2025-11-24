const arr = [1, 2, 3, 4, 12, 13, 14];

Array.prototype.myFilter = function (cb, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    const element = this[i];
    if (cb.call(thisArg, element, i, arr)) {
      result.push(element);
    }
  }
  return result;
};

const x = arr.myFilter((item) => item < 10);
console.log("x", x);
