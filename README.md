# PetSaúde 🐾

App mobile para controle da saúde dos pets: cadastro, vacinas, medicamentos e
carteira de vacinação, tudo guardado no próprio aparelho.

> Vacinas, medicamentos e carteira de vacinação estão no [roadmap](#roadmap).

![status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![license](https://img.shields.io/badge/license-MIT-blue)

## Telas

<p>
  <img src="docs/screenshots/home.png" alt="Tela inicial com carrossel de pets" width="220">
  <img src="docs/screenshots/home_02.png" alt="Carrossel com card de novo pet" width="220">
  <img src="docs/screenshots/Cadastro.png" alt="Formulário de cadastro de pet" width="220">
  <img src="docs/screenshots/Cadastro_02.png" alt="Confirmação de cadastro realizado" width="220">
</p>

## O que já funciona

- **Cadastro de pet** com nome, espécie, sexo, nascimento, raça (lista filtrada
  pela espécie), peso, microchip, castração e cor do pelo.
- **Validações** de campos obrigatórios, de data de nascimento futura e de peso.
- **Foto do pet** pela câmera ou pela galeria, com inicial do nome como
  alternativa quando não há foto.
- **Tela inicial** com carrossel horizontal dos pets cadastrados, mostrando
  foto, nome, raça e idade calculada a partir da data de nascimento.
- **Card "Adicionar Novo Pet"** no fim do carrossel, e lista atualizada
  automaticamente ao voltar do cadastro.
- **Armazenamento local** em SQLite: os dados e as fotos ficam no aparelho, sem
  servidor.

## Roadmap

- [x] Banco de dados local e modelagem
- [x] Cadastro de pet com foto
- [x] Tela inicial com carrossel de pets
- [x] Navegação inferior (Início, Pets, Carteira e Ajustes)
- [ ] Perfil do pet
- [ ] Registro de vacinas
- [ ] Registro de medicamentos
- [ ] Status de saúde por pet ("em dia", "reforço próximo", "atrasada")
- [ ] Próximos compromissos na tela inicial
- [ ] Carteira de vacinação em PDF
- [ ] Ajustes, perfil do tutor e notificações

## Tecnologias

- [Expo](https://expo.dev) SDK 57 e React Native 0.86, com TypeScript
- [Expo Router](https://docs.expo.dev/router/introduction/) para navegação
  baseada em arquivos
- [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/) para o banco
  de dados local
- expo-image-picker e expo-file-system para foto e armazenamento de arquivos
- Jest com jest-expo para testes (os testes do repositório rodam em SQLite em
  memória)
- ESLint e GitHub Actions (lint e testes a cada pull request)

## Arquitetura

O código é dividido em quatro camadas, cada uma com uma única responsabilidade:

| Camada         | Responsabilidade                                                           |
| -------------- | -------------------------------------------------------------------------- |
| `components`   | Renderizar a interface e os estados recebidos                              |
| `hooks`        | Gerenciar estado e ciclo de vida, coordenando domínio e dados              |
| `domain`       | Regras de negócio puras (validação, cálculo de idade, formatação de datas) |
| `repositories` | Acesso aos dados (banco SQLite e arquivos de foto)                         |

A regra de negócio fica isolada do React, então a camada `domain` é testada com
testes unitários rápidos. A decisão e as alternativas consideradas estão
registradas em [ADR 0001](docs/adr/0001-arquitetura-quatro-camadas.md).

```text
src/
├── app/            # Rotas (Expo Router)
├── components/     # Componentes visuais
├── hooks/          # Estado e orquestração
├── domain/         # Regras de negócio
├── repositories/   # Banco de dados e arquivos
├── theme/          # Design tokens
└── data/           # Dados estáticos (lista de raças)
```

## Como rodar

Pré-requisitos: Node 20 e um emulador Android ou o app
[Expo Go](https://expo.dev/go) em um celular.

```bash
npm install
npx expo start
```

No terminal do Expo, pressione `a` para abrir no emulador Android, ou leia o QR
code com o Expo Go.

## Testes e qualidade

```bash
npx jest              # testes
npm run lint          # lint
npx tsc --noEmit      # verificação de tipos
```
