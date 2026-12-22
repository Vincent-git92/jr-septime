/* Plan de chaque décor, en mètres. Lu par la salle et par le calcul de la lumière (outils/lumiere.mjs) : après un changement ici, refaire la lumière.
   S : murs à x = ±S.x, plafond à S.h, fond à S.z0, avant à S.z1. FEN : fenêtres du mur de gauche [z0, z1, y0, y1]. */
const fen = (zs, l, y0, y1) => zs.map(z => [z - l / 2, z + l / 2, y0, y1]);
export const PLANS = {
  pierre: {
    S: { x: 5, h: 4.3, z0: -4.2, z1: 7.6 }, FEN: [[-3.42, -2.78, 0, 4.3]], soleil: [.80, -.44, -.30], force: 11, teinte: [1, .955, .88], etoffe: [1, 1, 1],
    bande: [-3.3, 3.3, -3.3, 6.3, [3.15, 3.15, 3.1]],
    lampe: { ciel: [4.6, 4.9, 5.3], soleil: [19, 17.4, 15], sol: [.44, .425, .395], plaf: [.82, .82, .81], mur: [.56, .543, .51] },
    boites: [[2.80, 0, -4.2, 5, 4.3, -3.45, .6], [3.15, 0, -3.45, 5, 4.3, -2.7, .6], [4.0, 0, -2.7, 5, 4.3, -2.05, .6]]
  },
  galerie: {
    S: { x: 5, h: 4.4, z0: -4.2, z1: 7.6 }, FEN: fen([-2.3, .9, 4.1], 1.7, .45, 3.75), fente: [-4.2, -3.72], soleil: [.80, -.47, -.30], force: 17,
    lampe: { ciel: [6.2, 6.7, 7.3], jour: [5.6, 5.9, 6.3], soleil: [30, 27, 22.5], sol: [.40, .39, .37], plaf: [.84, .84, .83], mur: [.83, .82, .80] }, boites: []
  },
  loft: {
    S: { x: 5, h: 4.9, z0: -4.2, z1: 7.6 }, FEN: fen([-2.15, 1.3, 4.75], 2.9, .62, 4.12), soleil: [.80, -.50, -.33], force: 15, eclat: 1.6, etoffe: [1, 1, 1],
    bande: [-4.2, 4.2, -2.75, -2.6, [28, 26.5, 24]],
    lampe: { ciel: [4.6, 5.1, 5.8], soleil: [27, 24, 19.5], sol: [.128, .083, .056], plaf: [.80, .80, .78], mur: [.79, .78, .755] },
    boites: [-2.75, .85, 4.45].map(z => [4.24, 0, z - .11, 4.46, 4.3, z + .11, .7])
  },
  haussmann: {
    S: { x: 5, h: 4.7, z0: -4.2, z1: 7.6 }, FEN: fen([-2.35, .95, 4.25], 1.5, .06, 3.72), soleil: [.80, -.46, -.27], force: 15, teinte: [1, .955, .88], eclat: 1.24, etoffe: [1, 1, 1],
    bande: [-3.6, 3.6, -2.75, -2.6, [28, 27, 25]],
    lampe: { ciel: [6.4, 6.8, 7.4], soleil: [27, 25, 21.8], sol: [.43, .385, .33], plaf: [.84, .84, .83], mur: [.81, .80, .775] },
    boites: [[4.70, 0, .50, 5, 1.10, 2.20, .7]]
  },
  patio: {
    S: { x: 5, h: 5.6, z0: -4.2, z1: 7.6 }, FEN: [], ouvert: true, soleil: [.55, -.62, -.50], force: 8.5, teinte: [1, .97, .91], eclat: 1.02, etoffe: [1.07, 1.0, .90],
    lampe: { ciel: [1.25, 1.5, 1.95], soleil: [15, 13.6, 11.2], sol: [.36, .35, .33], plaf: [0, 0, 0], mur: [.55, .54, .52] }, boites: []
  }
};
