function SelecteurCouleur({couleur, onChangerCouleur}) {
    //Liste des couleurs prédéfinis 
    const couleurspredefinies = [
    { hex: '#6366f1', nom: 'Indigo'  },
    { hex: '#ec4899', nom: 'Rose'    },
    { hex: '#f97316', nom: 'Orange'  },
    { hex: '#22c55e', nom: 'Vert'    },
    { hex: '#3b82f6', nom: 'Bleu'    },
    { hex: '#eab308', nom: 'Jaune'   },
    { hex: '#ef4444', nom: 'Rouge'   },
    { hex: '#8b5cf6', nom: 'Violet'  },
    { hex: '#14b8a6', nom: 'Turquoise'},
    { hex: '#1f2937', nom: 'Ardoise' },
    ]

    return(
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 w-full max-w-md">
            <h2 className="text-gray-700 font-semibold text-lg mb-6 text-center">
                Choisissez une couleur
            </h2>
            <div>
                {couleurspredefinies.map((uneCouleur) =>(
                    <button key={uneCouleur.hex} onClick={() => onChangerCouleur(uneCouleur.hex)} aria-label={uneCouleur.nom} 
                    className="w-10 h-10 rounded-full transition-all duration-200 hover:scale-110" style={{ backgroundColor : uneCouleur.hex, 
                        outline : couleur === uneCouleur.hex 
                        ? `3px solid ${uneCouleur.hex}`
                        : '3px solid transparent',
                        outlineOffset : '3px',
                    }}/>
                ) )}
            </div>
        </div>
    )
}

export default SelecteurCouleur;