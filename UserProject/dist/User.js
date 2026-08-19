// user-defined object
var User = {
    id: 1,
    name: "Shrutika",
    course: "Java Full Stack",
    email: "shrutika@example.com"
};
// function
function greetStudent(stu) {
    console.log("Hello", stu.name);
    console.log("Course:", stu.course);
    console.log("Email:", stu.email);
}
// call function
greetStudent(User);
