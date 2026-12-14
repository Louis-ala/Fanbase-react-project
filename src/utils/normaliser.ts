// Enlève les accents et met en minuscules pour comparer les textes
// Utilisée par les recherches des pages Films, Personnages et Lieux
export function normaliser(texte: string) {
  return texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLocaleLowerCase('fr-FR')
    .trim()
}
