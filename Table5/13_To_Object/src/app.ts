let a: Object;

a = "Hello";       //  OK (string)
a = 123;           //  OK (number)
a = true;          //  OK (boolean)
a = { x: 1 };      //  OK (object)
a = [1, 2];        //  OK (array)
a = () => {};      //  OK (function)

// a = null;          //  Erreur
// a = undefined;     //  Erreur