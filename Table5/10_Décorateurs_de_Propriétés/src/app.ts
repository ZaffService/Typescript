// Décorateur simple pour logger les accès
function LogProperty(target: any, propertyKey: string) {
  let value = target[propertyKey];
  
  Object.defineProperty(target, propertyKey, {
    get: () => {
      console.log(`Getting ${propertyKey}: ${value}`);
      return value;
    },
    set: (newValue) => {
      console.log(`Setting ${propertyKey} to: ${newValue}`);
      value = newValue;
    }
  });
}

class User {
  @LogProperty
  name: string = "John";
}

const user = new User();
user.name = "Jane";  // Log: "Setting name to: Jane"
console.log(user.name); // Log: "Getting name: Jane"