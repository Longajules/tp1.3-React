import React, { useState } from 'react';

const JulesLongaComposant = ({ couleur }) => {
  const [color, setColor] = useState(couleur);

  const changeColor = () => {
    const valeur = Math.floor(100000 + Math.random() * 900000); // Génère un nombre aléatoire à 6 chiffres
    const newColor = '#' + valeur.toString(16).padStart(6, '0');// Convertit le nombre en hexadécimal et ajoute un '#' devant, toString permet de le convertir en hexadécimal de plus padStart permet de s'assurer que la longueur est de 6 caracteres.
    setColor(newColor);
  };

  return (
    <div>
      <div style={{ color }}>
        <p onMouseEnter={changeColor}>Je suis un composant</p>
      </div>
    </div>
  );
};

export default JulesLongaComposant;