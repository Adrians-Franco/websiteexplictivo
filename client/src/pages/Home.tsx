import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code2, Palette, Zap, Layers, Server } from "lucide-react";

export default function Home() {
  const topics = [
    {
      id: "html",
      title: "HTML",
      description: "Aprenda a estrutura básica das páginas web",
      icon: Code2,
      color: "from-orange-400 to-orange-600",
    },
    {
      id: "css",
      title: "CSS",
      description: "Deixe suas páginas bonitas com estilos",
      icon: Palette,
      color: "from-blue-400 to-blue-600",
    },
    {
      id: "javascript",
      title: "JavaScript",
      description: "Adicione interatividade às suas páginas",
      icon: Zap,
      color: "from-yellow-400 to-yellow-600",
    },
    {
      id: "react",
      title: "React",
      description: "Crie componentes reutilizáveis e modernos",
      icon: Layers,
      color: "from-cyan-400 to-cyan-600",
    },
    {
      id: "nodejs",
      title: "Node.js",
      description: "Desenvolva o backend da sua aplicação",
      icon: Server,
      color: "from-green-400 to-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-slate-900">
            🚀 Curso Web para Iniciantes
          </h1>
          <p className="text-lg text-slate-600 mt-2">
            Aprenda as tecnologias fundamentais da web, do zero ao profissional
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Introduction Section */}
        <section className="mb-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Bem-vindo ao seu caminho de aprendizado!
          </h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Este curso foi criado especialmente para você que está começando no mundo da programação web.
            Aqui você vai aprender, passo a passo, como funcionam as principais tecnologias que usamos
            para criar sites e aplicações web.
          </p>
          <p className="text-slate-700 leading-relaxed">
            Cada seção tem explicações simples, exemplos práticos e dicas importantes. Vamos começar?
          </p>
        </section>

        {/* Topics Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {topics.map((topic) => {
            const IconComponent = topic.icon;
            return (
              <Link key={topic.id} href={`/${topic.id}`}>
                <a className="no-underline">
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${topic.color} flex items-center justify-center mb-4`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <CardTitle className="text-xl">{topic.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {topic.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </a>
              </Link>
            );
          })}
        </section>

        {/* How to Use Section */}
        <section className="bg-blue-50 rounded-lg p-8 border border-blue-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Como usar este curso?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-3">1️⃣</div>
              <h3 className="font-bold text-slate-900 mb-2">Escolha um tópico</h3>
              <p className="text-slate-700">
                Clique em qualquer um dos 5 tópicos acima para começar a aprender.
              </p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-3">2️⃣</div>
              <h3 className="font-bold text-slate-900 mb-2">Leia com atenção</h3>
              <p className="text-slate-700">
                Cada página tem explicações claras, exemplos práticos e dicas úteis.
              </p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-3">3️⃣</div>
              <h3 className="font-bold text-slate-900 mb-2">Pratique!</h3>
              <p className="text-slate-700">
                Teste os exemplos, faça seus próprios projetos e não tenha medo de errar.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-slate-400">
            Criado com ❤️ para ajudar você a começar sua jornada na programação web
          </p>
          <p className="text-slate-500 mt-2 text-sm">
            © 2024 Curso Web para Iniciantes
          </p>
        </div>
      </footer>
    </div>
  );
}
