/* ============================================================================
   RESPOSTAS DA DOCUMENTAÇÃO NODE.JS (HTTP)
   1. Para que serve o método http.createServer()?
   R: Ele cria e retorna uma nova instância de um servidor web (HTTP server). 
   Ele é a "porta de entrada" que fica ouvindo as requisições de rede.

   2. O que o objeto res (response) faz em uma requisição?
   R: O 'res' é o objeto usado para montar e enviar a resposta de volta ao 
   cliente (navegador). Com ele, definimos o status (ex: 200 OK), os 
   cabeçalhos e o conteúdo final (o texto ou HTML).
============================================================================ */

const http = require('http'); // Importa o módulo nativo 'http' do Node.js, necessário para criar o servidor web.
const port = 3000; // Define a porta de rede 3000, que é onde o nosso servidor vai "escutar" as conexões.

const server = http.createServer((req, res) => { // Cria o servidor e passa uma função de callback com req (requisição) e res (resposta).
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }); // Configura o cabeçalho da resposta informando sucesso (200) e que o texto aceita acentuação (UTF-8).
    res.end('Bem-vindo ao servidor nativo! Missão 1 concluída.'); // Envia a mensagem de texto para a tela do navegador e finaliza a comunicação da resposta.
}); // Fecha o bloco da função que lida com cada requisição que chega.

server.listen(port, () => { // Manda o servidor ligar de fato e ficar aguardando requisições na porta especificada.
    console.log(`Servidor nativo rodando em http://localhost:${port}`); // Imprime uma mensagem no terminal para sabermos que o servidor iniciou sem erros.
}); // Fecha a função de callback do método listen.