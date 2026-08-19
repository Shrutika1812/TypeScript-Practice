// Exercise 2: Generic Key Extractor
function getProperty(obj, key) {
    return obj[key];
}
// testing
var user = {
    id: 1,
    name: "Shrutika Patil"
};
var userName = getProperty(user, "name");
var userId = getProperty(user, "id");
console.log(userName);
console.log(userId);
