/// <reference types="cypress" />

describe('Teste para a home', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve adicionar um novo contato', () => {
        cy.get('input[type="text"]').type('Reinaldo Santos')
        cy.get('input[type="email"]').type('reinaldosantos@gmail.com')
        cy.get('input[type="tel"]').type('99999999999')
        cy.get('.adicionar').click()
    })

    it('Deve editar um contato existente', () => {
        cy.get('.edit').first().click()
        cy.get('input[type="text"]').clear().type('João Ribeira')
        cy.get('input[type="email"]').clear().type('testeste@outlook.com')
        cy.get('input[type="tel"]').clear().type('77777777777')
        cy.contains('Salvar').click()
    })

    it('Deve excluir um contato', () => {
        cy.get('.delete').first().click()
    })
 })   