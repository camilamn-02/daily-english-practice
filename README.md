# 🎵 Daily English Practice

App de prática de inglês com músicas — 3 exercícios diários para nível iniciante/básico.

## Como subir no Lovable

### Opção 1 — Colar o código diretamente (mais rápido)
1. Acesse [lovable.dev](https://lovable.dev) e crie um novo projeto React
2. No chat do Lovable, cole esta mensagem:

```
Crie um app React com Tailwind CSS com os seguintes arquivos:
[cole o conteúdo de cada arquivo abaixo]
```

### Opção 2 — GitHub (recomendado)
1. Crie um repositório no GitHub e faça upload desta pasta
2. No Lovable, conecte o repositório GitHub
3. O Lovable detecta automaticamente e faz o deploy

---

## Estrutura dos arquivos

```
src/
  App.tsx                        ← componente principal
  data/
    types.ts                     ← tipos TypeScript
    songs.ts                     ← dados das músicas
  components/
    SongSelector.tsx             ← tela inicial / escolha de música
    Exercise1.tsx                ← exercício 1: lacunas na letra completa
    Exercise2.tsx                ← exercício 2: tradução de palavras + letra completa
    Exercise3.tsx                ← exercício 3: discussão com correção da IA
    DoneScreen.tsx               ← tela final com resumo
```

---

## Funcionalidades

### Exercício 1 — Lacunas
- Letra completa da música exibida
- Lacunas espalhadas com 4 opções de resposta inline
- Feedback imediato (verde/vermelho)
- Contador de acertos e erros
- Botão "revelar tudo"

### Exercício 2 — Tradução
- Grid de palavras para traduzir individualmente
- Verificação inteligente (aceita variações próximas)
- Após verificar: letra completa com inglês + tradução linha por linha

### Exercício 3 — Discussão
- Tema aleatório inspirado na música
- 4 perguntas simples em inglês
- Campo para escrever respostas
- Correção com IA (Claude API) em português
- Vocabulário útil com tradução
- Botão para trocar de tema

---

## Adicionar novas músicas

Para adicionar uma música nova, edite o arquivo `src/data/songs.ts` e adicione um novo objeto seguindo a estrutura existente:

```typescript
{
  song: "Nome da Música – Artista",
  stanzas: [
    ["linha 1", "linha 2 com {palavra} para lacuna"],
    // ...
  ],
  fullLyrics: [
    { en: "linha em inglês", pt: "tradução em português" },
    // ...
  ],
  blanks: {
    palavra: { options: ["palavra", "opção2", "opção3", "opção4"] },
    // ...
  },
  words: [
    { en: "word", pt: "tradução" },
    // ...
  ],
  topics: [
    {
      en: "Topic name",
      pt: "Nome do tema",
      questions: ["Q1?", "Q2?", "Q3?", "Q4?"],
      vocab: [{ en: "word", pt: "tradução" }],
    },
  ],
}
```

---

## Nota sobre a correção com IA (Exercício 3)

A correção das respostas usa a API do Claude diretamente do browser.
No Lovable, você precisará configurar um proxy ou backend simples para evitar
expor a chave da API. Alternativa: desabilitar a correção automática e usar
apenas as dicas manuais do vocabulário.
