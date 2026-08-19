// user-defined object
let Student = {
  id: 1,
  name: "Shrutika",
  course: "Java Full Stack",
  email: "shrutika@example.com"
};

// function
function greetUser(Student: any): void {
  console.log("Hello", Student.name);
  console.log("Course:", Student.course);
  console.log("Email:", Student.email);
}

// call function
greetUser(Student);