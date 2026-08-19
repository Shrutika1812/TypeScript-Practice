var Student = {
    id: 1,
    name: "Shrutika",
    course: "Java Full Stack",
    email: "shrutika@example.com"
};
function greetUser(stu) {
    console.log("Hello", stu.name);
    console.log("Course:", stu.course);
    console.log("Email:", stu.email);
}
greetUser(Student);
