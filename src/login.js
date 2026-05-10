
const usuarios = [
    {
        id: 1,
        nome: 'Roberto',
        email: 'email@existente.com',
        senha: 'senhaCerta123',
        expirado: false
    },
    {
        id: 2,
        nome: 'Cassio',
        email: 'credencial@expirada.com',
        senha: 'senhaCerta123',
        expirado: true
    },
    {
        id: 3,
        nome: 'Xico',
        email: 'xico@site.com',
        senha: '123654',
        expirado: false
    }
];

// Orientações: Pré-requisitos:
// Declare um vetor contendo informações sobre usuários de um site, contendo as propriedades: id, nome, email, senha e expirado (boleano, pode ser true ou false). Adicione ao menos um dos usuarios como expirado sendo true.

// Desafio:
// Construa uma função de para realizar login. Quem usar a função deverá receber uma mensagem dizendo que o login foi realizado com sucesso caso exista um usuário com email e senha iguais aos informados. A função deve dizer que as credenciais expiraram caso expirado for true. A função também tem que dizer que as credenciais estão incorretas caso o email não exista ou a senha esteja incorreta para aquele email.

// Testes:
// Escreva 4 testes: 1) Sucesso, 2) Credencial expirada, 3) Usuario não encontrado e 4) Senha incorreta para o usuário encontrado.

// Exemplo:
// fazerLogin('email@existente.com', 'senhaCerta123'); -> 'Login realizado com sucesso'
// fazerLogin('credencial@expirada.com', 'senhaCerta123'); -> Renove suas credenciais


export function fazerLogin(email, senha) {
    for (let usuario of usuarios) {
        
        if (usuario.email == email) {
            
            if (usuario.expirado == true) {
                return 'Renove suas credenciais';
            }
            
            if (usuario.senha == senha) {
                return 'Login realizado com sucesso';
            }
        
            return 'Credenciais incorretas';
        }
    }

    return 'Credenciais incorretas';
}