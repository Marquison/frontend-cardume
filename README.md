# Cardume Events Hub — Protótipo de interface

Protótipo de interface final (item **g** da Especificação de Requisitos) do **Cardume**, módulo de eventos do Centro de Informática dentro do [Aquário UFPB](https://www.aquarioufpb.com/).

É só front-end: não há backend. Os dados ficam fixos em `src/data.ts` e as ações (aprovar, rejeitar, marcar interesse, cadastrar evento etc.) alteram apenas o estado em memória. Recarregar a página volta ao estado inicial.

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (normalmente `http://localhost:5173`). Para gerar a versão de produção: `npm run build`.

## Perfis de demonstração

No sistema real o Cardume é uma aba do Aquário e o usuário já chega autenticado pelo login do Aquário (RNF01). Por isso o protótipo não tem formulário de login: a primeira tela só serve para escolher o perfil da apresentação.

| Perfil                   | O que pode fazer                                                                                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Visitante (sem login)    | consultar vitrine, calendário, detalhes, encerrados e link de inscrição (DEC-001); não marca interesse nem propõe eventos |
| Aluno (Raimundo)         | ver eventos, marcar interesse, enviar propostas, acompanhar o status                                                      |
| Gestor do grupo (Wesley) | tudo do aluno + moderar propostas da CortechX e da TAIL                                                                   |
| Admin do Aquário         | tudo + cadastrar grupos e vincular gestores                                                                               |

Fluxo sugerido para apresentar: entre como Aluno, envie uma proposta, clique em **Trocar perfil** e entre como Gestor para aprová-la ou rejeitá-la em **Moderação**.

## Telas e requisitos

| Tela                                                                                 | Requisitos                                      |
| ------------------------------------------------------------------------------------ | ----------------------------------------------- |
| Escolha de perfil (só para a demonstração; o login é o do Aquário)                   | RNF01                                           |
| Eventos: busca, filtros (a partir de uma data, tipo, grupo), Próximos / Encerrados   | RF01, RF02, RF13, RN01, RN07                    |
| Calendário: mês inteiro, adesivo nos dias com eventos, modal com os eventos do dia   | RF01, RN01                                      |
| Detalhe do evento (modal): interesse, inscrição externa com aviso, editar / cancelar | RF03, RF06, RF07, RF11, RF12, RNF07, RN03, RN04 |
| Nova proposta / editar evento                                                        | RF04, RF11, RN02, RN06                          |
| Moderação: pendentes / histórico, aprovar, rejeitar com motivo                       | RF05, RNF02                                     |
| Meus eventos                                                                         | propostas enviadas e eventos com interesse      |
| Notificações (sino)                                                                  | RF08, RN05                                      |
| Grupos e gestores (admin)                                                            | RF14                                            |

## Stack

React 19 + TypeScript + Vite + Tailwind CSS v4. Identidade visual do [Aquário UFPB](https://www.aquarioufpb.com/): fonte Outfit (via `@fontsource`), azul-marinho `#0e3a6c` e tons de azul-céu, definidos em `src/index.css`.

Os personagens em `src/assets/mascots/` foram extraídos do desenho de stakeholders feito pela equipe no Marco II.

