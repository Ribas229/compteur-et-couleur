function Header(){
    return(
        <header className="mb-12 text-center">
            {/**Titre de l'application */}
            <h1 className="text-4xl font-bold text-gray-800 mb-3">
                Mon Mini application de compteur et de changement de couleur
            </h1>
            {/**Une petite description */}
            <p className="text-gray-500 text-lg">
                Elle incrémente, décrémente le compteur et ensuite change la couleur du compteur
            </p>
        </header>
    )
}

export default Header;