/// <reference types="cypress" />
import { faker } from '@faker-js/faker';


describe('Checkout - One', () => {

    it("Com sucesso", () => {
        cy.visit('/checkout-one')
        cy.get('#fname').type(faker.person.firstName()) // Digitar o nome
        cy.get('#lname').type(faker.person.lastName()) // Digitar o sobrenome
        cy.get('#cname').type(faker.company.name()) // Digitar o nome da empresa
        cy.get('#email').type(faker.internet.email()) // Digitar o email
        cy.get('#country').select(1)
        cy.get('#city').select(1)
        cy.get('#zip').type(faker.location.zipCode()) // Digitar o código postal
        cy.get('#faddress').type(faker.location.streetAddress()) // Digitar o nome
        cy.get('#messages').type(faker.lorem.text(5)) // Digitar o nome
        cy.get('#materialUnchecked').check()
        cy.get('button').contains('Save').click() // Clicar no botão de salve
        cy.contains('h3', 'Billings Information registred with success!')
            .should('be.visible')
        cy.get('#css').check()// Selecionar a opção PayPal
        cy.get('button').contains('Place Order').click()
        cy.contains('h3', 'Congrats! Your order was created with sucess!')
            .should('be.visible')


    });

});


