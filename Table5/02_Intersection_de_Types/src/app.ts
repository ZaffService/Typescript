type Person = {
  name: string;
  age: number;
};

type Employee = {
  employeeId: string;
  department: string;
};

type travailleur = Person & Employee;

const worker: travailleur = {
  name: "Bob",
  age: 25,
  employeeId: "EMP001",
  department: "IT"
}; 

console.log(worker);