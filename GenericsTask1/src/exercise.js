// Exercise 1: Generic Identity Transformer
function wrap(value) {
    return [value];
}
// testing
var numResult = wrap(5);
var strResult = wrap("Hii Helloo");
var objResult = wrap({ a: 1 });
console.log(numResult);
console.log(strResult);
console.log(objResult);
