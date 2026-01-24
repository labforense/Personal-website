# 🌐 Personal Website - Marius Caff

Site pessoal e portfólio profissional de **Marius Caff**, especialista em Ciência da Computação e Cibersegurança.

🌍 **URL:** [mariuscaff.codes](https://mariuscaff.codes)

## 🚀 Tecnologias

- **Astro** - Framework web moderno
- **TailwindCSS** - Estilização utility-first
- **TypeScript** - Type safety
- **Netlify** - Hosting e CI/CD
- **Name.com** - Domínio

## ✨ Features

- ⚡ Performance otimizada (static-first)
- 📱 Design responsivo
- 🎨 Identidade visual personalizada (vermelho)
- 🔍 SEO e acessibilidade
- 📝 Blog com Markdown
- 💼 Portfólio de projetos
- 📧 Formulário de contato

## 🛠️ Desenvolvimento Local

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/labforense/Personal-website.git
cd Personal-website

# Instale dependências
npm install

# Inicie servidor de desenvolvimento
npm run dev

# Acesse http://localhost:4321
```

### Comandos

```bash
npm run dev       # Servidor de desenvolvimento
npm run build     # Build de produção
npm run preview   # Preview do build local
```

## 📝 Personalização

### Informações pessoais
Edite `src/config.ts` com seus dados pessoais, links e informações de contato.

### Cores
Personalize em `tailwind.config.cjs` - cores primárias são vermelho (#dc2626).

### Projetos
Adicione seus projetos em `src/pages/projetos.astro`.

### Blog
Crie posts em formato Markdown (estrutura pode ser expandida com Content Collections).

## 🚀 Deploy

### Netlify (Configurado)

O site já está configurado para deploy automático no Netlify:

1. Push para `main` dispara build automático
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Domínio: mariuscaff.codes

### Configuração Manual

Se precisar reconfigurar:

1. Conecte repositório no Netlify
2. Configure build settings conforme `netlify.toml`
3. Adicione domínio personalizado nas configurações

## 📂 Estrutura

```
/
├── public/              # Assets estáticos
├── src/
│   ├── components/      # Componentes reutilizáveis
│   ├── layouts/         # Layouts base
│   ├── pages/           # Páginas do site
│   ├── styles/          # Estilos globais
│   └── config.ts        # Configurações
├── astro.config.mjs     # Config Astro
├── tailwind.config.cjs  # Config Tailwind
└── netlify.toml         # Config Netlify
```

## 👤 Sobre o Autor

**Marius Caff** (@labforense)
- 🛡️ Especialista em Cibersegurança
- 💻 17 anos de experiência
- 🐍 Desenvolvedor Python
- 🔍 Análise Forense Digital
- 📚 Educador em Ética Hacker

## 📄 Licença

MIT - Uso livre

## 🤝 Contato

- **Email:** contato@mariuscaff.codes
- **GitHub:** [@labforense](https://github.com/labforense)
- **LinkedIn:** [Marius Caff](https://linkedin.com/in/mariuscaff)
- **DIO:** [Perfil DIO](https://www.dio.me/users/mariuscaff)
