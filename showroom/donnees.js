/* Maquette : marque, produits, prix et boutique sont inventés. Aucune donnée réelle ici, ce fichier est lisible par tous. */
const DEMO = {
  code: 'DEMO',
  boutique: { nom: 'Demo Store', adresse: '1 rue de la Maquette, 75000 Paris', mail: 'buyer@example.com' },
  minimum: { stock: 300, aw27: 1000 },
  produits: [
    { ref: 'BP-01', img: 'backpack', nom: ['Rolltop backpack', 'Sac à dos rolltop'], prix: 62, public: 155, tailles: ['18 L', '24 L'], coloris: [['Forest', '#24402f', [14, 9]], ['Black', '#151515', [22, 17]], ['Sand', '#cdbfa5', [6, 0]]] },
    { ref: 'TB-02', img: 'tote', nom: ['Canvas tote', 'Cabas en toile'], prix: 38, public: 95, tailles: ['One size'], coloris: [['Cobalt', '#1f4ea8', [31]], ['Black', '#151515', [18]]] },
    { ref: 'CB-03', img: 'crossbody', nom: ['Leather crossbody', 'Sacoche en cuir'], prix: 54, public: 135, tailles: ['One size'], coloris: [['Curry', '#d59a25', [12]], ['Black', '#151515', [27]]] },
    { ref: 'SG-04', img: 'sunglasses', nom: ['Acetate sunglasses', 'Lunettes en acétate'], prix: 58, public: 145, tailles: ['48', '50'], coloris: [['Black, green lens', '#1b1b1b', [16, 11]], ['Tortoise', '#6b4423', [8, 5]]] },
    { ref: 'WA-05', img: 'watch', nom: ['Field watch 38 mm', 'Montre 38 mm'], prix: 84, public: 210, tailles: ['One size'], coloris: [['Steel, black strap', '#b9b9b6', [19]], ['Steel, tan strap', '#b08055', [7]]] },
    { ref: 'JK-06', img: 'jacket', nom: ['Zip work jacket', 'Veste zippée'], prix: 92, public: 230, tailles: ['S', 'M', 'L', 'XL'], coloris: [['Rust', '#a8481f', [4, 9, 8, 3]], ['Navy', '#1d2740', [6, 12, 10, 5]]] },
    { ref: 'SN-07', img: 'sneaker', nom: ['Gum sole sneaker', 'Basket semelle gomme'], prix: 71, public: 175, tailles: ['40', '41', '42', '43', '44', '45'], coloris: [['Off-white', '#eeeae0', [3, 6, 9, 9, 6, 2]]] },
    { ref: 'CP-08', img: 'cap', nom: ['Five-panel cap', 'Casquette cinq pans'], prix: 19, public: 48, tailles: ['One size'], coloris: [['Ecru', '#e3dac6', [40]], ['Olive', '#5b5a3a', [25]]] }
  ]
};
