const { expect } = require("chai");
const { calculerTotal, verifierQuantite } = require("../../src/panier");

// Exemple du cours (slide « Premier test unitaire ArtiShop »).
// Activité 4 : ajoutez un it par ligne de votre tableau de cas de test,
// et placez le panier commun dans un beforeEach.
describe("Panier – calculerTotal", () => {
  let tajines;

  beforeEach(() => {
    tajines = { price: 250, quantity: 2 };
  });

  it("TC05 – facture 535 MAD de livraison à Rabat sous 1 000 MAD", () => {
    // Arrange
    const panier = [tajines];
    const options = { ville: "Rabat" };

    // Act
    const total = calculerTotal(panier, options);

    // Assert
    expect(total).to.equal(535);
  });
    it("TC06 – offre la livraison à Rabat dès 1 000 MAD", () => {
    // Arrange
    tajines.quantity = 4;
    const panier = [tajines];
    const options = { ville: "Rabat" };

    // Act
    const total = calculerTotal(panier, options);

    // Assert
    expect(total).to.equal(1000);
  });
  it("TC07 – applique RAMADAN20 une seule fois si le code est saisi deux fois", () => {
  // Arrange
  const panier = [tajines];
  const options = { ville: "Rabat", codes: ["RAMADAN20", "RAMADAN20"] };

  // Act
  const total = calculerTotal(panier, options);

  // Assert
  expect(total).to.equal(435);
});
    it("applique RAMADAN20 (−20 %)", () => {
      // Arrange : 2 tajines de Safi à 250 MAD
      const tajines = { price: 250, quantity: 2 };
      // Act
      const total = calculerTotal([tajines], { ville: "Rabat", codes: ["RAMADAN20"] });
      // Assert : 500 × 0,8 + 35
      expect(total).to.equal(435);
    });
    
});
describe("Panier – verifierQuantite", () => {
  it("TC01 – refuse une quantité de 0", () => {
  // Arrange — préparer les données
  const quantite = 0;
  const stock = 12;

  // Act — définir l’action à tester
  const action = () => verifierQuantite(quantite, stock);

  // Assert — vérifier que l’action déclenche l’erreur attendue
  expect(action).to.throw(RangeError, "La quantité doit être un entier positif");
});
it("TC02 – accepte une quantité de 1", () => {
  // Arrange
  const quantite = 1;
  const stock = 12;

  // Act
  const action = () => verifierQuantite(quantite, stock);

  // Assert
  expect(action).to.not.throw();
});
it("TC03 – accepte une quantité égale au stock", () => {
  // Arrange
  const quantite = 12;
  const stock = 12;

  // Act
  const action = () => verifierQuantite(quantite, stock);

  // Assert
  expect(action).to.not.throw();
});
it("TC04 – refuse une quantité supérieure au stock", () => {
  // Arrange
  const quantite = 13;
  const stock = 12;

  // Act
  const action = () => verifierQuantite(quantite, stock);

  // Assert
  expect(action).to.throw(RangeError, "Stock insuffisant");
});
});

