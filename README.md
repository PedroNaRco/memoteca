# 📝 Memoteca

> Uma aplicação web para compartilhar pensamentos, frases e citações inspiradoras.

![Angular](https://img.shields.io/badge/Angular-21.0.0-red?style=flat-square&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue?style=flat-square&logo=typescript)
![JSON Server](https://img.shields.io/badge/JSON_Server-1.0.0--beta.3-green?style=flat-square)

## 📋 Sobre o Projeto

**Memoteca** é uma aplicação desenvolvida em Angular que permite aos usuários criar, visualizar, editar e excluir pensamentos. O projeto utiliza uma arquitetura moderna com componentes standalone e um backend simulado com JSON Server para persistência de dados.

### ✨ Funcionalidades

- ✅ **Criar Pensamentos** - Adicione novos pensamentos com conteúdo, autoria e modelo visual
- 📖 **Listar Pensamentos** - Visualize todos os pensamentos em um mural interativo
- ✏️ **Editar Pensamentos** - Atualize pensamentos existentes
- 🗑️ **Excluir Pensamentos** - Remova pensamentos com confirmação
- 🎨 **Três Modelos Visuais** - Escolha entre 3 estilos diferentes de cards
- 📱 **Interface Responsiva** - Design adaptável para diferentes dispositivos

---

## 🏗️ Arquitetura do Projeto

```
memoteca/
├── src/                          # Código-fonte do frontend
│   ├── app/
│   │   ├── componentes/
│   │   │   ├── cabecalho/       # Componente de cabeçalho
│   │   │   ├── rodape/          # Componente de rodapé
│   │   │   └── pensamentos/     # Módulo de pensamentos
│   │   │       ├── criar-pensamento/
│   │   │       ├── listar-pensamento/
│   │   │       ├── editar-pensamento/
│   │   │       ├── excluir-pensamento/
│   │   │       ├── pensamento/  # Componente de card
│   │   │       ├── pensamento.ts        # Interface
│   │   │       └── service-pensamento.ts # Service HTTP
│   │   ├── app.routes.ts        # Configuração de rotas
│   │   └── app.ts               # Componente raiz
│   ├── assets/                  # Imagens e recursos estáticos
│   └── styles.css               # Estilos globais
│
└── backend/                     # Backend simulado
    ├── db.json                  # Banco de dados JSON
    └── package.json
```

---

## 🚀 Tecnologias Utilizadas

### Frontend
- **Angular 21.0.0** - Framework principal
- **TypeScript 5.9.2** - Linguagem de programação
- **RxJS 7.8.0** - Programação reativa
- **Angular Router** - Navegação entre páginas
- **Angular Forms** - Formulários reativos e template-driven

### Backend
- **JSON Server 1.0.0-beta.3** - API REST simulada
- **Node.js** - Ambiente de execução

### Ferramentas de Desenvolvimento
- **Angular CLI 21.0.2** - Interface de linha de comando
- **Vitest 4.0.8** - Framework de testes
- **Prettier** - Formatação de código

---

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 18 ou superior)
- **npm** (versão 10.9.2 ou superior)
- **Angular CLI** (opcional, mas recomendado)

```bash
# Verificar versões instaladas
node --version
npm --version
```

---

## 🔧 Instalação e Configuração

### 1️⃣ Clone o Repositório

```bash
git clone https://github.com/PedroNaRco/memoteca.git
cd memoteca
```

### 2️⃣ Instale as Dependências do Frontend

```bash
npm install
```

### 3️⃣ Instale as Dependências do Backend

```bash
cd backend
npm install
cd ..
```

---

## ▶️ Executando o Projeto

Para executar o projeto completo, você precisa iniciar **dois servidores** em terminais separados:

### Terminal 1: Backend (JSON Server)

```bash
cd backend
npm start
```

O servidor backend estará rodando em: **http://localhost:3000**

### Terminal 2: Frontend (Angular)

```bash
npm start
# ou
ng serve
```

O aplicativo estará disponível em: **http://localhost:4200**

---

## 🌐 Rotas da Aplicação

| Rota | Componente | Descrição |
|------|-----------|-----------|
| `/` | ListarPensamento | Página inicial (redireciona para listar) |
| `/listarPensamentos` | ListarPensamento | Mural com todos os pensamentos |
| `/criarPensamento` | CriarPensamento | Formulário para criar novo pensamento |
| `/pensamentos/editarPensamento/:id` | EditarPensamento | Formulário para editar pensamento |
| `/pensamentos/excluirPensamento/:id` | ExcluirPensamento | Modal de confirmação de exclusão |

---

## 🔌 API Endpoints

O backend JSON Server expõe os seguintes endpoints:

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/pensamentos` | Lista todos os pensamentos |
| `GET` | `/pensamentos/:id` | Busca um pensamento por ID |
| `POST` | `/pensamentos` | Cria um novo pensamento |
| `PUT` | `/pensamentos/:id` | Atualiza um pensamento existente |
| `DELETE` | `/pensamentos/:id` | Exclui um pensamento |

### Estrutura de Dados (Pensamento)

```typescript
interface Pensamento {
  id?: number;
  conteudo: string;
  autoria: string;
  modelo: 'modelo1' | 'modelo2' | 'modelo3';
}
```

---

## 🧪 Testes

Execute os testes unitários com Vitest:

```bash
npm test
```

---

## 🏗️ Build de Produção

Para criar uma build otimizada para produção:

```bash
npm run build
```

Os arquivos compilados estarão na pasta `dist/`.

---

## 📂 Estrutura de Componentes

### ServicePensamento

Service responsável por toda comunicação HTTP com o backend:

- `listar()` - Retorna Observable com lista de pensamentos
- `criarPensamento(pensamento)` - Cria novo pensamento
- `editarPensamento(pensamento)` - Atualiza pensamento existente
- `excluirPensamento(id)` - Remove pensamento
- `buscarPorId(id)` - Busca pensamento específico

### Componentes Principais

- **CriarPensamento** - Formulário com validação e preview em tempo real
- **ListarPensamento** - Grid responsivo de cards de pensamentos
- **EditarPensamento** - Formulário pré-preenchido para edição
- **ExcluirPensamento** - Modal de confirmação com overlay
- **Pensamento** - Card reutilizável com 3 estilos visuais

---

## 🎨 Modelos Visuais

A aplicação oferece 3 modelos de cards:

- **Modelo 1** - Box-shadow azul escuro (#154580)
- **Modelo 2** - Box-shadow azul claro (#6BD1FF)
- **Modelo 3** - Box-shadow verde (#84EEC1)

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abrir um Pull Request

---

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais.

---

## 👨‍💻 Autor

**Pedro Narciso**

- GitHub: [@PedroNaRco](https://github.com/PedroNaRco)

---

## 📚 Recursos Adicionais

- [Documentação do Angular](https://angular.dev)
- [Angular CLI Reference](https://angular.dev/tools/cli)
- [JSON Server Documentation](https://github.com/typicode/json-server)
- [RxJS Documentation](https://rxjs.dev)

---

## 🐛 Problemas Conhecidos

Se encontrar algum problema, por favor abra uma [issue](https://github.com/PedroNaRco/memoteca/issues) no GitHub.

---

<div align="center">
  
**Desenvolvido com ❤️ usando Angular**

</div>
