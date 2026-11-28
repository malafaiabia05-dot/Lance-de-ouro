const BANCO_BIOGRAFIAS = {
    "Lev Yashin": "Lev Ivanovitch Yashin, conhecido mundialmente como o 'Aranha Negra', é amplamente considerado o maior goleiro de toda a história do futebol. Atuando com sua icônica vestimenta totalmente preta, revolucionou completamente a posição ao comandar a organização defensiva, sair da área para interceptar cruzamentos e antecipar jogadas de ataque. Ao longo de sua carreira lendária, defendeu mais de 150 pênaltis e permaneceu mais de 270 jogos sem sofrer gols. Foi o único goleiro na história a conquistar a prestigiada Bola de Ouro da France Football (1963) e recebeu a Ordem de Mérito da FIFA.",
    "Gianluigi Buffon": "Gianluigi Buffon é um dos goleiros mais emblemáticos, consistentes e laureados do futebol moderno contemporâneo. Eternizado como ídolo máximo da Juventus de Turim e da Seleção Italiana de Futebol, conquistou a Copa do Mundo da FIFA em 2006 sofrendo apenas dois gols durante todo o torneio. Buffon é reverenciado internacionalmente por sua longevidade absurda no esporte de alto nível, mantendo reflexos felinos, posicionamento impecável e liderança de vestiário por mais de duas décadas consecutivas no topo do futebol mundial.",
    "Vozinha": "Josimar Dias, popularmente conhecido no cenário esportivo como 'Vozinha', é o goleiro titular absoluto e uma das maiores referências históricas da Seleção de Cabo Verde de Futebol. Com vasta experiência internacional no futebol europeu e africano, Vozinha liderou a sua nação em campanhas históricas e surpreendentes durante as edições da Copa Africana de Nações (CAN), consolidando-se como o atleta com maior número de internacionalizações oficiais por seu país.",
    "Guillermo Ochoa": "Francisco Guillermo Ochoa Magaña, o 'Memo Ochoa', é um goleiro lendário da Seleção Mexicana de Futebol. Tornou-se um fenômeno cultural global devido às suas atuações inacreditáveis e defesas historicamente impossíveis realizadas especificamente durante as Copas do Mundo da FIFA. Ochoa ostenta a marca impressionante de ter sido convocado para cinco edições consecutivas do torneio mundial, transformando-se em uma verdadeira parede intransponível contra as maiores potências do planeta.",
    "René Higuita": "René Higuita, apelidado carinhosamente de 'El Loco', é uma das figuras mais revolucionárias, irreverentes e folclóricas da história do futebol colombiano e mundial. Higuita quebrou todos os paradigmas tradicionais da posição de goleiro ao jogar adiantado como um goleiro-linha, saindo da área para driblar atacantes adversários, cobrar faltas e marcar gols oficiais. Ficou eternizado na história do esporte ao realizar a lendária 'defesa do escorpião' durante um amistoso oficial contra a Inglaterra no antigo estádio de Wembley.",

    "Franz Beckenbauer": "Franz Beckenbauer, o 'Kaiser', redefiniu a posição de zagueiro ao popularizar o líbero moderno: um defensor elegante que saía jogando e avançava ao ataque com a bola dominada. Capitaneou a Alemanha Ocidental na conquista da Copa do Mundo de 1974 e, como treinador, levou a seleção ao título de 1990, tornando-se um dos poucos a vencer o torneio nas duas funções. Foi duas vezes vencedor da Bola de Ouro (1972 e 1976) e ídolo máximo do Bayern de Munique.",
    "Paolo Maldini": "Paolo Maldini é símbolo de lealdade e excelência defensiva: passou toda a carreira profissional no Milan, ao longo de mais de duas décadas e meia. Atuando como lateral-esquerdo e depois como zagueiro, foi referência em posicionamento, inteligência tática e regularidade. Conquistou cinco títulos da Liga dos Campeões e vários campeonatos italianos, além de ter sido capitão do clube e da seleção da Itália.",
    "Fabio Cannavaro": "Fabio Cannavaro foi o capitão e o grande pilar defensivo da Itália campeã da Copa do Mundo de 2006. Mesmo sem ser alto para um zagueiro, compensava com antecipação, tempo de bola e liderança. Pelo desempenho naquele ano, recebeu a Bola de Ouro de 2006, um feito raríssimo para um defensor, e também foi eleito Melhor Jogador do Mundo pela FIFA.",
    "Virgil van Dijk": "Virgil van Dijk é um zagueiro completo, que une força física, velocidade de recuperação, jogo aéreo e qualidade na saída de bola. Tornou-se referência mundial na posição ao defender o Liverpool, onde foi peça central em conquistas como a Liga dos Campeões de 2019 e o Campeonato Inglês. É também o capitão da seleção da Holanda.",
    "Sergio Ramos": "Sergio Ramos construiu uma carreira marcada por títulos, liderança e gols decisivos para um defensor. Pelo Real Madrid, foi protagonista de várias conquistas da Liga dos Campeões e é lembrado por gols nos minutos finais. Pela Espanha, venceu a Eurocopa de 2008, a Copa do Mundo de 2010 e a Eurocopa de 2012, e está entre os jogadores com mais partidas pela seleção espanhola.",

    "Cafu": "Marcos Evangelista de Morais, o Cafu, é considerado um dos maiores laterais-direitos de todos os tempos, famoso pelo fôlego incansável e pelo apoio constante ao ataque. Disputou três finais consecutivas de Copa do Mundo (1994, 1998 e 2002), feito único, e levantou a taça de 2002 como capitão da Seleção Brasileira. Brilhou também no São Paulo, na Roma e no Milan.",
    "Roberto Carlos": "Roberto Carlos da Silva Rocha revolucionou a lateral-esquerda com velocidade, força e um chute potentíssimo. Ficou eternizado pelo lendário gol de falta contra a França em 1997, em que a bola fez uma curva improvável. Pelo Real Madrid, viveu seu auge e conquistou diversos títulos, entre eles a Liga dos Campeões. Pela Seleção Brasileira, foi campeão do mundo em 2002.",
    "Marcelo Vieira": "Marcelo Vieira da Silva Júnior é um dos laterais-esquerdos mais técnicos e ofensivos da história, conhecido pelos dribles curtos, pela criatividade e pelo apoio constante ao ataque. Revelado pelo Fluminense, tornou-se ídolo do Real Madrid, onde conquistou várias edições da Liga dos Campeões e do Campeonato Espanhol, e foi capitão do clube. Pela Seleção Brasileira, foi campeão da Copa das Confederações de 2013.",
    "Philipp Lahm": "Philipp Lahm é lembrado pela inteligência tática, pela regularidade e pela capacidade de jogar com excelência tanto na lateral quanto no meio-campo. Capitão do Bayern de Munique e da Alemanha, ergueu a taça da Copa do Mundo de 2014 no Brasil. Conquistou inúmeros títulos pelo Bayern, incluindo a Liga dos Campeões de 2013.",


    "Zinedine Zidane": "Zinedine Zidane é um dos meio-campistas mais elegantes da história, conhecido pelo domínio de bola, pela visão de jogo e pela calma sob pressão. Foi decisivo na conquista da Copa do Mundo de 1998 pela França, marcando dois gols na final, e na Eurocopa de 2000. Venceu a Bola de Ouro de 1998 e brilhou na Juventus e no Real Madrid, onde marcou o célebre gol de voleio na final da Liga dos Campeões de 2002.",
    "Ronaldinho": "Ronaldo de Assis Moreira, o Ronaldinho Gaúcho, encantou o mundo com dribles, toques de calcanhar e um sorriso constante em campo. Foi campeão do mundo com o Brasil em 2002 e, pelo Barcelona, viveu seu auge, conquistando a Liga dos Campeões de 2006. Venceu a Bola de Ouro de 2005 e foi eleito duas vezes Melhor Jogador do Mundo pela FIFA.",
    "Ronaldinho Gaúcho": "Ronaldo de Assis Moreira, o Ronaldinho Gaúcho, encantou o mundo com dribles, toques de calcanhar e um sorriso constante em campo. Foi campeão do mundo com o Brasil em 2002 e, pelo Barcelona, viveu seu auge, conquistando a Liga dos Campeões de 2006. Venceu a Bola de Ouro de 2005 e foi eleito duas vezes Melhor Jogador do Mundo pela FIFA.",
    "Xavi": "Xavi Hernández foi o maestro do meio-campo do Barcelona e da Espanha em uma das maiores eras do futebol. Com passes curtos precisos, controle total do ritmo da partida e inteligência rara, comandou o estilo conhecido como 'tiki-taka'. Venceu a Eurocopa de 2008, a Copa do Mundo de 2010 e a Eurocopa de 2012 pela Espanha, além de várias Ligas dos Campeões pelo Barcelona.",
    "Kevin De Bruyne": "Kevin De Bruyne é um meio-campista de passes e visão de jogo excepcionais, com chute de longa distância muito potente. Foi o grande cérebro criativo do Manchester City durante anos de domínio no futebol inglês, conquistando diversos campeonatos nacionais e a Liga dos Campeões. É um dos principais nomes da história recente da seleção da Bélgica.",
    "Luka Modrić": "Luka Modrić é um meio-campista de técnica refinada, inteligência tática e resistência extraordinárias. Foi peça fundamental no grande ciclo do Real Madrid, com várias conquistas da Liga dos Campeões. Liderou a Croácia ao vice-campeonato da Copa do Mundo de 2018 e foi eleito o melhor jogador do torneio, vencendo a Bola de Ouro daquele ano e quebrando a hegemonia de Messi e Cristiano Ronaldo.",


    "Pelé": "Edson Arantes do Nascimento, o Pelé, é considerado por muitos o maior jogador de todos os tempos. Foi o único atleta a conquistar três Copas do Mundo (1958, 1962 e 1970) e brilhou no Santos, onde conquistou inúmeros títulos. Aos 17 anos, já era campeão mundial, e ficou eternizado pelos dribles, pelos gols e por um talento que transformou o futebol em arte e levou o Brasil ao topo do esporte.",
    "Ronaldo Nazário": "Ronaldo Luís Nazário de Lima, o 'Fenômeno', foi um dos centroavantes mais devastadores da história, combinando velocidade, força e frieza diante do gol. Foi campeão do mundo em 1994 e 2002, sendo artilheiro da Copa de 2002, e venceu a Bola de Ouro em 1997 e 2002. Brilhou em clubes como Barcelona, Inter de Milão e Real Madrid, mesmo superando graves lesões no joelho ao longo da carreira.",
    "Lionel Messi": "Lionel Messi é considerado um dos maiores jogadores de todos os tempos, com dribles curtos, visão de jogo e uma capacidade ímpar de decidir partidas. Construiu uma história lendária no Barcelona, onde venceu inúmeros títulos, e conquistou a Copa América de 2021 e a Copa do Mundo de 2022 com a Argentina. É o recordista de Bolas de Ouro, com oito conquistas.",
    "Cristiano Ronaldo": "Cristiano Ronaldo é um dos maiores artilheiros da história do futebol, reconhecido pela dedicação ao treino, pela potência física e pela capacidade de marcar de qualquer forma. Venceu a Liga dos Campeões por Manchester United e Real Madrid, onde se tornou o maior goleador da história do clube, e conquistou cinco Bolas de Ouro. Pela seleção de Portugal, foi campeão da Eurocopa de 2016 e é o maior artilheiro da história do futebol de seleções.",
    "Kylian Mbappé": "Kylian Mbappé é um atacante de velocidade impressionante e finalização letal, que explodiu ainda adolescente no Monaco. Foi campeão do mundo com a França em 2018, aos 19 anos, e marcou três gols na final da Copa do Mundo de 2022, mesmo com a derrota nos pênaltis. Tornou-se o maior artilheiro da história do Paris Saint-Germain antes de seguir para o Real Madrid."
};

