type ID = string | number;

function getUserById(id: ID) {
  if (typeof id === "string") {
    return `User with string ID: ${id}`;
  } else {
    return `User with numeric ID: ${id}`;
  }
}

getUserById("abc123");  // Valide
getUserById(12345);     // Valide
// getUserById(true);   // Erreur