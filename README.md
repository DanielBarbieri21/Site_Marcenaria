# 🪵 Marcenaria Zona Sul JF - Site Institucional

Site institucional e portfólio da **Marcenaria Zona Sul JF**, especializada em móveis planejados em Juiz de Fora - MG.
## Link do site: https://marcenariazonasul.netlify.app/

## 📋 Sobre o Projeto

Site single-page desenvolvido em **React + TypeScript + Vite**, focado em conversão para WhatsApp. Inclui:

- ✅ Página inicial com hero impactante
- ✅ Seção de serviços
- ✅ Portfólio de projetos
- ✅ Sobre a empresa
- ✅ Formulário de contato integrado com WhatsApp
- ✅ Mapa do Google Maps com localização
- ✅ Botão flutuante de WhatsApp
- ✅ Design responsivo e moderno
- ✅ SEO básico configurado

## 🚀 Tecnologias

- **React 18** - Biblioteca JavaScript
- **TypeScript** - Tipagem estática
- **Vite** - Build tool rápida
- **CSS3** - Estilização customizada

## 📦 Instalação

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Passos

1. Clone o repositório ou baixe os arquivos:
```bash
cd marcenaria-site
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra o navegador em `http://localhost:5173`

## 🛠️ Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Gera build de produção na pasta `dist`
- `npm run preview` - Visualiza o build de produção localmente
- `npm run lint` - Executa o linter ESLint

## 🌐 Deploy no Netlify

### Opção 1: Deploy via Git (Recomendado)

1. **Crie um repositório no GitHub/GitLab/Bitbucket:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/marcenaria-zona-sul-jf.git
   git push -u origin main
   ```

2. **No Netlify:**
   - Acesse [netlify.com](https://www.netlify.com)
   - Clique em "Add new site" → "Import an existing project"
   - Conecte seu repositório Git
   - Configure:
     - **Build command:** `npm run build`
     - **Publish directory:** `dist`
   - Clique em "Deploy site"

3. **Configuração automática:**
   - O arquivo `netlify.toml` já está configurado
   - O Netlify detectará automaticamente as configurações

### Opção 2: Deploy Manual (Drag & Drop)

1. Gere o build:
   ```bash
   npm run build
   ```

2. No Netlify:
   - Acesse o dashboard
   - Arraste a pasta `dist` para a área de deploy
   - Pronto! O site estará no ar

## 📝 Personalização

### Alterar número do WhatsApp

Edite o arquivo `src/App.tsx`:

```typescript
const WHATSAPP_NUMBER = "5532991182296"; // Altere aqui
```

### Adicionar fotos reais

1. Coloque as imagens em `src/assets/`
2. Importe no componente:
   ```typescript
   import fotoCozinha from "./assets/cozinha.jpg";
   ```
3. Substitua os placeholders no código

### Alterar endereço no mapa

O mapa está configurado em `src/App.tsx` na seção de contato. Edite o endereço no iframe do Google Maps.

## 📱 Informações de Contato

- **WhatsApp:** (32) 9 9118-2296
- **Endereço:** Rua Professora Etelvina Faro, 233 - Teixeiras - 36033-150 - Juiz de Fora - MG
- **Instagram:** @marcenariazonasuljfmg



Este projeto é privado e de uso exclusivo da Marcenaria Zona Sul JF.

---

🛠️ **Software desenvolvido por Daniel Barbieri**  
Engenheiro de Software | Full Stack Developer  

Código construído com foco em eficiência, organização, escalabilidade e boas práticas de desenvolvimento.

🌐 GitHub: https://github.com/DanielBarbieri21  
💼 LinkedIn: https://www.linkedin.com/in/daniel-barbieri-4990462a/

---


Para contribuir ou fazer alterações:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

---



