const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

// Activité 4, étape 3 : deux tests de passerCommande avec un stub Sinon
//   1. paiement accepté → statut "PAYEE", débit du bon montant
//   2. paiement refusé  → statut "REFUSEE"
// Signature : passerCommande(lignes, { ville, codes }, paiement)
describe("Commande – paiement simulé (stub)", () => {
  it("marque la commande comme payée et demande un seul débit de 535 MAD", async () => {
  // Arrange
  const panier = [{ price: 250, quantity: 2 }];
  const options = { ville: "Rabat" };
  const paiement = {
    debiter: sinon.stub().resolves({ ok: true, id: "TX-001" })
  };

  // Act
  const commande = await passerCommande(panier, options, paiement);

  // Assert
  expect(commande.statut).to.equal("PAYEE");
  sinon.assert.calledOnceWithExactly(paiement.debiter, 535);
});
it("marque la commande comme refusée si le paiement est refusé", async () => {
  // Arrange
  const panier = [{ price: 250, quantity: 2 }];
  const options = { ville: "Rabat" };
  const paiement = {
    debiter: sinon.stub().resolves({ ok: false })
  };

  // Act
  const commande = await passerCommande(panier, options, paiement);

  // Assert
  expect(commande.statut).to.equal("REFUSEE");
});
});
