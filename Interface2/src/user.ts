export {};

// 1. Interface
interface User {
  name: string;
  age: number;
  occupation: string;
}

// 2. Array of users
const users: User[] = [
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
function logPerson(user: User): void {
  console.log(`- ${user.name}, ${user.age}, ${user.occupation}`);
}

// 4. Loop
console.log("Users:");
users.forEach(logPerson);
