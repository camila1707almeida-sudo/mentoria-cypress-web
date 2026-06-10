describe('Comandos Básicos', () => {
  it('Como abrir url', () => {
    cy.visit('https://automationpratice.com.br/login')
  });

  it('Encontrar elementos', () => {
    cy.visit('https://automationpratice.com.br/login')

    //Get - busca elementos na pagina
    cy.get('#user')

    // find () - busca elementos dentro de outro elemento
    // diminuir escopo da busca, ou seja, buscar um elemento dentro de outro elemento
    cy.get('.mc-form').find('.form-control')

    // contais() - busca elementos que contenham um texto específico
    cy.get('.mc-form').contains('Send')

  });

  // type() - digitar em um campo de texto
  // click() - clicar em um elemento
  // clear() - limpar um campo de texto
  // submit() - submeter um formulário
  // check() - marcar uma caixa de seleção ou um botão de rádio
  // uncheck() - desmarcar uma caixa de seleção
  // enter() - simular a tecla Enter em um campo de texto
  // select() - selecionar uma opção em um dropdown

  it('Preencher campos', () => {
    cy.visit('https://automationpratice.com.br/login')
    cy.get(".mc-form").find('.form-control').type('teste@login.com{enter}')

  });

  it.only('Fazer Login', () => {
    cy.visit('https://automationpratice.com.br/login')
    cy.get('#user').type('teste@login.com') // Digitar o email
    cy.get('#password').type('password') // Digitar a senha
    cy.get('#btnLogin').click() // Clicar no botão de login
    cy.get('#swal2-title')
      .should('be.visible')
      .should('have.text', 'Login realizado') // Verificar se a mensagem de sucesso é exibida
    cy.get('#swal2-html-container')
      .should('be.visible')
  });

  it('Select / Dropdown', () => {
    cy.visit('https://automationpratice.com.br/checkout-one')
    cy.get('#country').select(1) // Seleciona a opção pelo índice
    cy.get('#country').select('Afghanistan') // Seleciona a opção pelo texto

  });

  it('checkbox/Radio', () => {
    cy.visit('https://automationpratice.com.br/checkout-one')
    cy.get('#materialUnchecked').check() // Marca a caixa de seleção
    cy.get('#materialUnchecked').uncheck() // Desmarca a caixa de seleção

  });

});