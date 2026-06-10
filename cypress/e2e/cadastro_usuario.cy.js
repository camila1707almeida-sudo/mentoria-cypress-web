/// <reference types="cypress" />

import { faker } from '@faker-js/faker';
import {
    acessarCadastro,
    preencherNome,
    preencherEmail,
    preencherSenha,
    cadastrar,
} from '../support/pages/cadastro_usuario_page';


describe('Cadastro usuario', () => {

    it("Com sucesso", () => {
        acessarCadastro();
        preencherNome('Camila');
        preencherEmail('camila@example.com');
        preencherSenha('senha123');
        cadastrar();

        //cadastrarUsuario('nome', 'email', 'senha')
        acessarCadastro();
//

    });

});