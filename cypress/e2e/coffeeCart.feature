# language: pt
Funcionalidade: Comprar Cafés

    Cenario: Compra com Promoção
        Dado que acesso a loja
        Quando adiciono os cafés:
            | Espresso           |
            | Espresso Macchiato |
            | Cappuccino         |
        E aceito a promoção "Mocha"
        Então vejo 4 itens no carrinho
        Quando removo "Espresso"
        E pago a conta
        Então vejo a mensagem "Thanks for your purchase. Please check your email for payment."