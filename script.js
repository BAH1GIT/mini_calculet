 const afficheur = document.getElementById("afficheur");

    function ajouter(valeur) {
      afficheur.value += valeur;
    }

    function effacer() {
      afficheur.value = "";
    }

    function calculer() {
      try {
        // Évalue l'expression entrée (ex: 5+2*3)
        let resultat = eval(afficheur.value);
        afficheur.value = resultat;
      } catch (e) {
        afficheur.value = "Erreur";
      }
    }