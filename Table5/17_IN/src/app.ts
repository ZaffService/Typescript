//Réponse en cas de succès :
interface SuccessResponse {
  status: 'success';         // Indique que c’est un succès
  data: any[];               // Données retournées (ex: liste d’utilisateurs)
  timestamp: number;        // Horodatage (quand la réponse a été envoyée)
}

//Réponse en cas d’erreur :

interface ErrorResponse {
  status: 'error';           // Indique que c’est une erreur
  message: string;           // Message d’erreur (ex: "Utilisateur non trouvé")
  errorCode: number;         // Code d’erreur (ex: 404, 500, etc.)
}

type ApiResponse = SuccessResponse | ErrorResponse; 

function handleResponse(response: ApiResponse) {
  if ('data' in response) {
//Si la propriété data existe dans l’objet, c’est une SuccessResponse.
//On affiche le nombre d’éléments dans les données, et l’heure à laquelle c’est arrivé.
    console.log(`Success: ${response.data.length} utilisateurs`);
    console.log(`Timestamp: ${response.timestamp}`);
  } else if ('message' in response) {
    // Si on trouve un message au lieu de data, c’est une ErrorResponse.
    console.log(`Error ${response.errorCode}: ${response.message}`);
  }
}


const res1: ApiResponse = {
  status: "success",
  data: ["Moustapha", "Ousmane", "Kalidou"],
  timestamp: 1690735668
};

const res2: ApiResponse = {
  status: "error",
  message: "Page non trouvée",
  errorCode: 404
};

handleResponse(res1); 
// Affiche : Success: 3 utilisateurs
//           Timestamp: 1690735668

handleResponse(res2);
// Affiche : Error 404: Page non trouvée

