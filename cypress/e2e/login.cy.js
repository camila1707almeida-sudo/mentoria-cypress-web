/// <reference types="cypress" />
import { faker } from '@faker-js/faker';

const telas = ["iphone-6", "ipad-2", "macbook-15"];


telas.forEach((tela) => {
    describe(`Login - ${tela}`, () => {
        beforeEach(() => {
            cy.viewport(tela);
            cy.acessarlogin();
        });

        it("Com sucesso", () => {
            cy.preencheremail(faker.internet.email()) // Digitar o email
            cy.preenchersenha(faker.number.int({ min: 111111, max: 9999999 }).toString()) // Digitar a senha
            cy.clicarlogin()// Clicar no botão de login

            cy.get('#swal2-title')
                .should('be.visible')
                .should('have.text', 'Login realizado') // Verificar se a mensagem de sucesso é exibida
            cy.get('#swal2-html-container')
                .should('be.visible')
        });

        it("E-mail vazio", () => {
            cy.preenchersenha(faker.string.numeric(6))  // Digitar a senha
            cy.clicarlogin() // Clicar no botão de login
            cy.get('.invalid_input')
                .should('be.visible')
                .should('have.text', 'E-mail inválido.'); // Verificar se a mensagem de erro é exibida
        });

        it("Senha vazia", () => {
            cy.preencheremail(faker.internet.email()) // Digitar o email // Digitar o email
            cy.clicarlogin()// Clicar no botão de login
            cy.get('.invalid_input')
                .should('be.visible')
                .should('have.text', 'Senha inválida.'); // Verificar se a mensagem de erro é exibida
        });

        it("E-mail inválido", () => {
            cy.preencheremail(faker.string.numeric(6))  // Digitar um email inválido
            cy.preenchersenha(faker.string.numeric(6))  // Digitar a senha
            cy.clicarlogin() // Clicar no botão de login
            cy.get('.invalid_input')
                .should('be.visible')
                .should('have.text', 'E-mail inválido.');// Verificar se a mensagem de falha é exibida
        });

        it("Senha inválida", () => {
            cy.preencheremail(faker.internet.email()) // Digitar o email // Digitar o email
            cy.preenchersenha(faker.string.numeric(4)) // Digitar uma senha inválida
            cy.clicarlogin() // Clicar no botão de login
            cy.get('.invalid_input')
                .should('be.visible')
                .should('have.text', 'Senha inválida.'); // Verificar se a mensagem de falha é exibida
        });

        it("Botão não tem conta", () => {
            cy.get('#createAccount').click() // Clicar no botão de login
            cy.get('.account_form')
                .find('h3')
                .should('have.text', 'Cadastro de usuário') // Verificar se a página de cadastro é exibida
                .should('be.visible');
        });

    });
});