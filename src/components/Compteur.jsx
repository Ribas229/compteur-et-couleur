function Compteur({
    compte,     //le nombre à afficher
    couleur,    //la couleur 
    onIncrementer, //fonction pour incrementer
    onDecrementer, //fonction pour décrementer
    onReinitialiser //fonction piur réinitialiser
}) {
   return(
    //Pour afficher le nombre
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 mb-8 w-full max-w-md text-center">
        <div className="text-8xl font-bold mb-8 transition-all duration-300" style={{ color: couleur }}>
            {compte}
        </div>
    
    {/**on affiche ce message quand le compteur est à 0 */}
    {compte === 0 && (
        <p className="text-gray-400 text-sm mb-6 italic">
          Appuie sur + pour commencer
        </p>
    )}

    {/**Les boutons */}
    <div className="flex items-center justify-center gap-4">
        <button onClick={onDecrementer} disabled={compte === 0} className="w-14 h-14 rounded-full bg-gray-100 text-gray-600 text-2xl font-bold hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200">-</button>
        <button onClick={onReinitialiser} className="px-5 py-2 rounded-full bg-gray-100 text-gray-500 text-sm hover:bg-red-50 hover:text-red-400 transition-all duration-200">Zéro</button>
        <button onClick={onIncrementer} className="w-14 h-14 rounded-full bg-indigo-500 text-white text-2xl font-bold hover:bg-indigo-600 transition-all duration-200">+</button>
    </div>
</div>
   )
}

export default Compteur;