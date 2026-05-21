import { useState } from "react"
//ici j'importe 3 composants enfants 

import Header from './components/Header'
import Compteur from './components/Compteur'
import SelecteurCouleur from './components/SelecteurCouleur'

function App() {
//ici je déclare 2 états, le premier pour le nombre affiché par le compteur et le second pour la couleur choisie
const [compte, setCompte] = useState(0)
const [couleur, setCouleur] = useState('#6366f1')

//ici il s'agit des fonctions qui modifie les états 
//Fonction qui augmente le compteur de 1
function incrementer() {
  setCompte(compte + 1)
}

//Fonction qui diminue le compteur de 1 mais ne vais jamais à 0 
function decrementer() {
 if(compte > 0) setCompte(compte - 1)
}

//Fonction qui remet le compte à 0 
function reinitialiser() {
  setCompte(0)
}

//Fonction qui met à jour la couleur quand l'utilisateur choisi une autre couleur 

function changerCouleur(nouvelleCouleur) {
  setCouleur(nouvelleCouleur)
}

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-16 px-4">
        {/**Recois le titre de la page statique */}
        <Header />
        {/**Le compteur recois ici toutes les fonctions compte, couleur, incrementer, decrementer, reinitialiser */}
        <Compteur 
        compte={compte}
        couleur={couleur}
        onIncrementer={incrementer}
        onDecrementer={decrementer}
        onReinitialiser={reinitialiser}
        />
        {/**Le selecteur recois la couleur actuelle et la fonction pour la changé */}
        <SelecteurCouleur 
        couleur = {couleur}
        onChangerCouleur = {changerCouleur}
        />

    </div>
  )
}

export default App
