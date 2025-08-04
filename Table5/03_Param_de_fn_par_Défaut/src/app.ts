function greetUser(name: string, greeting: string = "Hello") {
  return `${greeting}, ${name}!`;
}

console.log(greetUser("Alice"));          
console.log(greetUser("Bob", "Hi"));     

