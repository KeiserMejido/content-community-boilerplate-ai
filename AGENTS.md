# AGENTS.md — Guia de Contexto e Diretrizes para Agentes de IA

Este documento fornece o contexto arquitetural, os princípios de engenharia e as diretrizes operacionais do projeto **content-community-boilerplate-ai** para qualquer modelo ou agente de IA que atue neste repositório.

> **Regra de Perenidade**: Este arquivo foi projetado para ter validade de longo prazo. **Não adicione** informações que envelhecem rápido (como versões exatas de pacotes, árvores de diretórios estáticas, listas de rotas atuais ou status temporários de tarefas). Sempre consulte o código-fonte e o `package.json` como única fonte da verdade para o estado atual do projeto.

---

## 1. Visão e Propósito do Projeto

O **content-community-boilerplate-ai** é uma base (boilerplate) voltada para a construção de plataformas de conteúdo e comunidade (como fóruns técnicos, redes de publicações colaborativas e portais de discussão).

O objetivo central do projeto é manter uma estrutura limpa, compreensível, escalável e de fácil manutenção, servindo tanto como fundação sólida de engenharia quanto como referência prática de desenvolvimento web moderno.

---

## 2. Descoberta Dinâmica do Ambiente (Single Source of Truth)

Antes de planejar ou executar alterações, qualquer agente deve inspecionar dinamicamente o repositório:

1. **Dependências e Scripts**: Leia o arquivo `package.json` na raiz para identificar quais scripts (`dev`, `build`, `test`, `lint`, etc.), bibliotecas e ferramentas estão instalados no momento.
2. **Estrutura de Rotas e Módulos**: Inspecione a estrutura de pastas (a começar por `app/` e demais diretórios da raiz) para compreender os padrões vigentes de organização de rotas, componentes, modelos de domínio e infraestrutura.
3. **Configurações de Ambiente**: Verifique arquivos de exemplo de variáveis de ambiente (ex.: `.env.example`, quando existirem) e arquivos de configuração da stack antes de assumir integrações externas.

---

## 3. Princípios de Arquitetura e Design

### 3.1. Simplicidade e Pragmatismo (KISS & YAGNI)

- **Comece simples**: Implemente a solução mais direta, legível e robusta que resolva o problema real solicitado.
- **Sem abstrações prematuras**: Não crie camadas genéricas complexas, padrões de projeto rebuscados ou configurações antecipadas para casos de uso que ainda não existem.
- **Zero dependências desnecessárias**: Priorize APIs nativas da plataforma (Web APIs, Node.js, React e Next.js) antes de sugerir ou instalar pacotes de terceiros.

### 3.2. Convenções de Frontend (Next.js App Router & React)

- **Server Components por padrão**: No App Router (`app/`), mantenha os componentes como React Server Components por padrão. Utilize `"use client"` apenas nas folhas da árvore que realmente exijam interatividade no navegador (estado local, efeitos ou APIs do DOM).
- **Semântica e Acessibilidade**: Utilize HTML semântico, atributos de acessibilidade adequados e mantenha o idioma padrão da aplicação (`pt-BR`) consistente na interface.
- **Estilização Limpa**: Siga o padrão de estilização já adotado no repositório (verificando `app/globals.css` e os componentes existentes) sem introduzir múltiplos paradigmas concorrentes de CSS sem solicitação explícita.

### 3.3. Separação de Responsabilidades (Evolução do Domínio)

À medida que o projeto cresce (APIs, banco de dados, autenticação, regras de negócio), preserve limites claros entre responsabilidades:

- **Interface e Rotas (`app/`)**: Responsável pela apresentação visual, layouts, páginas e pontos de entrada de rotas/endpoints.
- **Regras de Negócio e Domínio**: A lógica central da comunidade/conteúdo deve ser desacoplada da camada de visualização e de detalhes de framework, facilitando testes automatizados e manutenção.
- **Infraestrutura e Persistência**: Conexões com banco de dados, clientes de serviços externos e utilitários de baixo nível devem ficar isolados das regras de negócio.

---

## 4. Diretrizes de Trabalho para Agentes de IA

### Fluxo de Execução Recomendado

1. **Compreender antes de alterar**: Leia os arquivos diretamente relacionados à tarefa antes de propor mudanças. Se um requisito de negócio for ambíguo, peça esclarecimento ao usuário em vez de adivinhar.
2. **Mudanças cirúrgicas e focadas**: Altere apenas o que for necessário para cumprir o objetivo solicitado. Evite refatorar código não relacionado ou reformatar arquivos inteiros sem necessidade.
3. **Validação contínua**: Após realizar alterações, execute os comandos de verificação disponíveis no `package.json` (como testes, lint ou build) para garantir que nada foi quebrado.

### Segurança e Confiabilidade

- **Segredos e Credenciais**: Nunca adicione chaves de API, senhas, tokens ou credenciais diretamente no código ou em arquivos versionados. Utilize sempre variáveis de ambiente.
- **Validação nas Fronteiras**: Dados vindos de usuários, parâmetros de URL, requisições HTTP ou fontes externas devem ser sempre tratados como não confiáveis e validados/sanitizados.
- **Tratamento de Erros**: Erros devem ser tratados de forma explícita e previsível, sem expor detalhes internos sensíveis (como stack traces ou estruturas de banco de dados) ao cliente final.

### Padrão de Código e Comunicação

- **Idioma**: Responda ao usuário e redija documentações em **ingles (ENG-US)**, salvo instrução em contrário. No código (nomes de variáveis, funções, arquivos), siga de forma consistente o padrão já estabelecido nos arquivos adjacentes do projeto.
- **Legibilidade**: Código é lido muito mais vezes do que é escrito. Prefira nomes descritivos e funções coesas a comentários explicando código confuso. Comente o _porquê_ de decisões não óbvias, nunca o _quê_ o código já expressa claramente.

---

## 5. Como Manter Este Arquivo (`AGENTS.md`)

Ao atualizar este documento no futuro:

- **Adicione** apenas decisões arquiteturais estruturais, convenções permanentes de código e regras de negócio fundamentais que valham para todo o projeto.
- **Nunca adicione** versões específicas de bibliotecas, listas de arquivos/rotas existentes, changelogs ou tarefas pendentes (TODOs).
