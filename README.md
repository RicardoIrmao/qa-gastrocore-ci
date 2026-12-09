# GastroCore - Testes E2E com Playwright

![GitHub Actions](https://github.com/RicardoIrmao/qa-gastrocore-ci/actions/workflows/qa-e2e.yml/badge.svg)

Projeto de automação de testes End-to-End (E2E) desenvolvido com **Playwright** e **TypeScript**, utilizando GitHub Actions para integração contínua (CI).

## Objetivo

Validar funcionalidades da interface pública do GastroCore Lab, garantindo que os principais elementos da tela inicial estejam disponíveis e funcionando corretamente.

## Tecnologias utilizadas

- Node.js 24
- TypeScript
- Playwright
- GitHub Actions
- Git e GitHub

## Cenários automatizados

Os testes estão localizados em `tests/gastrocore.spec.ts`.

1. Verificar o carregamento da tela inicial e a apresentação das opções de acesso.
2. Verificar a alternância entre Escritório e Cozinha PIN.
3. Verificar a seleção da opção Novo Acesso.

## Navegadores

A configuração local contempla três navegadores:

- Chromium
- Firefox
- WebKit

No GitHub Actions, a execução automática utiliza Chromium. A execução manual permite escolher o navegador.

## Como executar o projeto

Instalar as dependências:

```bash
npm install
```

Executar os testes:

```bash
npm test
```

Abrir a interface do Playwright:

```bash
npm run test:ui
```

Visualizar o relatório HTML:

```bash
npm run test:report
```

## Integração contínua (CI)

O pipeline está configurado em `.github/workflows/qa-e2e.yml`.

A automação é executada nos seguintes eventos:

- Push na branch main.
- Pull Request direcionado à branch main.
- Execução manual pelo GitHub Actions, com escolha do navegador.

A estratégia de CI inclui:

- Instalação automática das dependências.
- Instalação dos navegadores.
- Execução automatizada dos testes.
- Duas novas tentativas em caso de falha no ambiente CI.
- Captura de screenshots em caso de falha.
- Rastreamento de execução na primeira nova tentativa.
- Geração e publicação do relatório HTML como artefato, com retenção de 7 dias.

## Relatórios

Após cada execução do workflow, o relatório `playwright-report` fica disponível para download na seção **Artifacts** do GitHub Actions.

## Repositório

[GitHub - qa-gastrocore-ci](https://github.com/RicardoIrmao/qa-gastrocore-ci)