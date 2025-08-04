Pourquoi ? Explication simple
Dans les outils de développement (DevTools), comme la console de Google Chrome, chaque ligne ou bloc que tu tapes n'est pas isolé dans un vrai fichier JS, mais dans un environnement spécial appelé REPL (Read-Eval-Print Loop).

👉 Ce REPL réutilise le même contexte global (comme si tout ton code était "fusionné") et parfois il garde les variables même si elles sont censées être locales.