const BOTAO_CHECKOUT = '[data-test="checkout"]'
const MODAL_PROMO = '.promo'
const BOTAO_ACEITAR_PROMO = '.yes'
const MSG_SUCESSO = '.snackbar'
const CAMPO_NOME = '#name'
const CAMPO_EMAIL = '#email'
const BOTAO_PAGAR = '#submit-payment'

class CoffeeCartPage {

  acessarPagina() {
    cy.visit('/')
    cy.wait(1000)
  }

  adicionarCafe(nomeCafe) {
    const MAPA_CAFES = {
      "Espresso": "Espresso",
      "Espresso Macchiato": "Espresso_Macchiato",
      "Cappuccino": "Cappuccino",
      "Mocha": "Mocha"
    }

    const nomeTecnico = MAPA_CAFES[nomeCafe] || nomeCafe

    cy.get(`[data-test="${nomeTecnico}"]`).click()
    cy.wait(500)
  }

  aceitarPromocao() {
    cy.wait(500)
    cy.get(MODAL_PROMO).should('be.visible')
    cy.get(BOTAO_ACEITAR_PROMO).click()
    cy.wait(500)
  }

  validarQuantidadeCarrinho(quantidadeEsperada) {
    cy.get(BOTAO_CHECKOUT)
      .parent()
      .find('ul li')
      .should('have.length', quantidadeEsperada)
    cy.wait(1000)
  }

  removerItem(nomeCafe) {
    cy.get(BOTAO_CHECKOUT)
      .parent()
      .contains(nomeCafe)
      .parent()
      .contains('x')
      .click({ force: true })
    cy.wait(1000)
  }

  realizarCheckout() {
    cy.get(BOTAO_CHECKOUT).click()
  }

  preencherPagamento() {
    cy.get(CAMPO_NOME).type('QA Accenture', { delay: 50 })
    cy.get(CAMPO_EMAIL).type('qa@accenture.com', { delay: 50 })
    cy.wait(500)
    cy.get(BOTAO_PAGAR).click()
  }

  validarMensagemSucesso(mensagemEsperada) {
    cy.get(MSG_SUCESSO)
      .should('be.visible')
      .and('contain.text', mensagemEsperada)
    cy.wait(1000)
  }
}

export default new CoffeeCartPage()
