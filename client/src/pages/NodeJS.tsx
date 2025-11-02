import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function NodeJS() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const codeExamples = [
    {
      id: "basic",
      title: "Servidor Básico",
      code: `const http = require('http');

const servidor = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Olá, Mundo!\\n');
});

servidor.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});`,
    },
    {
      id: "express",
      title: "Express (Framework Popular)",
      code: `const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Bem-vindo ao meu servidor!');
});

app.get('/usuarios', (req, res) => {
  res.json([
    { id: 1, nome: 'João' },
    { id: 2, nome: 'Maria' }
  ]);
});

app.listen(3000, () => {
  console.log('Servidor Express rodando!');
});`,
    },
    {
      id: "api",
      title: "API Simples",
      code: `app.post('/produtos', (req, res) => {
  const novoProduto = {
    id: 1,
    nome: req.body.nome,
    preco: req.body.preco
  };
  
  res.status(201).json(novoProduto);
});

app.get('/produtos/:id', (req, res) => {
  const id = req.params.id;
  res.json({ id: id, nome: 'Produto' });
});`,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-4 border-green-500">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-green-600">🟢 Node.js</h1>
            <p className="text-slate-600">JavaScript no servidor</p>
          </div>
          <Link href="/">
            <a className="no-underline">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
            </a>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* What is Node.js */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">O que é Node.js?</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Node.js permite que você use JavaScript no servidor, não apenas no navegador! Antes do
            Node.js, JavaScript era apenas para o frontend. Agora, você pode criar servidores web,
            APIs, e aplicações backend completas usando JavaScript.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Node.js foi criado em 2009 e revolucionou o desenvolvimento web. Hoje, é uma das
            tecnologias mais populares para criar servidores e APIs.
          </p>
          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
            <p className="font-bold text-green-900 mb-2">💡 Importante:</p>
            <p className="text-green-800">
              Node.js é JavaScript rodando fora do navegador. Você já sabe JavaScript, então aprender
              Node.js é muito mais fácil!
            </p>
          </div>
        </section>

        {/* Why Learn Node.js */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Por que aprender Node.js?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🔗 Full Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  Com Node.js, você pode fazer frontend E backend com JavaScript. Uma linguagem para tudo!
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">⚡ Rápido</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  Node.js é muito rápido! Ele pode lidar com muitas requisições ao mesmo tempo.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">💼 Mercado</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  Node.js é muito procurado no mercado. Empresas grandes usam Node.js em produção.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Key Concepts */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Conceitos Importantes</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">🖥️ Servidor</h3>
              <p className="text-slate-700 mb-2">
                Um servidor é um programa que fica rodando e esperando por requisições dos clientes
                (navegadores, aplicativos, etc).
              </p>
              <p className="text-slate-700">
                Quando um cliente faz uma requisição, o servidor responde com dados.
              </p>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">📡 API (Application Programming Interface)</h3>
              <p className="text-slate-700 mb-2">
                Uma API é um conjunto de regras que permite que diferentes programas se comuniquem.
              </p>
              <p className="text-slate-700">
                Exemplo: Uma API que retorna uma lista de usuários em formato JSON.
              </p>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">📦 NPM (Node Package Manager)</h3>
              <p className="text-slate-700 mb-2">
                NPM é um gerenciador de pacotes. Você pode baixar bibliotecas prontas para usar no seu projeto.
              </p>
              <p className="text-slate-700">
                Exemplo: npm install express (baixa a biblioteca Express)
              </p>
            </div>
          </div>
        </section>

        {/* Code Examples */}
        <section className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Exemplos de Código</h2>
          <div className="grid grid-cols-1 gap-6">
            {codeExamples.map((example) => (
              <Card key={example.id} className="overflow-hidden">
                <CardHeader className="bg-green-50">
                  <CardTitle>{example.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative">
                    <pre className="bg-slate-900 text-green-300 p-6 overflow-x-auto text-sm font-mono">
                      <code>{example.code}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard(example.code, example.id)}
                      className="absolute top-4 right-4 bg-green-500 hover:bg-green-600 text-white p-2 rounded transition-colors"
                      title="Copiar código"
                    >
                      {copiedCode === example.id ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* HTTP Methods */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Métodos HTTP</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-green-100">
                <tr>
                  <th className="px-4 py-2 font-bold text-slate-900">Método</th>
                  <th className="px-4 py-2 font-bold text-slate-900">O que faz</th>
                  <th className="px-4 py-2 font-bold text-slate-900">Exemplo</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr className="hover:bg-green-50">
                  <td className="px-4 py-3 font-mono text-green-600">GET</td>
                  <td className="px-4 py-3 text-slate-700">Pega dados do servidor</td>
                  <td className="px-4 py-3 font-mono text-sm">GET /usuarios</td>
                </tr>
                <tr className="hover:bg-green-50">
                  <td className="px-4 py-3 font-mono text-green-600">POST</td>
                  <td className="px-4 py-3 text-slate-700">Envia dados para o servidor</td>
                  <td className="px-4 py-3 font-mono text-sm">POST /usuarios</td>
                </tr>
                <tr className="hover:bg-green-50">
                  <td className="px-4 py-3 font-mono text-green-600">PUT</td>
                  <td className="px-4 py-3 text-slate-700">Atualiza dados no servidor</td>
                  <td className="px-4 py-3 font-mono text-sm">PUT /usuarios/1</td>
                </tr>
                <tr className="hover:bg-green-50">
                  <td className="px-4 py-3 font-mono text-green-600">DELETE</td>
                  <td className="px-4 py-3 text-slate-700">Deleta dados do servidor</td>
                  <td className="px-4 py-3 font-mono text-sm">DELETE /usuarios/1</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Popular Frameworks */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Frameworks Populares</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">Express</h3>
              <p className="text-slate-700">O framework mais popular. Simples, rápido e flexível. Perfeito para começar!</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">NestJS</h3>
              <p className="text-slate-700">Framework mais completo e estruturado. Bom para projetos maiores.</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">Fastify</h3>
              <p className="text-slate-700">Muito rápido! Alternativa moderna ao Express.</p>
            </div>
          </div>
        </section>

        {/* Getting Started */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Começando com Node.js</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">1. Instale Node.js</h3>
              <p className="text-slate-700">Visite nodejs.org e baixe a versão LTS (Long Term Support).</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">2. Crie uma pasta para seu projeto</h3>
              <p className="text-slate-700 font-mono text-sm">mkdir meu-servidor</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">3. Inicie um projeto Node.js</h3>
              <p className="text-slate-700 font-mono text-sm">npm init -y</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">4. Instale Express</h3>
              <p className="text-slate-700 font-mono text-sm">npm install express</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">5. Crie seu servidor</h3>
              <p className="text-slate-700">Crie um arquivo app.js e comece a programar!</p>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="bg-gradient-to-r from-green-100 to-green-50 rounded-lg p-8 border-2 border-green-300">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">💪 Dicas para Começar</h2>
          <ul className="space-y-3 text-slate-700">
            <li className="flex gap-3">
              <span className="font-bold text-green-600">1.</span>
              <span>Comece com um servidor simples. Não tente fazer tudo de uma vez.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-green-600">2.</span>
              <span>Use Express! É o framework mais fácil para começar.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-green-600">3.</span>
              <span>Aprenda sobre rotas e como estruturar seu código.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-green-600">4.</span>
              <span>Use Postman ou Insomnia para testar suas APIs.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-green-600">5.</span>
              <span>Integre com um banco de dados como MongoDB ou PostgreSQL depois.</span>
            </li>
          </ul>
        </section>

        {/* Next Steps */}
        <section className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Parabéns! 🎉</h2>
          <p className="text-slate-700 mb-6">
            Você completou o curso de Web para Iniciantes! Agora você sabe HTML, CSS, JavaScript,
            React e Node.js. Você está pronto para criar aplicações web completas!
          </p>
          <Link href="/">
            <a className="no-underline">
              <Button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 text-lg">
                Voltar ao Início
              </Button>
            </a>
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-slate-400">
            Você é incrível! Continue aprendendo e criando coisas incríveis! 🚀
          </p>
        </div>
      </footer>
    </div>
  );
}
