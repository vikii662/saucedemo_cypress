describe('Sauce Demo Add to Cart Test', () => {

  beforeEach(() => {
    // Логирање пред секој тест
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');
  });

  it('Should add first product to cart', () => {
    // Клик на првиот Add to cart button
    cy.get('.inventory_item button').first().click();

    // Проверка дали cart icon покажува 1
    cy.get('.shopping_cart_badge').should('contain', '1');

    // Оди во cart page
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');

    // Screenshot за доказ
    cy.screenshot('add-to-cart');
  });

});
