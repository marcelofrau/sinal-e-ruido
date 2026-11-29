# Mixtape

**O que entra:** faixas, álbuns, artistas e achados sonoros que me marcaram. O post responde a três coisas: o que é, onde achar e por que entrou na fita.

**Tom:** pessoal, curioso, entusiasmado sem superlativo vazio. Primeira pessoa. Pode registrar o dia, o humor ou a cena em que a música apareceu.

**Tamanho e estrutura:** 100 a 200 palavras. Uma faixa por post; coletânea só se as faixas conversam entre si. Intro de uma ou duas linhas, música em destaque, fecho curto.

**Elementos ricos:** `{% include video.html youtube="ID" title="..." %}` para vídeo oficial; `{% include link.html url="..." title="..." desc="..." %}` para música sem vídeo. Na página `/mixtape/`, o corpo aparece só como player inline (`mixtape-card.html`), sem título, meta ou `Continuar lendo`. Capa local vai em `image:` no front matter. Embed do Spotify mostra só um trecho: use o link para ouvir a faixa completa no serviço.

**Front matter:** `title`, `description` e `tags` obrigatórios. Tags típicas: `musica`, `achado`, `ambiente`, `ao-vivo`. A `description` diz o que a faixa tem, em uma frase.

**Não confundir:** ferramenta ou site curioso vai para `abas-abertas`; pensamento solto vai para `ruido-branco`; memória longa vai para `o-que-fica`.

**Esqueleto:**

```
node scripts/new-post.mjs mixtape "Satisfied (Ambient Reprise)"
```

```markdown
Encontrei essa faixa quando ...

{% include video.html youtube="ID" title="Artista - Faixa" caption="Vídeo oficial." %}

O que me pegou foi ...
```
