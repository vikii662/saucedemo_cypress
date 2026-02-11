describe('Sauce Demo Login Tests', () => {

  it('Login with valid credentials', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    // Проверка дали се на inventory page
    cy.url().should('include', '/inventory.html');

    // Screenshot за доказ
    cy.screenshot('login-valid');
  });

  it('Login with invalid credentials', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('wrong_user');
    cy.get('#password').type('wrong_pass');
    cy.get('#login-button').click();

    // Проверка за error message
    cy.get('[data-test="error"]').should('contain', 'Username and password do not match');

    // Screenshot за доказ
    cy.screenshot('login-invalid');
  });

});
