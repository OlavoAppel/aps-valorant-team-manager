# Protótipo — Valorant Team Manager (VTM)
> **Versão funcional:** o protótipo navegável (HTML, CSS e JavaScript puro, com dados no LocalStorage) está disponível em [olavoappel.github.io/aps-valorant-team-manager/prototipo](https://olavoappel.github.io/aps-valorant-team-manager/prototipo/). Alguns recursos são simulados por limitação de tempo.

Voltar para a [Documentação do Projeto](Documenta%C3%A7%C3%A3o%20do%20Projeto.md).

## Sumário

1. [Mapa do site](#1-mapa-do-site)
2. [Rastreabilidade: casos de uso e telas](#2-rastreabilidade-casos-de-uso-e-telas)
3. [Telas](#3-telas)

---

## 1. Mapa do site

![Mapa do site do VTM](imagens/mapa-do-site.png)

*Figura 1 – Estrutura de navegação. Cores: manager (rosa), treinador (azul), jogador (verde) e telas compartilhadas (amarelo).*

Depois de entrar (T01), cada perfil vê um menu próprio. O histórico (T14) é compartilhado pelo manager e pelo treinador. O editor de composição, o agendamento e o resultado do treino são abertos a partir das listas.

---

## 2. Rastreabilidade: casos de uso e telas

| Caso de uso | Tela(s) |
|-------------|---------|
| UC01 – Autenticar-se | T01 |
| UC02 – Gerenciar time | T02 |
| UC03 – Gerenciar elenco | T03 |
| UC04 – Registrar agentes dominados | T04 |
| UC05 – Gerenciar composições | T05, T06 |
| UC06 – Agendar treino | T08 (acesso pela T07) |
| UC07 – Responder convite de treino | T09 |
| UC08 – Confirmar presença | T10 |
| UC09 – Registrar resultado de treino | T11 (acesso pela T07) |
| UC10 – Inscrever time em campeonato | T12 |
| UC11 – Registrar partida de campeonato | T13 |
| UC12 – Consultar agenda | T10 |
| UC13 – Consultar histórico | T14 |
| UC14 – Cancelar treino | T07 (botão "Cancelar") |
| UC15 – Verificar conflito de horários | T08 e T10 (alerta de conflito; é um caso de uso interno, sem tela própria) |

---

## 3. Telas

Os protótipos usam dados fictícios (time "Pampa Esports" e adversários inventados).

### T01 – Login e criação de conta

![Login e criação de conta](imagens/T01-login.png)

*Figura 2 – Login e criação de conta.*

Duas áreas na mesma tela: entrar com e-mail e senha (com a mensagem de erro para credenciais inválidas) e criar conta de manager. Lembra que jogadores e treinador definem a senha pelo link recebido por e-mail.

**Casos de uso:** UC01 · **Requisitos e regras:** RF01

### T02 – Meu time

![Meu time](imagens/T02-meu-time.png)

*Figura 3 – Meu time.*

Formulário para cadastrar ou editar nome, tag e logo do time, com um resumo do elenco e aviso de que o time está apto a se inscrever em campeonatos.

**Casos de uso:** UC02 · **Requisitos e regras:** RF02, RN06

### T03 – Elenco

![Elenco](imagens/T03-elenco.png)

*Figura 4 – Elenco.*

Lista de membros com papel e função, contadores de vagas (5 titulares, 2 reservas e 1 treinador) e botão para remover. O modal "Adicionar membro" mostra o aviso de limite do elenco.

**Casos de uso:** UC03 · **Requisitos e regras:** RF03, RN03

### T04 – Meus agentes

![Meus agentes](imagens/T04-meus-agentes.png)

*Figura 5 – Meus agentes.*

O jogador vê os agentes que domina, altera a proficiência, remove ou adiciona novos. Um aviso mostra que um agente escalado em uma composição não pode ser removido.

**Casos de uso:** UC04 · **Requisitos e regras:** RF04, RN02

### T05 – Composições

![Composições](imagens/T05-composicoes.png)

*Figura 6 – Composições.*

Lista das composições do time, com filtro por mapa e ações de editar e excluir. O botão "Nova composição" leva ao editor.

**Casos de uso:** UC05 · **Requisitos e regras:** RF05

### T06 – Editor de composição

![Editor de composição](imagens/T06-composicao-editor.png)

*Figura 7 – Editor de composição.*

Nome, mapa e a escalação dos 5 titulares, cada um com um agente que domina. A tela exibe o erro de agente repetido.

**Casos de uso:** UC05 · **Requisitos e regras:** RF05, RN01, RN02

### T07 – Treinos

![Treinos](imagens/T07-treinos.png)

*Figura 8 – Treinos.*

Lista de treinos com filtro por status. Mostra o estado de cada treino e oferece as ações "Cancelar" (treinos futuros) e "Resultado" (treinos realizados), além de "Agendar treino".

**Casos de uso:** UC14, UC06, UC09 · **Requisitos e regras:** RF06, RF09

### T08 – Agendar treino

![Agendar treino](imagens/T08-agendar-treino.png)

*Figura 9 – Agendar treino.*

Formulário com time adversário, data, horário, formato e mapas, e a duração estimada. A tela exibe o alerta de conflito de horário dos jogadores, resultado do UC15.

**Casos de uso:** UC06, UC15 · **Requisitos e regras:** RF06, RN04, RN05

### T09 – Convites de treino

![Convites de treino](imagens/T09-convites.png)

*Figura 10 – Convites de treino.*

Convites recebidos pelo time, com detalhes do treino e os botões "Aceitar" e "Recusar" (com motivo opcional). Avisa quando um convite expirou.

**Casos de uso:** UC07 · **Requisitos e regras:** RF07, RN05

### T10 – Agenda e presença

![Agenda e presença](imagens/T10-agenda.png)

*Figura 11 – Agenda e presença.*

Agenda do time com treinos e partidas, a presença do jogador em cada um e os botões para confirmar, recusar ou alterar a resposta. Mostra o alerta de conflito de horário.

**Casos de uso:** UC12, UC08, UC15 · **Requisitos e regras:** RF08, RN04

### T11 – Resultado do treino

![Resultado do treino](imagens/T11-resultado-treino.png)

*Figura 12 – Resultado do treino.*

Placar de cada mapa e observações. A tela valida que a soma dos pontos do mapa seja 24 e mostra o erro quando não é.

**Casos de uso:** UC09 · **Requisitos e regras:** RF09, RN07

### T12 – Campeonatos (manager)

![Campeonatos (manager)](imagens/T12-campeonatos-manager.png)

*Figura 13 – Campeonatos (manager).*

Lista de campeonatos com a situação da inscrição do time, e formulário para cadastrar um campeonato com seus mapas e inscrever o time.

**Casos de uso:** UC10 · **Requisitos e regras:** RF10, RN06

### T13 – Partidas do campeonato

![Partidas do campeonato](imagens/T13-partidas-campeonato.png)

*Figura 14 – Partidas do campeonato.*

Partidas do time no campeonato, com formulário para registrar nova partida e registrar o resultado. A tela valida a regra de 13 rounds com 2 de diferença.

**Casos de uso:** UC11 · **Requisitos e regras:** RF11, RN08

### T14 – Histórico

![Histórico](imagens/T14-historico.png)

*Figura 15 – Histórico.*

Filtros por período, adversário e mapa, e tabela com os treinos e partidas realizados, com o placar.

**Casos de uso:** UC13 · **Requisitos e regras:** RF12
