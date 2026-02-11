describe('Sauce Demo Remove from Cart Test', () => {

  beforeEach(() => {
    // Логирање и додавање на продукт во cart
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');

    // Додај првиот продукт во cart
    cy.get('.inventory_item button').first().click();
    cy.get('.shopping_cart_badge').should('contain', '1');

    // Оди во cart page
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
  });

  it('Should remove first product from cart', () => {
    // Клик на Remove button
    cy.get('.cart_button').click();

    // Проверка дали cart е празен
    cy.get('.cart_item').should('not.exist');

    // Screenshot за доказ
    cy.screenshot('remove-from-cart');
  });

});
