// test/login.test.js

import { fazerLogin } from '../src/login.js';
import assert from 'node:assert';

describe('Testes do Módulo de Login', () => {
    describe('Testes da Função fazerLogin', () => {

        it('1) Sucesso - Deve retornar "Login realizado com sucesso" quando email e senha estiverem corretos e não expirados', function() {
            // Act
            const resultado = fazerLogin('email@existente.com', 'senhaCerta123');

            // Assert
            assert.equal(resultado, 'Login realizado com sucesso');
        });

        it('2) Credencial expirada - Deve retornar "Renove suas credenciais" quando expirado for true', function() {
            // Act
            const resultado = fazerLogin('credencial@expirada.com', 'senhaCerta123');

            // Assert
            assert.equal(resultado, 'Renove suas credenciais');
        });

        it('3) Usuário não encontrado - Deve retornar "Credenciais incorretas" quando o email não existir', function() {
            // Act
            const resultado = fazerLogin('naoexiste@site.com', 'qualquerSenha');

            // Assert
            assert.equal(resultado, 'Credenciais incorretas');
        });

        it('4) Senha incorreta - Deve retornar "Credenciais incorretas" quando o email existir mas a senha estiver errada', function() {
            // Act
            const resultado = fazerLogin('xico@site.com', 'senhaErrada');

            // Assert
            assert.equal(resultado, 'Credenciais incorretas');
        });

    });
});
