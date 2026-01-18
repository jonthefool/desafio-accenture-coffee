import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps'
import CoffeeCartPage from '../pages/coffeeCart.page'

Given('que acesso a loja', () => {
  CoffeeCartPage.acessarPagina()
})

When('adiciono os cafés:', (datatable) => {
  datatable.rawTable.forEach((linha) => {
    const nomeCafe = linha[0]
    CoffeeCartPage.adicionarCafe(nomeCafe)
  })
})

And('aceito a promoção {string}', (nomePromo) => {
  CoffeeCartPage.aceitarPromocao()
})

Then('vejo {int} itens no carrinho', (quantidade) => {
  CoffeeCartPage.validarQuantidadeCarrinho(quantidade)
})

When('removo {string}', (nomeCafe) => {
  CoffeeCartPage.removerItem(nomeCafe)
})

And('pago a conta', () => {
  CoffeeCartPage.realizarCheckout()
  CoffeeCartPage.preencherPagamento()
})

Then('vejo a mensagem {string}', (mensagem) => {
  CoffeeCartPage.validarMensagemSucesso(mensagem)
})