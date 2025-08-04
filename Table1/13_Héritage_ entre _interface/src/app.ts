interface Identifiable {
  id: number;
}

interface Personne {
  nom: string;
}

interface Client extends Identifiable, Personne {
  email: string;
}

const client: Client = {
  id: 1,
  nom: "Awa",
  email: "awa@example.com"
};


console.log(client);