# Sergios-Dev — Portfólio de Sérgio Loyola

Portfólio multiplataforma de um desenvolvedor de software júnior com foco em aplicações web, mobile e full stack. Apresenta projetos com código-fonte verificável, experiência profissional, competências técnicas e currículo para impressão em PDF. Possui versões web, desktop e mobile.

**Acesse:** [sergios-dev.vercel.app](https://sergios-dev.vercel.app) · [LinkedIn](https://www.linkedin.com/in/s%C3%A9rgio-roberto-oliveira-loyola-420b86255/) · [GitHub](https://github.com/SergioRobert0)

## Visão geral

- Apresentação profissional, histórico e competências técnicas.
- Galeria de projetos com tecnologias e detalhes visuais.
- Currículo em PDF A4 disponível para download direto e impressão no navegador.
- Navegação por seções, indicador de leitura e animações sutis.
- Layout adaptado para desktop e dispositivos móveis.
- Metadados para compartilhamento, sitemap, `robots.txt` e manifesto PWA.
- Aplicativo desktop portátil criado com Electron.
- Aplicativo mobile nativo desenvolvido com Flutter.

O currículo para download fica em `public/curriculo-sergio-roberto-loyola.pdf`. Ao atualizar os dados em `components/ResumeGenerator.tsx` ou `constants/portfolio.ts`, exporte novamente o currículo em A4 pelo botão **Imprimir currículo** para manter o PDF sincronizado.

## Projetos em destaque

| Projeto | Descrição | Tecnologias principais |
| --- | --- | --- |
| **LoveInLoop** | Aplicação full stack com autenticação, mídia, Prisma/PostgreSQL, planos e pagamentos via webhook Mercado Pago. Repositório privado. | Next.js, React, TypeScript, Prisma, PostgreSQL |
| **[PsicoGestão](https://github.com/SergioRobert0/psicogestao)** | Desktop local com prontuários, relatórios, backup e testes. Em desenvolvimento, com pendências documentadas de criptografia do banco ativo. | Next.js, Electron, SQLite, Prisma |
| **[ProTech](https://github.com/SergioRobert0/ProTech-CTU)** | App educacional com trilhas, atividades, gamificação, persistência local e notificações. | Flutter, Dart, BLoC/Cubit, Hive, Firebase Messaging |
| **[Ajudaqui](https://github.com/SergioRobert0/Ajudaqui)** | Gestão de chamados com autenticação, controle de acesso, dashboards e API. | Next.js, TypeScript, Prisma, PostgreSQL |
| **[PontoCerto](https://github.com/SergioRobert0/Ponto-Certo)** | Registro de ponto com jornadas, persistência local, PIN com hash, bloqueio e testes. | Flutter, Dart, SharedPreferences |
| **[Monstros & Tesouros](https://github.com/SergioRobert0/Monstros-e-Tesouros-F-service-)** | Motor de jogo em camadas, agente heurístico inicial e testes headless. Fluxo de partida completa ainda em evolução. | Godot 4, GDScript, JSON |

Outros projetos incluem o aplicativo **Conecta Condomínio** (Flutter, Supabase em homologação e cache offline) e o projeto acadêmico **Clínica Médica** (Ruby on Rails/MVC). O Conecta Condomínio está em destaque no site e no currículo. Para a Clínica Médica, ainda não há repositório público verificado.

## Tecnologias

- **Web:** Next.js, React, TypeScript, Tailwind CSS e Framer Motion
- **Desktop:** Electron e electron-builder
- **Mobile:** Flutter e Dart
- **Back-end e dados:** APIs REST, Auth.js/NextAuth, Prisma, PostgreSQL, SQLite, Supabase e Firebase Messaging
- **Qualidade e interface:** arquitetura em camadas, testes automatizados, Zod, ESLint e Git/GitHub

## Executando localmente

### Web

#### Pré-requisitos

- Node.js 20 ou superior
- npm 10 ou superior

#### Instalação

```bash
git clone https://github.com/SergioRobert0/Sergios-Dev.git
cd Sergios-Dev
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Desktop

A versão desktop utiliza a exportação estática do Next.js dentro do Electron.

```bash
npm install
npm run desktop
```

Para gerar o executável portátil do Windows:

```bash
npm run desktop:build
```

O instalador será criado em `dist-desktop/`.

### Mobile

Tenha o Flutter instalado e um dispositivo ou emulador configurado. Em seguida:

```bash
cd portfolio_mobile
flutter pub get
flutter run
```

## Scripts disponíveis

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o ambiente de desenvolvimento. |
| `npm run build` | Cria a versão otimizada para produção. |
| `npm run start` | Executa a versão de produção após o build. |
| `npm run lint` | Analisa o código com ESLint. |
| `npm run desktop` | Compila e abre o portfólio no Electron. |
| `npm run desktop:build` | Gera o executável portátil para Windows. |

## Estrutura do projeto

```text
app/          # Rotas, layout, estilos globais e metadados
components/   # Componentes reutilizáveis e seções do portfólio
constants/    # Conteúdo e configurações exibidos no site
desktop/      # Processo principal da aplicação Electron
hooks/        # Hooks personalizados
portfolio_mobile/ # Aplicativo mobile desenvolvido em Flutter
public/assets/# Imagens e ilustrações dos projetos
types/        # Tipagens TypeScript
```

## Contato

Estou aberto a oportunidades, colaborações e conversas sobre tecnologia. Entre em contato pelo [LinkedIn](https://www.linkedin.com/in/s%C3%A9rgio-roberto-oliveira-loyola-420b86255/) ou envie um e-mail para [sergiorbt12@gmail.com](mailto:sergiorbt12@gmail.com).
