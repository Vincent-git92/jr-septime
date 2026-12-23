/* Maquette : marque, produits, prix et boutique sont inventés. Aucune donnée réelle ici, ce fichier est lisible par tous. */
const DEMO = {
  code: 'DEMO',
  boutique: { nom: 'Demo Store', adresse: '1 rue de la Maquette, 75000 Paris', mail: 'buyer@example.com' },
  minimum: { stock: 1000, aw27: 4000 },
  produits: [
    { ref: 'CO-01', img: 'coat', nom: ['Wool coat', 'Manteau en laine'], prix: 390, public: 1050, tailles: ['46', '48', '50', '52'], coloris: [['Charcoal', '#2b2c2f', [3, 6, 5, 2]], ['Black', '#111111', [2, 4, 4, 0]]] },
    { ref: 'KN-02', img: 'knit', nom: ['Cashmere crewneck', 'Pull en cachemire'], prix: 148, public: 395, tailles: ['S', 'M', 'L', 'XL'], coloris: [['Forest green', '#2b423a', [8, 12, 9, 4]], ['Charcoal', '#2b2c2f', [5, 9, 7, 3]]] },
    { ref: 'SH-03', img: 'shirt', nom: ['Poplin shirt', 'Chemise en popeline'], prix: 82, public: 220, tailles: ['S', 'M', 'L', 'XL'], coloris: [['White', '#ffffff', [10, 14, 12, 6]], ['Black', '#111111', [6, 9, 8, 0]]] },
    { ref: 'TR-04', img: 'trouser', nom: ['Flannel trousers', 'Pantalon en flanelle'], prix: 124, public: 330, tailles: ['46', '48', '50', '52'], coloris: [['Grey', '#85868a', [5, 8, 7, 3]], ['Black', '#111111', [4, 7, 6, 2]]] },
    { ref: 'BL-05', img: 'blouson', nom: ['Wool blouson', 'Blouson en laine'], prix: 215, public: 575, tailles: ['46', '48', '50', '52'], coloris: [['Black', '#111111', [3, 7, 6, 2]], ['Navy', '#1c2233', [2, 5, 5, 0]]] },
    { ref: 'DB-06', img: 'derby', nom: ['Leather derby', 'Derby en cuir'], prix: 178, public: 475, tailles: ['40', '41', '42', '43', '44', '45'], coloris: [['Black', '#111111', [2, 5, 8, 8, 5, 1]]] },
    { ref: 'TS-07', img: 'tee', nom: ['Heavy T-shirt', 'T-shirt épais'], prix: 36, public: 95, tailles: ['S', 'M', 'L', 'XL'], coloris: [['Washed black', '#2c2c2e', [18, 26, 22, 11]], ['White', '#ffffff', [20, 28, 24, 12]]] },
    { ref: 'SC-08', img: 'scarf', nom: ['Cashmere scarf', 'Écharpe en cachemire'], prix: 68, public: 180, tailles: ['One size'], coloris: [['Stone grey', '#85847f', [21]], ['Black', '#111111', [16]]] }
  ]
};
