"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 2. Array of users
var users = [
    {
        name: "shrutika Patil",
        age: 24,
        occupation: "Software Engineer"
    },
    {
        name: "Avadhut",
        age: 22,
        occupation: "Developer"
    }
];
// 3. Function
function logPerson(user) {
    console.log("- ".concat(user.name, ", ").concat(user.age, ", ").concat(user.occupation));
}
// 4. Loop
console.log("Users:");
users.forEach(logPerson);
