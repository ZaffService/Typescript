Le décorateur LogProperty
ts
Copier
Modifier
function LogProperty(target: any, propertyKey: string) {
🗣️ "Je suis une fonction décorateur. Je reçois deux infos :

target: l’objet dans lequel se trouve la propriété (par exemple : User)

propertyKey: le nom de la propriété qu'on veut surveiller (ici "name")

ts
Copier
Modifier
let value = target[propertyKey];
🧱 Ici, on prend la valeur actuelle de cette propriété (name) et on la met dans une variable value.

ts
Copier
Modifier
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
🧰 C’est ici qu’on modifie le comportement normal de l’objet.
On dit à JavaScript :

"À partir de maintenant, quand quelqu’un essaie de lire name, tu dois :

afficher un message comme : Getting name: John

puis donner la vraie valeur."

"Et quand quelqu’un essaie de changer name, tu dois :

afficher un message comme : Setting name to: Jane

puis remplacer la valeur dans notre petite cachette appelée value."

🔹 2. La classe User
ts
Copier
Modifier
class User {
  @LogProperty
  name: string = "John";
}
🧒 Ici, on dit : "Je crée une personne qui s’appelle User, et je lui donne un nom par défaut "John"."

Mais surtout, on met @LogProperty avant name, pour dire :

"Applique le décorateur ici ! Surveille cette propriété."

🔹 3. On utilise la classe
ts
Copier
Modifier
const user = new User();
user.name = "Jane";  // Log: "Setting name to: Jane"
console.log(user.name); // Log: "Getting name: Jane"
🎬 Actions :

On crée un utilisateur → name est "John" par défaut.

Ensuite on change le nom pour "Jane" → le décorateur affiche :

Setting name to: Jane

Puis on lit la valeur → le décorateur affiche :

Getting name: Jane
et la console montre : Jane

🟢 Résumé simple
On a utilisé un décorateur pour espionner les changements d'une variable dans une classe.
À chaque lecture ou écriture, on écrit dans la console ce qui se passe.
C’est utile pour déboguer, auditer, ou suivre les comportements d’un objet.

