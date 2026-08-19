interface Person {
    name: string;
    age: number;
    email: string;
}

// type PersonKeys = keyof Person;
// // "name" | "age" | "email"

let p1: Person = {
    name: 'Shrutika Patil',
    age: 24,
    email: 'shruti@google.com'
}

function getProperty<T, K extends keyof T>(obj:T, key:K):T[K]{
    return obj[key];
}

console.log(getProperty(p1,'name'))
console.log(getProperty(p1,'age'))
console.log(getProperty(p1,'email'))
