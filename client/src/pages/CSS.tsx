import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function CSS() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const codeExamples = [
    {
      id: "basic",
      title: "CSS Básico",
      code: `/* Selecionar por tag */
h1 {
    color: blue;
    font-size: 32px;
}

/* Selecionar por classe */
.titulo-principal {
    color: red;
    text-align: center;
}

/* Selecionar por ID */
#menu {
    background-color: gray;
    padding: 10px;
}`,
    },
    {
      id: "colors",
      title: "Cores e Fundos",
      code: `/* Cores de texto */
p {
    color: #333333;  /* Código hexadecimal */
    color: rgb(51, 51, 51);  /* RGB */
    color: blue;  /* Nome da cor */
}

/* Fundos */
div {
    background-color: yellow;
    background-image: url('imagem.jpg');
}`,
    },
    {
      id: "layout",
      title: "Layout com Flexbox",
      code: `/* Container flexível */
.container {
    display: flex;
    justify-content: center;  /* Centraliza horizontalmente */
    align-items: center;      /* Centraliza verticalmente */
    gap: 20px;                /* Espaço entre itens */
}

.item {
    flex: 1;  /* Itens ocupam espaço igual */
    padding: 20px;
}`,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-4 border-blue-500">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-blue-600">🎨 CSS</h1>
            <p className="text-slate-600">Cascading Style Sheets</p>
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
        {/* What is CSS */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">O que é CSS?</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            CSS é a linguagem que usamos para deixar as páginas web bonitas! Se HTML é o "esqueleto",
            CSS é a "roupa e maquiagem". Com CSS, você controla cores, tamanhos, posições, animações
            e muito mais.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            CSS significa "Cascading Style Sheets" (Folhas de Estilo em Cascata). Mas o que você
            precisa saber é que CSS é o que torna as páginas web visualmente atraentes.
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <p className="font-bold text-blue-900 mb-2">💡 Lembre-se:</p>
            <p className="text-blue-800">
              HTML estrutura a página, CSS deixa bonita. Você precisa dos dois!
            </p>
          </div>
        </section>

        {/* Why Learn CSS */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Por que aprender CSS?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🎨 Criatividade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  Com CSS, você pode criar qualquer design que imaginar. As possibilidades são infinitas!
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">📱 Responsivo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  CSS permite que suas páginas fiquem bonitas em celulares, tablets e computadores.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">⚡ Profissional</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  Toda página web profissional usa CSS. É uma habilidade essencial!
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Key Concepts */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Conceitos Importantes</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">🎯 Seletores</h3>
              <p className="text-slate-700 mb-2">
                Seletores são como você escolhe qual elemento HTML você quer estilizar.
              </p>
              <p className="text-slate-700">
                Exemplo: h1 { } - Isso significa "aplique estilo a todos os &lt;h1&gt;"
              </p>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">🏷️ Propriedades</h3>
              <p className="text-slate-700 mb-2">
                Propriedades são as características que você quer mudar, como cor, tamanho, etc.
              </p>
              <p className="text-slate-700">
                Exemplo: color: red; - Isso muda a cor do texto para vermelho
              </p>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">📦 Classes e IDs</h3>
              <p className="text-slate-700 mb-2">
                Classes e IDs permitem que você escolha elementos específicos para estilizar.
              </p>
              <p className="text-slate-700">
                Classes: .nome (pode ser usada várias vezes) | IDs: #nome (única por página)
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
                <CardHeader className="bg-blue-50">
                  <CardTitle>{example.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative">
                    <pre className="bg-slate-900 text-blue-300 p-6 overflow-x-auto text-sm font-mono">
                      <code>{example.code}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard(example.code, example.id)}
                      className="absolute top-4 right-4 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded transition-colors"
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

        {/* Common Properties */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Propriedades Mais Usadas</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-blue-100">
                <tr>
                  <th className="px-4 py-2 font-bold text-slate-900">Propriedade</th>
                  <th className="px-4 py-2 font-bold text-slate-900">O que faz</th>
                  <th className="px-4 py-2 font-bold text-slate-900">Exemplo</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr className="hover:bg-blue-50">
                  <td className="px-4 py-3 font-mono text-blue-600">color</td>
                  <td className="px-4 py-3 text-slate-700">Muda a cor do texto</td>
                  <td className="px-4 py-3 font-mono text-sm">color: red;</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-4 py-3 font-mono text-blue-600">background-color</td>
                  <td className="px-4 py-3 text-slate-700">Muda a cor de fundo</td>
                  <td className="px-4 py-3 font-mono text-sm">background-color: blue;</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-4 py-3 font-mono text-blue-600">font-size</td>
                  <td className="px-4 py-3 text-slate-700">Muda o tamanho do texto</td>
                  <td className="px-4 py-3 font-mono text-sm">font-size: 20px;</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-4 py-3 font-mono text-blue-600">padding</td>
                  <td className="px-4 py-3 text-slate-700">Espaço interno do elemento</td>
                  <td className="px-4 py-3 font-mono text-sm">padding: 10px;</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-4 py-3 font-mono text-blue-600">margin</td>
                  <td className="px-4 py-3 text-slate-700">Espaço externo do elemento</td>
                  <td className="px-4 py-3 font-mono text-sm">margin: 20px;</td>
                </tr>
                <tr className="hover:bg-blue-50">
                  <td className="px-4 py-3 font-mono text-blue-600">border</td>
                  <td className="px-4 py-3 text-slate-700">Adiciona uma borda</td>
                  <td className="px-4 py-3 font-mono text-sm">border: 2px solid black;</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* How to Use CSS */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Como usar CSS?</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">1. CSS Interno (no HTML)</h3>
              <pre className="bg-slate-900 text-blue-300 p-4 rounded overflow-x-auto text-sm font-mono mb-2">
                <code>{`<style>
    h1 { color: blue; }
</style>`}</code>
              </pre>
            </div>
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">2. CSS Externo (arquivo separado)</h3>
              <pre className="bg-slate-900 text-blue-300 p-4 rounded overflow-x-auto text-sm font-mono mb-2">
                <code>{`<link rel="stylesheet" href="estilos.css">`}</code>
              </pre>
              <p className="text-slate-700 text-sm">Esta é a forma mais comum e recomendada!</p>
            </div>
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">3. CSS Inline (direto na tag)</h3>
              <pre className="bg-slate-900 text-blue-300 p-4 rounded overflow-x-auto text-sm font-mono mb-2">
                <code>{`<h1 style="color: blue;">Título</h1>`}</code>
              </pre>
              <p className="text-slate-700 text-sm">Não recomendado - difícil de manter!</p>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="bg-gradient-to-r from-blue-100 to-blue-50 rounded-lg p-8 border-2 border-blue-300">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">💪 Dicas para Começar</h2>
          <ul className="space-y-3 text-slate-700">
            <li className="flex gap-3">
              <span className="font-bold text-blue-600">1.</span>
              <span>Comece com cores e tamanhos simples.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-blue-600">2.</span>
              <span>Use classes para estilizar múltiplos elementos iguais.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-blue-600">3.</span>
              <span>Experimente! Mude as cores, tamanhos e veja o resultado.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-blue-600">4.</span>
              <span>Use o DevTools do navegador (F12) para inspecionar elementos.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-blue-600">5.</span>
              <span>Aprenda sobre Flexbox e Grid - são essenciais para layouts modernos!</span>
            </li>
          </ul>
        </section>

        {/* Next Steps */}
        <section className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Próximos Passos</h2>
          <p className="text-slate-700 mb-6">
            Agora que você sabe CSS, está pronto para aprender JavaScript e adicionar interatividade
            às suas páginas!
          </p>
          <Link href="/javascript">
            <a className="no-underline">
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 text-lg">
                Ir para JavaScript →
              </Button>
            </a>
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-slate-400">
            CSS é poderoso! Continue praticando e criando coisas lindas! 🎨
          </p>
        </div>
      </footer>
    </div>
  );
}
