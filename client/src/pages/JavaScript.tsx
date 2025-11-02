import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function JavaScript() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const codeExamples = [
    {
      id: "variables",
      title: "Variáveis",
      code: `// Declarar uma variável
let nome = "João";
let idade = 25;
let ativo = true;

// Usar a variável
console.log(nome);  // Mostra "João"
console.log(idade + 5);  // Mostra 30

// Mudar o valor
nome = "Maria";
console.log(nome);  // Mostra "Maria"`,
    },
    {
      id: "functions",
      title: "Funções",
      code: `// Criar uma função simples
function saudar(nome) {
    return "Olá, " + nome + "!";
}

// Usar a função
console.log(saudar("João"));  // Mostra "Olá, João!"

// Função que faz algo
function somar(a, b) {
    return a + b;
}

let resultado = somar(5, 3);
console.log(resultado);  // Mostra 8`,
    },
    {
      id: "events",
      title: "Eventos e Interatividade",
      code: `// Quando o botão é clicado
document.getElementById("meuBotao").addEventListener("click", function() {
    alert("Botão clicado!");
});

// Quando o usuário digita
document.getElementById("entrada").addEventListener("input", function(evento) {
    console.log(evento.target.value);
});

// Quando a página carrega
window.addEventListener("load", function() {
    console.log("Página carregada!");
});`,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-yellow-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-4 border-yellow-500">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-yellow-600">⚡ JavaScript</h1>
            <p className="text-slate-600">A linguagem da interatividade</p>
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
        {/* What is JavaScript */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">O que é JavaScript?</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            JavaScript é a linguagem de programação que torna as páginas web interativas! Se HTML é
            a estrutura e CSS é a aparência, JavaScript é o "cérebro" da página. Com JavaScript, você
            pode fazer coisas acontecerem quando o usuário clica, digita, move o mouse, etc.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            JavaScript roda no navegador do usuário, o que significa que não precisa de um servidor
            para funcionar. É a linguagem mais popular para desenvolvimento web!
          </p>
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
            <p className="font-bold text-yellow-900 mb-2">💡 Importante:</p>
            <p className="text-yellow-800">
              JavaScript é uma linguagem de programação de verdade! Aqui você vai aprender conceitos
              como variáveis, funções e lógica.
            </p>
          </div>
        </section>

        {/* Why Learn JavaScript */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Por que aprender JavaScript?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🎮 Interatividade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  Crie páginas que respondem ao usuário. Botões que funcionam, formulários que validam!
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🌐 Onipresente</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  Toda página web moderna usa JavaScript. É impossível escapar!
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">💼 Profissional</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  Desenvolvedores JavaScript ganham bem e têm muitas oportunidades de trabalho.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Key Concepts */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Conceitos Importantes</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-yellow-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">📦 Variáveis</h3>
              <p className="text-slate-700 mb-2">
                Variáveis são como caixas que guardam informações. Você pode guardar números, textos,
                verdadeiro/falso, etc.
              </p>
              <p className="text-slate-700">
                Exemplo: {'{'}nome: "João"{'}'}  "; - Aqui estamos guardando o texto "João" na variável "nome"
              </p>
            </div>

            <div className="border-l-4 border-yellow-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">🔧 Funções</h3>
              <p className="text-slate-700 mb-2">
                Funções são blocos de código que fazem uma tarefa específica. Você pode usar a mesma
                função várias vezes.
              </p>
              <p className="text-slate-700">
                Exemplo: function saudar(nome) {'{'}return "Olá, " + nome;{'}'}
              </p>
            </div>

            <div className="border-l-4 border-yellow-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">🖱️ Eventos</h3>
              <p className="text-slate-700 mb-2">
                Eventos são coisas que o usuário faz, como clicar, digitar, mover o mouse, etc.
              </p>
              <p className="text-slate-700">
                Você pode usar JavaScript para fazer algo acontecer quando um evento ocorre.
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
                <CardHeader className="bg-yellow-50">
                  <CardTitle>{example.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative">
                    <pre className="bg-slate-900 text-yellow-300 p-6 overflow-x-auto text-sm font-mono">
                      <code>{example.code}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard(example.code, example.id)}
                      className="absolute top-4 right-4 bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded transition-colors"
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

        {/* Data Types */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Tipos de Dados</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-yellow-100">
                <tr>
                  <th className="px-4 py-2 font-bold text-slate-900">Tipo</th>
                  <th className="px-4 py-2 font-bold text-slate-900">O que é</th>
                  <th className="px-4 py-2 font-bold text-slate-900">Exemplo</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr className="hover:bg-yellow-50">
                  <td className="px-4 py-3 font-mono text-yellow-600">String</td>
                  <td className="px-4 py-3 text-slate-700">Texto</td>
                  <td className="px-4 py-3 font-mono text-sm">"Olá" ou 'Mundo'</td>
                </tr>
                <tr className="hover:bg-yellow-50">
                  <td className="px-4 py-3 font-mono text-yellow-600">Number</td>
                  <td className="px-4 py-3 text-slate-700">Número</td>
                  <td className="px-4 py-3 font-mono text-sm">42 ou 3.14</td>
                </tr>
                <tr className="hover:bg-yellow-50">
                  <td className="px-4 py-3 font-mono text-yellow-600">Boolean</td>
                  <td className="px-4 py-3 text-slate-700">Verdadeiro ou Falso</td>
                  <td className="px-4 py-3 font-mono text-sm">true ou false</td>
                </tr>
                <tr className="hover:bg-yellow-50">
                  <td className="px-4 py-3 font-mono text-yellow-600">Array</td>
                  <td className="px-4 py-3 text-slate-700">Lista de valores</td>
                  <td className="px-4 py-3 font-mono text-sm">[1, 2, 3]</td>
                </tr>
                <tr className="hover:bg-yellow-50">
                  <td className="px-4 py-3 font-mono text-yellow-600">Object</td>
                  <td className="px-4 py-3 text-slate-700">Coleção de propriedades</td>
                  <td className="px-4 py-3 font-mono text-sm">{'{'}nome: "João"{'}'}  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Common Methods */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Métodos Úteis</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-yellow-500 pl-4">
              <h3 className="font-mono text-yellow-600 font-bold mb-2">console.log()</h3>
              <p className="text-slate-700">Mostra mensagens no console do navegador. Ótimo para debug!</p>
            </div>
            <div className="border-l-4 border-yellow-500 pl-4">
              <h3 className="font-mono text-yellow-600 font-bold mb-2">document.getElementById()</h3>
              <p className="text-slate-700">Encontra um elemento HTML pelo seu ID.</p>
            </div>
            <div className="border-l-4 border-yellow-500 pl-4">
              <h3 className="font-mono text-yellow-600 font-bold mb-2">addEventListener()</h3>
              <p className="text-slate-700">Escuta eventos como cliques e digitação.</p>
            </div>
            <div className="border-l-4 border-yellow-500 pl-4">
              <h3 className="font-mono text-yellow-600 font-bold mb-2">alert()</h3>
              <p className="text-slate-700">Mostra uma caixa de diálogo ao usuário.</p>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="bg-gradient-to-r from-yellow-100 to-yellow-50 rounded-lg p-8 border-2 border-yellow-300">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">💪 Dicas para Começar</h2>
          <ul className="space-y-3 text-slate-700">
            <li className="flex gap-3">
              <span className="font-bold text-yellow-600">1.</span>
              <span>Comece com variáveis simples e console.log() para entender como funciona.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-yellow-600">2.</span>
              <span>Use o DevTools (F12) para ver mensagens no console.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-yellow-600">3.</span>
              <span>Crie funções pequenas e simples primeiro.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-yellow-600">4.</span>
              <span>Teste seus eventos clicando em elementos e vendo o resultado.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-yellow-600">5.</span>
              <span>Não tenha medo de errar! Erros são como dicas do computador.</span>
            </li>
          </ul>
        </section>

        {/* Next Steps */}
        <section className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Próximos Passos</h2>
          <p className="text-slate-700 mb-6">
            Agora que você entende JavaScript, está pronto para aprender React e criar aplicações
            web modernas e profissionais!
          </p>
          <Link href="/react">
            <a className="no-underline">
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 text-lg">
                Ir para React →
              </Button>
            </a>
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-slate-400">
            JavaScript é poderoso! Quanto mais você pratica, mais coisas incríveis você consegue fazer! 🚀
          </p>
        </div>
      </footer>
    </div>
  );
}
