// type PersonKeys = keyof Person;
// // "name" | "age" | "email"
var p1 = {
    name: 'Shrutika Patil',
    age: 24,
    email: 'shruti@google.com'
};
function getProperty(obj, key) {
    return obj[key];
}
console.log(getProperty(p1, 'name'));
console.log(getProperty(p1, 'age'));
console.log(getProperty(p1, 'email'));
