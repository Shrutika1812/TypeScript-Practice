// Exercise 2: Generic Key Extractor

function getProperty1<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// testing
const user = {
  id: 1,
  name: "Shrutika Patil"
};

const userName = getProperty(user, "name");
const userId = getProperty(user, "id");

console.log(userName);
console.log(userId);
