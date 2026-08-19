// Exercise 1: Generic Identity Transformer

function wrap<T>(value: T): T[] {
  return [value];
}

// testing
const numResult = wrap(5);
const strResult = wrap("Hii Helloo");
const objResult = wrap({ a: 1 });

console.log(numResult);
console.log(strResult);
console.log(objResult);
