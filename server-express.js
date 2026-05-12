/* ============================================================================
   RESPOSTAS DA DOCUMENTAÇÃO EXPRESS.JS
   1. O que é o Express e por que ele é chamado de "Framework"?
   R: É uma infraestrutura (framework) web rápida, flexível e minimalista para 
   Node.js. É chamado de framework porque ele fornece um conjunto de ferramentas 
   já prontas e uma estrutura de trabalho que facilita muito a criação de 
   servidores, abstraindo e simplificando o código que faríamos "na mão" (como 
   fizemos no Nível 1).

   2. O que é uma "Rota" (Route) no Express?
   R: Rota é a definição de um caminho de URL (como '/' ou '/perfil') e um 
   método HTTP (GET, POST, etc.) que diz ao servidor exatamente como ele deve 
   responder quando o usuário acessar aquele endereço específico.

   CRITÉRIO DE SUCESSO: res.end() vs res.send()
   - res.end(): É do Node nativo. Ele apenas encerra a resposta, geralmente 
     exigindo que você configure os cabeçalhos (headers) manualmente antes.
   - res.send(): É do Express. É muito mais inteligente. Ele detecta o tipo 
     de dado que você está enviando (texto, HTML, objeto), configura o 
     Content-Type automaticamente e então encerra a resposta.
============================================================================ */

const express = require('express'); // Importa o framework Express que instalamos via npm.
const app = express(); // Inicializa o Express e guarda na variável 'app', que será o nosso servidor.
const port = 3000; // Define a porta que vamos utilizar.

// Rota Principal (/)
app.get('/', (req, res) => {
    // Usamos res.send() aqui. O Express automaticamente sabe que é texto/html.
    res.send('<h1>Bem-vindo ao servidor com Express!</h1><p>A evolução começou.</p>'); 
});

// Rota de Dados (/perfil)
app.get('/perfil', (req, res) => {
    // Usamos res.json() (ou res.send passando um objeto) para retornar dados formatados.
    const meuPerfil = {
        nome: "Seu Nome Completo", // Substitua pelo seu nome
        turma: "Turma de Infraestrutura/Dev Backend" // Substitua pela sua turma
    };
    res.json(meuPerfil); 
});

// DESAFIO EXTRA: Página de Erro (Status 404) - O Pulo do Gato
// app.use() intercepta qualquer requisição. Se o código chegou até aqui, 
// significa que não casou com nenhuma das rotas anteriores (não é '/' nem '/perfil').
app.use((req, res) => {
    res.status(404).send('Ops! Caminho não encontrado.'); // Forçamos o status de erro 404 e mandamos a mensagem.
});

// Inicia o servidor Express na porta 3000
app.listen(port, () => {
    console.log(`Servidor Express rodando brilhantemente em http://localhost:${port}`);
});