// startsWith
// const str = "hello";

// String.prototype.startsWithPolyfill = function (input) {
//   if (this[0] === input) return true;
//   return false;
// };

// console.log(str.startsWithPolyfill("e"));

// indexOf
// const arr = [12, 23, 34, 45];
// console.log(arr.indexOf(23));

// Array.prototype.indexOfPolyfill = function (input) {
//   for (let index = 0; index < this.length; index++) {
//     const element = this[index];
//     if (element === input) {
//       return index;
//     }
//   }
//   return -1;
// };
// console.log(arr.indexOfPolyfill(11));
//

// map
const arr = [1, , 3, 4];
console.log(arr.map((item) => item * 2));

// Array.prototype.mapPolyfill = function(callback){
// const arr = this
// const response = []
// for (let index = 0; index < arr.length; index++) {

// }
// }
