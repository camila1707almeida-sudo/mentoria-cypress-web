// Custom commands podem ser adicionadas aqui
import { faker } from '@faker-js/faker';

Cypress.Commands.add('acessarlogin', () => {
    cy.visit('/login');
})

Cypress.Commands.add('preencheremail', (email) => {
    cy.get('#user').type(email);
})

Cypress.Commands.add('preenchersenha', (senha) => {
    cy.get('#password').type(senha);
})

Cypress.Commands.add('clicarlogin', () => {
    cy.get('#btnLogin').click();
})  
