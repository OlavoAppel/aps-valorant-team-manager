# Valorant Team Manager (VTM)

**Disciplina:** Análise e Projeto de Sistemas (APS) — Bacharelado em Ciência da Computação, 2026/2
**Aluno:** Olavo Appel Neto
**Professor:** Mateus de Freitas Invernisi

## Descrição do sistema

O **Valorant Team Manager (VTM)** é um sistema web para a gestão de equipes de Valorant que disputam campeonatos. Ele centraliza o elenco, os agentes que cada jogador domina, as composições (comps) de agentes por mapa, a agenda de treinos (scrims) com outros times e a participação do time em campeonatos.

O sistema atende managers, treinadores e jogadores de times amadores e semiprofissionais, que hoje organizam essas informações em planilhas e conversas de Discord.

## Diagrama de classes

![Diagrama de classes do VTM](imagens/diagrama-classes-dominio.png)

## Documentação

- [Documentação do Projeto](Documenta%C3%A7%C3%A3o%20do%20Projeto.md): escopo, requisitos, casos de uso, considerações finais e referências
- [Diagramas](Diagramas.md): casos de uso, diagramas de classes (conceitual e de domínio) e segundo diagrama UML
- [Protótipo](Prot%C3%B3tipo.md): mapa do site e telas

## Conclusão / Aprendizado

**Dificuldades:** delimitar o escopo de um tema muito amplo, modelar regras de pontuação diferentes para treino e partida oficial, e manter os documentos coerentes entre si depois de enxugar os requisitos.

**Como foram resolvidas:** defini o que ficava fora do escopo, transformei as regras do jogo em regras de negócio (RN07 e RN08) e revisei a rastreabilidade entre requisitos, casos de uso, classes e telas.

**Principais aprendizados:** a análise bem feita torna o projeto bem mais direto, e cada artefato ajuda a encontrar falhas nos outros.

## Declaração de uso de IA

Durante o desenvolvimento do projeto, utilizei o Claude (Anthropic) como ferramenta de apoio para organizar e formatar textos e requisitos que foram elaborados por mim.

A ferramenta também auxiliou na revisão do conteúdo. As sugestões foram analisadas e, quando necessário, corrigidas ou adaptadas para corresponder às ideias e aos objetivos do projeto.

**Aprendizado com o uso:** A IA contribuiu para melhorar a clareza e a organização do trabalho, sem substituir minha participação na criação e nas decisões sobre o conteúdo.
