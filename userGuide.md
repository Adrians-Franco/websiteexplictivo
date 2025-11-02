# Curso Web para Iniciantes - Guia do Usuário

## Bem-vindo ao seu website educativo!

**Propósito:** Este website oferece um curso completo e gratuito sobre as tecnologias fundamentais da web: HTML, CSS, JavaScript, React e Node.js. Cada página contém explicações simples, exemplos práticos e dicas para iniciantes.

**Acesso:** Público - qualquer pessoa pode acessar e aprender!

---

## Powered by Manus

Este website foi criado com as tecnologias mais modernas:

- **Frontend:** React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui components
- **Roteamento:** Wouter para navegação entre páginas
- **Design:** Responsivo e otimizado para todos os dispositivos
- **Deployment:** Auto-scaling infrastructure com global CDN

O resultado é uma experiência de aprendizado rápida, bonita e acessível em qualquer dispositivo!

---

## Usando Seu Website

### 1. **Navegação Principal**
Clique em qualquer um dos 5 cartões na página inicial para começar a aprender:
- **"📝 HTML"** - Aprenda a estrutura das páginas web
- **"🎨 CSS"** - Deixe suas páginas bonitas com estilos
- **"⚡ JavaScript"** - Adicione interatividade às páginas
- **"⚛️ React"** - Crie componentes reutilizáveis
- **"🟢 Node.js"** - Desenvolva o backend da sua aplicação

### 2. **Conteúdo Educativo**
Cada página contém:
- **Explicações claras** em linguagem de iniciante
- **Exemplos de código** que você pode copiar
- **Botão "Copiar"** para copiar códigos facilmente
- **Tabelas comparativas** para entender conceitos
- **Dicas importantes** destacadas em caixas coloridas

### 3. **Navegação Entre Páginas**
- Use o botão "Voltar" em cada página para retornar ao início
- Use os botões "Ir para [Próximo Tópico]" para seguir a sequência recomendada
- A ordem sugerida é: HTML → CSS → JavaScript → React → Node.js

---

## Gerenciando Seu Website

### Acessar o Management UI
Você pode gerenciar seu website através do painel de controle:

- **Preview:** Veja seu website ao vivo enquanto desenvolve
- **Code:** Acesse todos os arquivos do projeto
- **Dashboard:** Monitore visitantes e performance
- **Settings:** Configure título, logo e domínio
- **Secrets:** Gerencie variáveis de ambiente (se necessário)

### Publicar Mudanças
Quando fizer alterações no código:
1. Clique em "Save Checkpoint" para salvar seu progresso
2. Clique em "Publish" para colocar as mudanças no ar

---

## Desenvolvendo Localmente com VS Code

### Pré-requisitos
- Node.js instalado (versão 18+)
- VS Code instalado
- Git instalado

### Passo 1: Clonar o Repositório
```bash
git clone https://github.com/seu-usuario/curso_web_iniciante.git
cd curso_web_iniciante
```

### Passo 2: Instalar Dependências
```bash
npm install
```

### Passo 3: Iniciar o Servidor de Desenvolvimento
```bash
npm run dev
```

O website estará disponível em `http://localhost:5173`

### Passo 4: Editar Arquivos
As páginas estão em `client/src/pages/`:
- `Home.tsx` - Página inicial
- `HTML.tsx` - Página sobre HTML
- `CSS.tsx` - Página sobre CSS
- `JavaScript.tsx` - Página sobre JavaScript
- `React.tsx` - Página sobre React
- `NodeJS.tsx` - Página sobre Node.js

### Passo 5: Fazer Commit e Push
```bash
git add .
git commit -m "Descrição das mudanças"
git push origin main
```

---

## Configurando GitHub Pages

### Opção 1: Deployment Automático (Recomendado)
1. Vá para as configurações do repositório no GitHub
2. Procure por "Pages" na seção de configurações
3. Selecione "Deploy from a branch"
4. Escolha a branch `main` e a pasta `dist`
5. Salve e aguarde o deployment

### Opção 2: Build Manual
```bash
npm run build
```

Os arquivos compilados estarão em `dist/`. Você pode fazer upload desses arquivos diretamente para GitHub Pages.

---

## Estrutura do Projeto

```
curso_web_iniciante/
├── client/
│   ├── src/
│   │   ├── pages/           # Páginas do curso
│   │   ├── components/      # Componentes reutilizáveis
│   │   ├── App.tsx          # Roteamento principal
│   │   └── index.css        # Estilos globais
│   ├── public/              # Arquivos estáticos
│   └── index.html           # HTML principal
├── package.json             # Dependências do projeto
├── vite.config.ts           # Configuração do Vite
└── README.md                # Documentação
```

---

## Próximos Passos

**Parabéns por criar este website educativo!** Aqui estão algumas ideias para melhorar ainda mais:

1. **Adicionar exercícios interativos** - Crie quizzes para cada tópico
2. **Adicionar mais exemplos** - Inclua projetos práticos que os alunos possam fazer
3. **Criar um certificado** - Quando completarem o curso, ofereça um certificado
4. **Adicionar comentários** - Permita que os alunos façam perguntas
5. **Traduzir para outros idiomas** - Expanda o alcance do seu curso

Fale com Manus AI anytime para solicitar essas mudanças ou adicionar novas funcionalidades!

---

**Criado com ❤️ para ajudar iniciantes a aprender desenvolvimento web**