(function () {
    const overlay = document.getElementById('wikiOverlay');
    if (!overlay) return;

    const textoEl = document.getElementById('wikiTexto');
    const paraData = (iso) => new Date(iso + 'T00:00:00');
    const formatarData = (iso) => paraData(iso).toLocaleDateString('pt-BR');

    function calcularIdade(nascIso, fimIso) {
        const nasc = paraData(nascIso);
        const fim = fimIso ? paraData(fimIso) : new Date();
        const idade = fim.getFullYear() - nasc.getFullYear();
        const antes = fim.getMonth() < nasc.getMonth() ||
            (fim.getMonth() === nasc.getMonth() && fim.getDate() < nasc.getDate());
        return antes ? idade - 1 : idade;
    }

    function criarChip(rotulo, ano, detalhe) {
        const div = document.createElement('div');
        div.className = 'wiki-chip';
        const small = document.createElement('small'); small.textContent = rotulo;
        const strong = document.createElement('strong'); strong.textContent = ano;
        const span = document.createElement('span'); span.textContent = detalhe;
        div.append(small, strong, span);
        return div;
    }

    function montarDatas({ nasc, morte }) {
        const box = document.getElementById('wikiDatas');
        if (!box) return;
        box.textContent = '';
        box.appendChild(criarChip('Nascimento', paraData(nasc).getFullYear(), formatarData(nasc)));
        if (morte) box.appendChild(criarChip('Morte', paraData(morte).getFullYear(), formatarData(morte)));
        const idade = calcularIdade(nasc, morte);
        box.appendChild(criarChip(morte ? 'Idade ao falecer' : 'Idade atual', idade, 'anos'));
    }

    function abrirCarta(card) {
        const { wiki } = card.dataset;
        const nome = card.querySelector('.fut-name').textContent;

        document.getElementById('wikiTitulo').textContent = nome;
        const foto = document.getElementById('wikiFoto');
        if (foto) {
            foto.src = card.querySelector('.card-fut-foto img').src;
            foto.alt = nome;
        }
        montarDatas(card.dataset);

        const linkEl = document.getElementById('wikiLink');
        if (linkEl) {
            // CORRIGIDO: faltava "pt." e "/wiki/"
            linkEl.href = 'https://pt.wikipedia.org/wiki/' + encodeURIComponent(wiki.replace(/ /g, '_'));
        }

        overlay.hidden = false;
        document.body.style.overflow = 'hidden';

        // Busca instantânea do texto no banco interno estável
        if (BANCO_BIOGRAFIAS[wiki]) {
            textoEl.textContent = BANCO_BIOGRAFIAS[wiki];
        } else {
            textoEl.textContent = 'Informações biográficas deste atleta estão sendo atualizadas pela administração do Futhis.';
        }
    }

    function fecharModal() {
        overlay.hidden = true;
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.card-fut-container').forEach(card => {
        if (!card.dataset.wiki || !card.dataset.nasc) return;
        const { nasc, morte } = card.dataset;

        if (!card.querySelector('.card-anos')) {
            const anos = document.createElement('p');
            anos.className = 'card-anos';
            const anoNasc = paraData(nasc).getFullYear();
            anos.textContent = morte ? `${anoNasc} – ${paraData(morte).getFullYear()}` : `${anoNasc} – presente`;
            card.querySelector('.fut-name').after(anos);
        }

        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.addEventListener('click', () => abrirCarta(card));
        card.addEventListener('keydown', e => { if (e.key === 'Enter') abrirCarta(card); });
    });

    const btnFechar = document.getElementById('wikiFechar');
    if (btnFechar) btnFechar.addEventListener('click', fecharModal);
    overlay.addEventListener('click', e => { if (e.target === overlay) fecharModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharModal(); });
})();
