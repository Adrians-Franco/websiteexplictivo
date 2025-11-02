# 🚀 Curso Web para Iniciantes - Guia de Setup

Um website educativo completo sobre HTML, CSS, JavaScript, React e Node.js, criado especialmente para iniciantes.

## 📋 Pré-requisitos

- **Node.js** 18+ ([Download aqui](https://nodejs.org/))
- **Git** ([Download aqui](https://git-scm.com/))
- **VS Code** ou qualquer editor de texto ([Download aqui](https://code.visualstudio.com/))

## 🛠️ Instalação Local

### 1. Clone o Repositório
```bash
git clone https://github.com/seu-usuario/curso_web_iniciante.git
cd curso_web_iniciante
```

### 2. Instale as Dependências
```bash
npm install
```

### 3. Inicie o Servidor de Desenvolvimento
```bash
npm run dev
```

Abra seu navegador e acesse: **http://localhost:5173**

## 📁 Estrutura do Projeto

```
curso_web_iniciante/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx          # Página inicial
│   │   │   ├── HTML.tsx          # Lição sobre HTML
│   │   │   ├── CSS.tsx           # Lição sobre CSS
│   │   │   ├── JavaScript.tsx    # Lição sobre JavaScript
│   │   │   ├── React.tsx         # Lição sobre React
│   │   │   └── NodeJS.tsx        # Lição sobre Node.js
│   │   ├── components/           # Componentes reutilizáveis
│   │   ├── App.tsx               # Roteamento principal
│   │   └── index.css             # Estilos globais
│   ├── public/                   # Arquivos estáticos
│   └── index.html                # HTML principal
├── package.json                  # Dependências
├── vite.config.ts                # Configuração Vite
├── tsconfig.json                 # Configuração TypeScript
└── README.md                     # Este arquivo
```

## 🎨 Tecnologias Utilizadas

- **React 19** - Biblioteca para UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS 4** - Estilos utilitários
- **shadcn/ui** - Componentes prontos
- **Wouter** - Roteamento leve
- **Vite** - Build tool rápido

## 📝 Editando o Conteúdo

### Adicionar uma Nova Página
1. Crie um novo arquivo em `client/src/pages/MinhaPagina.tsx`
2. Importe em `client/src/App.tsx`
3. Adicione a rota no Router

Exemplo:
```tsx
import MinhaPagina from "./pages/MinhaPagina";

function Router() {
  return (
    <Switch>
      <Route path="/minhapage" component={MinhaPagina} />
      {/* ... outras rotas */}
    </Switch>
  );
}
```

### Editar uma Página Existente
Abra o arquivo correspondente em `client/src/pages/` e faça suas alterações. O Vite fará hot reload automaticamente!

## 🚀 Build para Produção

```bash
npm run build
```

Os arquivos compilados estarão em `dist/`. Você pode fazer upload desses arquivos para qualquer servidor web.

## 📤 Deploy no GitHub Pages

### Método 1: Automático (Recomendado)
1. Faça push do seu código para GitHub
2. Vá em **Settings** → **Pages**
3. Selecione "Deploy from a branch"
4. Escolha `main` branch e pasta `dist`
5. Salve e aguarde o deployment

### Método 2: Manual
```bash
# Build o projeto
npm run build

# Copie os arquivos de dist/ para GitHub Pages
# Ou use uma ação do GitHub para automatizar
```

## 🔧 Comandos Úteis

```bash
# Desenvolvimento
npm run dev              # Inicia servidor de desenvolvimento

# Build
npm run build            # Compila para produção
npm run preview          # Visualiza o build localmente

# Linting
npm run lint             # Verifica erros de código
npm run type-check       # Verifica tipos TypeScript
```

## 📚 Estrutura das Páginas

Cada página segue este padrão:
- **Header** com título e botão voltar
- **Seção "O que é?"** com explicação
- **Seção "Por que aprender?"** com benefícios
- **Seção "Conceitos Importantes"** com definições
- **Exemplos de Código** com botão copiar
- **Tabelas Comparativas** com informações
- **Dicas Importantes** destacadas
- **Próximos Passos** com navegação

## 🎓 Conteúdo do Curso

1. **HTML** - Estrutura básica das páginas web
2. **CSS** - Estilos e design responsivo
3. **JavaScript** - Interatividade e lógica
4. **React** - Componentes e estado
5. **Node.js** - Backend e APIs

Cada lição é escrita em linguagem simples e inclui exemplos práticos!

## 🐛 Troubleshooting

### Porta 5173 já está em uso
```bash
npm run dev -- --port 3000
```

### Erro de dependências
```bash
rm -rf node_modules package-lock.json
npm install
```

### Erro de TypeScript
```bash
npm run type-check
```

## 📞 Suporte

Para dúvidas ou sugestões, abra uma issue no GitHub ou entre em contato!

## 📄 Licença

Este projeto é de código aberto e disponível para uso livre.

---

**Criado com ❤️ para ajudar iniciantes a aprender desenvolvimento web**
