export {};   // 👈 THIS LINE FIXES THE RED ERROR

interface User {
  id: number;
  name: string;
  email: string;
}

let user1: User = {
  id: 1,
  name: "Shrutika",
  email: "shrutika@example.com"
};

function greetUser(user: User): void {
  console.log("Hello", user.name);
}

greetUser(user1);
