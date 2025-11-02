import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function HTML() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const codeExamples = [
    {
      id: "basic",
      title: "Estrutura Básica",
      code: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Minha Primeira Página</title>
</head>
<body>
    <h1>Olá, Mundo!</h1>
    <p>Esta é minha primeira página web.</p>
</body>
</html>`,
    },
    {
      id: "elements",
      title: "Elementos Comuns",
      code: `<h1>Título Principal</h1>
<h2>Subtítulo</h2>
<p>Este é um parágrafo de texto.</p>

<a href="https://google.com">Clique aqui</a>

<img src="imagem.jpg" alt="Descrição">

<ul>
    <li>Item 1</li>
    <li>Item 2</li>
</ul>`,
    },
    {
      id: "form",
      title: "Formulário Simples",
      code: `<form>
    <label for="nome">Nome:</label>
    <input type="text" id="nome" name="nome">
    
    <label for="email">Email:</label>
    <input type="email" id="email" name="email">
    
    <button type="submit">Enviar</button>
</form>`,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-4 border-orange-500">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-orange-600">📝 HTML</h1>
            <p className="text-slate-600">HyperText Markup Language</p>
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
        {/* What is HTML */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">O que é HTML?</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            HTML é a linguagem que usamos para criar a estrutura de uma página web. Pense no HTML como
            o "esqueleto" de um site. Ele define onde ficam os títulos, parágrafos, imagens, botões e
            outros elementos na página.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            A sigla HTML significa "HyperText Markup Language", que em português é "Linguagem de Marcação
            de Hipertexto". Mas não se preocupe com o nome complicado! O que você precisa saber é que HTML
            é o bloco de construção básico de toda página web.
          </p>
          <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
            <p className="font-bold text-orange-900 mb-2">💡 Dica importante:</p>
            <p className="text-orange-800">
              HTML sozinho cria apenas a estrutura. Para deixar bonito, usamos CSS. Para adicionar
              interatividade, usamos JavaScript.
            </p>
          </div>
        </section>

        {/* Why Learn HTML */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Por que aprender HTML?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">✅ É fácil</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  HTML é muito mais fácil que outras linguagens de programação. Você vai aprender
                  o básico em poucas horas!
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🌐 Tudo usa HTML</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  Toda página web que você visita usa HTML. Sem HTML, não há web!
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🚀 É o começo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  HTML é o primeiro passo para aprender desenvolvimento web. Depois vem CSS e JavaScript.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Key Concepts */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Conceitos Importantes</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">🏷️ Tags (Etiquetas)</h3>
              <p className="text-slate-700 mb-2">
                Tags são como instruções que dizem ao navegador como mostrar o conteúdo. Elas sempre
                vêm entre sinais de menor e maior: &lt;tag&gt;
              </p>
              <p className="text-slate-700">
                Exemplo: &lt;h1&gt;Meu Título&lt;/h1&gt; - A tag &lt;h1&gt; diz "este é um título grande"
              </p>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">📦 Elementos</h3>
              <p className="text-slate-700 mb-2">
                Um elemento é a tag de abertura + conteúdo + tag de fechamento.
              </p>
              <p className="text-slate-700">
                Exemplo: &lt;p&gt;Este é um parágrafo&lt;/p&gt; - Todo isso junto é um elemento.
              </p>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">🎯 Atributos</h3>
              <p className="text-slate-700 mb-2">
                Atributos são informações extras que você adiciona às tags para controlar seu comportamento.
              </p>
              <p className="text-slate-700">
                Exemplo: &lt;a href="https://google.com"&gt;Clique aqui&lt;/a&gt; - "href" é um atributo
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
                <CardHeader className="bg-orange-50">
                  <CardTitle>{example.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative">
                    <pre className="bg-slate-900 text-orange-300 p-6 overflow-x-auto text-sm font-mono">
                      <code>{example.code}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard(example.code, example.id)}
                      className="absolute top-4 right-4 bg-orange-500 hover:bg-orange-600 text-white p-2 rounded transition-colors"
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

        {/* Common Tags */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Tags Mais Usadas</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-orange-100">
                <tr>
                  <th className="px-4 py-2 font-bold text-slate-900">Tag</th>
                  <th className="px-4 py-2 font-bold text-slate-900">O que faz</th>
                  <th className="px-4 py-2 font-bold text-slate-900">Exemplo</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr className="hover:bg-orange-50">
                  <td className="px-4 py-3 font-mono text-orange-600">&lt;h1&gt; a &lt;h6&gt;</td>
                  <td className="px-4 py-3 text-slate-700">Títulos de diferentes tamanhos</td>
                  <td className="px-4 py-3 font-mono text-sm">&lt;h1&gt;Título&lt;/h1&gt;</td>
                </tr>
                <tr className="hover:bg-orange-50">
                  <td className="px-4 py-3 font-mono text-orange-600">&lt;p&gt;</td>
                  <td className="px-4 py-3 text-slate-700">Parágrafo de texto</td>
                  <td className="px-4 py-3 font-mono text-sm">&lt;p&gt;Texto&lt;/p&gt;</td>
                </tr>
                <tr className="hover:bg-orange-50">
                  <td className="px-4 py-3 font-mono text-orange-600">&lt;a&gt;</td>
                  <td className="px-4 py-3 text-slate-700">Link para outra página</td>
                  <td className="px-4 py-3 font-mono text-sm">&lt;a href="url"&gt;Link&lt;/a&gt;</td>
                </tr>
                <tr className="hover:bg-orange-50">
                  <td className="px-4 py-3 font-mono text-orange-600">&lt;img&gt;</td>
                  <td className="px-4 py-3 text-slate-700">Imagem</td>
                  <td className="px-4 py-3 font-mono text-sm">&lt;img src="foto.jpg"&gt;</td>
                </tr>
                <tr className="hover:bg-orange-50">
                  <td className="px-4 py-3 font-mono text-orange-600">&lt;button&gt;</td>
                  <td className="px-4 py-3 text-slate-700">Botão clicável</td>
                  <td className="px-4 py-3 font-mono text-sm">&lt;button&gt;Clique&lt;/button&gt;</td>
                </tr>
                <tr className="hover:bg-orange-50">
                  <td className="px-4 py-3 font-mono text-orange-600">&lt;div&gt;</td>
                  <td className="px-4 py-3 text-slate-700">Contêiner genérico</td>
                  <td className="px-4 py-3 font-mono text-sm">&lt;div&gt;Conteúdo&lt;/div&gt;</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Tips */}
        <section className="bg-gradient-to-r from-orange-100 to-orange-50 rounded-lg p-8 border-2 border-orange-300">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">💪 Dicas para Começar</h2>
          <ul className="space-y-3 text-slate-700">
            <li className="flex gap-3">
              <span className="font-bold text-orange-600">1.</span>
              <span>Comece simples! Crie uma página com apenas um título e um parágrafo.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-orange-600">2.</span>
              <span>Use um editor de texto como VS Code para escrever seu HTML.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-orange-600">3.</span>
              <span>Sempre feche suas tags! Se abrir &lt;p&gt;, feche com &lt;/p&gt;.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-orange-600">4.</span>
              <span>Use nomes descritivos para seus arquivos: "index.html", "sobre.html".</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-orange-600">5.</span>
              <span>Teste suas páginas no navegador! Abra o arquivo .html em qualquer navegador.</span>
            </li>
          </ul>
        </section>

        {/* Next Steps */}
        <section className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Próximos Passos</h2>
          <p className="text-slate-700 mb-6">
            Agora que você entendeu o básico de HTML, está pronto para aprender CSS e deixar suas
            páginas muito mais bonitas!
          </p>
          <Link href="/css">
            <a className="no-underline">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
                Ir para CSS →
              </Button>
            </a>
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-slate-400">
            Aprendendo HTML? Você está no caminho certo! 🎉
          </p>
        </div>
      </footer>
    </div>
  );
}
