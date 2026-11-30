---
title: "Chimera Audio"
date: 2026-11-29 11:32:26 +01:00
categories: [abas-abertas]
tags: [ia, audio, simuladores, projetos]
description: "Um sintetizador de voz que não usa amostras: pulmões, pregas vocais e via aérea simulados no navegador."
image: /assets/img/posts/chimera-audio/capa.jpg
image_alt: "Cabeça em corte animada do Chimera, mostrando a via aérea simulada enquanto a voz sai."
image_caption: "Quadro do cover de Beat It feito no Chimera (vídeo do Jonny Crash)."
---

Esses dias, estava na web e, rolando pelos scrolls infinitos, me deparei com o vídeo de uma música cantada por uma voz um tanto inusitada: não era robótica, não era metalizada, mas de certa forma estranha. Junto com o áudio, estranho, mostrava uma cabeça "wireframe", com movimentos da boca. A cabeça estava em perfil, como se fosse uma visão de raio-X/ressonância, e mostrava meio que movimentos dos lábios, o que parece ser cordas vocais e toda a movimentação da língua, tudo sincronizado com a música cantada.

Fui descobrir que o projeto vai muito mais além do que simplesmente uma mímica: na verdade, simula toda a física envolvida no processo da fala humana. Existem simulações de garganta, cordas vocais, músculos, língua e corrente de ar, e quando descobri isso achei ainda mais fantástico. Jameson Hodge teve a brilhante ideia de fazer isso, já que todos os outros sintetizadores de voz são baseados em sampling e outras ferramentas de sintetização. Mas esse foi além, e fez todos os cálculos de Fourier e tudo mais, o que torna o projeto ainda mais interessante. Eu vejo que esse projeto na verdade é só a ponta do iceberg pra futuras ferramentas de voz, já que, além de sampling, existe a mecânica real simulando correntes de ar, fluxo de ruído, atenuação e outras coisas que acontecem quando falamos. Achei simplesmente incrível e resolvi fazer um post aqui.

{% include link.html url="https://www.chimera.audio/" title="CHIMERA" desc="Sintetizador de voz com modelagem física: cada som vem de uma via aérea simulada, não de amostras." %}

Em vez de um banco de vozes, o programa simula pulmões, pregas vocais, língua, lábios e nariz.
Esse engine foi feito em Rust e roda em WebAssembly no navegador. Dá para falar, cantar e beatboxar, com a cabeça em corte animada enquanto o som sai.

Dá uma olhada que incrível:

<figure class="media">
<div class="player"><div class="player-title"><img src="{{ '/assets/icons/media_player-0.png' | relative_url }}" alt="" width="16" height="16"><span>CHIMERA - Navegador</span></div><button class="player-screen" type="button" data-embed="https://www.chimera.audio/" data-title="CHIMERA" data-player-class="web-embed" aria-label="Carregar o Chimera"><span class="player-play" aria-hidden="true">&#9658;</span><span class="player-hint">Clique para carregar &middot; carrega de chimera.audio</span></button></div>
<figcaption><a class="btn" href="https://www.chimera.audio/" target="_blank" rel="noopener">Abrir em outra aba</a></figcaption>
</figure>

E pra ter uma ideia do que o pessoal tá fazendo por aí, dá uma olhada nos vídeos abaixo:

{% include video.html src="/assets/media/chimera-bradmillscan.mp4" title="Chimera" portrait=true caption="Demo do Chimera pelo bradmillscan, salva localmente." %}

E no YouTube a galera tá mais criativa ainda:

{% include video.html src="/assets/media/chimera-beat-it.mp4" title="Beat It (CHIMERA cover)" caption="Michael Jackson cantado pelo Chimera; vídeo do Jonny Crash, salvo localmente." %}

{% include video.html src="/assets/media/chimera-harder-better-faster-stronger.mp4" title="Harder Better Faster Stronger (CHIMERA)" caption="Daft Punk cantado pelo Chimera, no sintetizador de Jameson Hodge; vídeo do Haji84, salvo localmente." %}

Muito bom, vira e mexe tô abrindo e brincando com isso. Eu vejo um potencial enorme e vou com certeza acompanhar o projeto.
