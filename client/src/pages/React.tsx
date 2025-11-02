import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function React() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const codeExamples = [
    {
      id: "component",
      title: "Componente Simples",
      code: `function Saudacao() {
  return (
    <div>
      <h1>Olá, Mundo!</h1>
      <p>Este é meu primeiro componente React</p>
    </div>
  );
}

export default Saudacao;`,
    },
    {
      id: "state",
      title: "Estado (State)",
      code: `import { useState } from 'react';

function Contador() {
  const [numero, setNumero] = useState(0);

  return (
    <div>
      <p>Contagem: {numero}</p>
      <button onClick={() => setNumero(numero + 1)}>
        Aumentar
      </button>
    </div>
  );
}`,
    },
    {
      id: "props",
      title: "Props (Propriedades)",
      code: `function Cartao({ titulo, descricao }) {
  return (
    <div className="cartao">
      <h2>{titulo}</h2>
      <p>{descricao}</p>
    </div>
  );
}

// Usando o componente
<Cartao 
  titulo="Meu Cartão" 
  descricao="Este é um exemplo"
/>`,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-cyan-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-4 border-cyan-500">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-cyan-600">⚛️ React</h1>
            <p className="text-slate-600">A biblioteca de componentes</p>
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
        {/* What is React */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">O que é React?</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            React é uma biblioteca JavaScript que facilita a criação de interfaces web modernas e
            interativas. Em vez de escrever HTML e JavaScript separados, React permite que você
            crie "componentes" reutilizáveis que combinam HTML, CSS e JavaScript em um só lugar.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            React foi criado pelo Facebook e é usado por muitas das maiores empresas de tecnologia
            do mundo. Ele tornou o desenvolvimento web muito mais fácil e organizado!
          </p>
          <div className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded">
            <p className="font-bold text-cyan-900 mb-2">💡 Importante:</p>
            <p className="text-cyan-800">
              React é uma biblioteca, não uma linguagem. Você ainda usa JavaScript, mas de uma forma
              mais organizada e poderosa!
            </p>
          </div>
        </section>

        {/* Why Learn React */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Por que aprender React?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🧩 Componentes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  Crie peças reutilizáveis que você pode usar em várias páginas. Menos código, mais produtividade!
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">⚡ Rápido</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  React é muito rápido! Ele atualiza apenas as partes que mudaram, não a página inteira.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">🌟 Popular</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">
                  React é uma das tecnologias mais procuradas no mercado. Aprender React abre muitas portas!
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Key Concepts */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Conceitos Importantes</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-cyan-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">🧩 Componentes</h3>
              <p className="text-slate-700 mb-2">
                Componentes são peças reutilizáveis da sua aplicação. Cada componente é como uma função
                que retorna HTML.
              </p>
              <p className="text-slate-700">
                Exemplo: Um componente "Botão" que você pode usar em vários lugares.
              </p>
            </div>

            <div className="border-l-4 border-cyan-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">📊 Estado (State)</h3>
              <p className="text-slate-700 mb-2">
                Estado é como a memória de um componente. Quando o estado muda, o componente se atualiza
                automaticamente.
              </p>
              <p className="text-slate-700">
                Exemplo: Um contador que aumenta quando você clica no botão.
              </p>
            </div>

            <div className="border-l-4 border-cyan-500 pl-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">🎁 Props (Propriedades)</h3>
              <p className="text-slate-700 mb-2">
                Props são como argumentos de uma função. Você passa informações para um componente através
                de props.
              </p>
              <p className="text-slate-700">
                Exemplo: Um componente "Cartão" que recebe um título e uma descrição como props.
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
                <CardHeader className="bg-cyan-50">
                  <CardTitle>{example.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative">
                    <pre className="bg-slate-900 text-cyan-300 p-6 overflow-x-auto text-sm font-mono">
                      <code>{example.code}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard(example.code, example.id)}
                      className="absolute top-4 right-4 bg-cyan-500 hover:bg-cyan-600 text-white p-2 rounded transition-colors"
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

        {/* Hooks */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Hooks Importantes</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-cyan-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">useState</h3>
              <p className="text-slate-700">Permite que você adicione estado a um componente funcional.</p>
            </div>
            <div className="border-l-4 border-cyan-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">useEffect</h3>
              <p className="text-slate-700">Permite que você execute código quando o componente monta ou quando algo muda.</p>
            </div>
            <div className="border-l-4 border-cyan-500 pl-4">
              <h3 className="font-bold text-slate-900 mb-2">useContext</h3>
              <p className="text-slate-700">Permite que você compartilhe dados entre componentes sem passar props.</p>
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">React vs JavaScript Puro</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-cyan-100">
                <tr>
                  <th className="px-4 py-2 font-bold text-slate-900">Aspecto</th>
                  <th className="px-4 py-2 font-bold text-slate-900">JavaScript Puro</th>
                  <th className="px-4 py-2 font-bold text-slate-900">React</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr className="hover:bg-cyan-50">
                  <td className="px-4 py-3 font-bold text-slate-900">Organização</td>
                  <td className="px-4 py-3 text-slate-700">Pode ficar bagunçado</td>
                  <td className="px-4 py-3 text-slate-700">Organizado em componentes</td>
                </tr>
                <tr className="hover:bg-cyan-50">
                  <td className="px-4 py-3 font-bold text-slate-900">Reutilização</td>
                  <td className="px-4 py-3 text-slate-700">Difícil reutilizar código</td>
                  <td className="px-4 py-3 text-slate-700">Fácil reutilizar componentes</td>
                </tr>
                <tr className="hover:bg-cyan-50">
                  <td className="px-4 py-3 font-bold text-slate-900">Performance</td>
                  <td className="px-4 py-3 text-slate-700">Pode ser lenta em apps grandes</td>
                  <td className="px-4 py-3 text-slate-700">Muito rápida e otimizada</td>
                </tr>
                <tr className="hover:bg-cyan-50">
                  <td className="px-4 py-3 font-bold text-slate-900">Curva de Aprendizado</td>
                  <td className="px-4 py-3 text-slate-700">Mais fácil no início</td>
                  <td className="px-4 py-3 text-slate-700">Um pouco mais complexo</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Tips */}
        <section className="bg-gradient-to-r from-cyan-100 to-cyan-50 rounded-lg p-8 border-2 border-cyan-300">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">💪 Dicas para Começar</h2>
          <ul className="space-y-3 text-slate-700">
            <li className="flex gap-3">
              <span className="font-bold text-cyan-600">1.</span>
              <span>Comece com componentes simples e pequenos.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-cyan-600">2.</span>
              <span>Entenda bem useState antes de aprender outros hooks.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-cyan-600">3.</span>
              <span>Reutilize componentes! Não repita código.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-cyan-600">4.</span>
              <span>Use o React DevTools para debugar seus componentes.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-cyan-600">5.</span>
              <span>Pratique criando pequenos projetos: TODO list, calculadora, etc.</span>
            </li>
          </ul>
        </section>

        {/* Next Steps */}
        <section className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Próximos Passos</h2>
          <p className="text-slate-700 mb-6">
            Agora que você entende React, está pronto para aprender Node.js e criar o backend
            das suas aplicações!
          </p>
          <Link href="/nodejs">
            <a className="no-underline">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg">
                Ir para Node.js →
              </Button>
            </a>
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-slate-400">
            React é incrível! Você está no caminho certo para se tornar um desenvolvedor web profissional! 🚀
          </p>
        </div>
      </footer>
    </div>
  );
}
