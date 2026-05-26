/**
 * NINOEDU — Página de Jogos APAE
 * script.js
 *
 * Carrossel vertical infinito com efeito de perspectiva.
 * Painéis laterais com transição suave ao trocar de jogo.
 *
 * Para configurar os jogos, edite o array `gameData` abaixo:
 *  - title: nome do jogo
 *  - url:   link do jogo no GitHub Pages
 *  - color: cor de destaque da capa (hex)
 */

'use strict';

/* ============================================================
   DADOS DOS JOGOS
   Substitua os `url` pelos links reais do GitHub Pages.
   As imagens de painel podem ser individuais por jogo depois.
   ============================================================ */
const gameData = [
    { id: 1, title: 'Corrida das Sílabas', url: 'https://educalza.github.io/Corrida-das-Silabas/', color: '#a855f7', cover: 'assets/covers/corridaDasSilabas.jpg' },
    { id: 2, title: 'Ligue as Sílabas', url: 'https://rafaeltomazgraciano.github.io/ligue-as-silabas/', color: '#ef4444', cover: 'assets/covers/ligue as silabas.png' },
    { id: 3, title: 'O Monstrinho Faminto', url: 'https://gabrielwitor.github.io/Monstrinho-Faminto/', color: '#22c55e', cover: 'assets/covers/O_Monstrinho_Faminto.png' },
    { id: 4, title: 'Caça ao Tesouro', url: 'https://hedropedro.github.io/CacaAoAbacada/', color: '#3b82f6', cover: 'assets/covers/caca_Ao_Tesouro.png' },
    { id: 5, title: 'Salão das Sílabas', url: 'https://juuhgb.github.io/salao-das-silabas/', color: '#ec4899', cover: 'assets/covers/salaoDasSilabas.png' },
    { id: 6, title: 'Trem de Sílabas', url: 'https://giovanariber.github.io/trem-de-silabas-html/', color: '#f97316', cover: 'assets/covers/TremDasSilabas.png' },
    { id: 7, title: 'Robo Montador', url: 'https://pauloluzkk.github.io/Game-ABACADA/', color: '#14b8a6', cover: 'assets/covers/RoboMontador.png' },
    { id: 8, title: 'Bingo de Sílabas', url: 'https://vieiranaju.github.io/bingo-de-silabas-HTML/', color: '#eab308', cover: 'assets/covers/BingoDeSilabas.png' },
    { id: 9, title: 'Piscina Maluca', url: 'https://istefanuto.github.io/jogoAbacada/', color: '#6366f1', cover: 'assets/covers/PiscinaMaluca.png' },
    { id: 10, title: 'Escova Escova', url: 'https://vitorhhiguchi.github.io/escova-escova-uenp/', color: '#10b981', cover: 'assets/covers/escovaEscova.png' },
    { id: 11, title: 'Cobrinha das silabas', url: 'https://dieegovieira.github.io/cobra-das-silabas/', color: '#f43f5e', cover: 'assets/covers/cobrinhaDasSilabas.png' },
    { id: 12, title: 'Pesca Sílabas', url: 'https://m-valentim.github.io/pesca-silabas/', color: '#8b5cf6', cover: 'assets/covers/PescaSílabas.png' },
    { id: 13, title: 'Enigma da Esfinge', url: 'https://ilhayoshida.github.io/Enigma_da_Esfinge/', color: '#06b6d4', cover: 'assets/covers/EnigmaDaEsfinge.png' },
    { id: 14, title: 'Indicabla', url: 'https://gustavkeller-23.github.io/DiscoGame/', color: '#84cc16', cover: 'assets/covers/Indicabla.png' },
    { id: 15, title: 'Penalti Educativo', url: 'https://ozeiasmoreira.github.io/Penalti_educativo/', color: '#000000', cover: 'assets/covers/PenaltiEducativo.png' },
];

/* Imagens placeholder — troque pelos caminhos específicos de cada jogo depois */
const COVER_SRC = 'assets/covers/cover.png';
const PANEL_LEFT_SRC = 'assets/panels/panel-left.png';
const PANEL_RIGHT_SRC = 'assets/panels/panel-right.png';

/* ============================================================
   CONFIGURAÇÃO DO CARROSSEL
   (scale, opacity, translateY por posição relativa ao ativo)
   ============================================================ */
const POSITIONS_CONFIG = [
    /* pos 0  — ativo      */
    { scale: 1.00, opacity: 1.00, translateY: 0 },
    /* pos ±1 — adjacente  */
    { scale: 0.62, opacity: 0.72, translateY: 235 },
    /* pos ±2 — próximo    */
    { scale: 0.40, opacity: 0.42, translateY: 400 },
    /* pos ±3 — distante   */
    { scale: 0.24, opacity: 0.15, translateY: 520 },
    /* pos ±4+ — oculto    */
    { scale: 0.15, opacity: 0.00, translateY: 600 },
];

const DEBOUNCE_MS = 620; // Tempo mínimo entre navegações (ms)

/* ============================================================
   CAROUSEL CONTROLLER
   ============================================================ */
class CarouselController {
    constructor(games) {
        this.games = games;
        this.total = games.length;
        this.current = 0;
        this.isAnimating = false;
        this.touchStartY = 0;

        // DOM refs
        this.track = document.getElementById('carouselTrack');
        this.imgLeft = document.getElementById('panelLeftImg');
        this.imgRight = document.getElementById('panelRightImg');
        this.scrollHint = document.getElementById('scrollHint');

        this._buildCards();
        this._bindEvents();
        this._render();
        this._updatePanels(0, false);
    }

    /* ---------- BUILD CARDS ---------- */
    _buildCards() {
        this.games.forEach((game, i) => {
            const card = document.createElement('article');
            card.className = 'game-card';
            card.dataset.index = i;
            card.setAttribute('role', 'listitem');
            card.setAttribute('aria-label', game.title);

            card.innerHTML = `
        <img src="${game.cover || COVER_SRC}" alt="Capa: ${game.title}" draggable="false" />
        <div class="card-tint" style="background:${game.color};"></div>
        <div class="card-info">
          <h3>${game.title}</h3>
          <p class="card-play-hint">▶ Clique para jogar</p>
        </div>
      `;

            card.addEventListener('click', () => this._onCardClick(i));
            this.track.appendChild(card);
        });

        this.cards = Array.from(this.track.querySelectorAll('.game-card'));
    }

    /* ---------- RENDER ---------- */
    _render() {
        this.cards.forEach((card, i) => {
            const pos = this._getRelativePos(i);
            const absPos = Math.min(Math.abs(pos), POSITIONS_CONFIG.length - 1);
            const cfg = POSITIONS_CONFIG[absPos];
            const sign = pos >= 0 ? 1 : -1;
            const ty = sign * cfg.translateY;

            card.style.transform = `translate(-50%, calc(-50% + ${ty}px)) scale(${cfg.scale})`;
            card.style.opacity = cfg.opacity;
            card.style.zIndex = (POSITIONS_CONFIG.length - absPos) * 2;
            card.style.pointerEvents = absPos <= 2 ? 'auto' : 'none';

            const isActive = pos === 0;
            card.classList.toggle('active', isActive);
            card.setAttribute('aria-current', isActive ? 'true' : 'false');
        });
    }

    /* ---------- NAVIGATE ---------- */
    _navigate(direction) {
        if (this.isAnimating) return;
        this.isAnimating = true;

        this.current = (this.current + direction + this.total) % this.total;
        this._render();
        this._updatePanels(this.current);

        // Hide scroll hint after first navigation
        if (this.scrollHint) {
            this.scrollHint.style.display = 'none';
        }

        setTimeout(() => { this.isAnimating = false; }, DEBOUNCE_MS);
    }

    /* ---------- CARD CLICK ---------- */
    _onCardClick(index) {
        const pos = this._getRelativePos(index);

        if (pos === 0) {
            // Jogo ativo — abrir o link
            const url = this.games[index].url;
            if (url && url !== '#') {
                window.open(url, '_blank', 'noopener,noreferrer');
            } else {
                // Feedback visual quando URL ainda não está configurado
                this._flashCard(index);
            }
        } else {
            // Card não ativo — navegar até ele
            if (this.isAnimating) return;
            this.isAnimating = true;
            this.current = index;
            this._render();
            this._updatePanels(this.current);
            setTimeout(() => { this.isAnimating = false; }, DEBOUNCE_MS);
        }
    }

    /* ---------- FLASH (placeholder URL) ---------- */
    _flashCard(index) {
        const card = this.cards[index];
        card.style.outline = '3px solid #ff7b2c';
        setTimeout(() => { card.style.outline = ''; }, 500);
    }

    /* ---------- UPDATE PANELS ---------- */
    _updatePanels(index, animate = true) {
        const game = this.games[index];
        const panelLeftSrc = game.cover || PANEL_LEFT_SRC;
        const panelRightSrc = game.cover || PANEL_RIGHT_SRC;

        if (!animate) {
            this.imgLeft.src = panelLeftSrc;
            this.imgRight.src = panelRightSrc;
            return;
        }

        // Fade out → troca → fade in
        this.imgLeft.classList.add('fading');
        this.imgRight.classList.add('fading');

        setTimeout(() => {
            this.imgLeft.src = panelLeftSrc;
            this.imgRight.src = panelRightSrc;
            this.imgLeft.classList.remove('fading');
            this.imgRight.classList.remove('fading');
        }, 380);
    }

    /* ---------- RELATIVE POSITION (infinite wrap) ---------- */
    _getRelativePos(index) {
        const half = this.total / 2;
        let pos = index - this.current;
        if (pos > half) pos -= this.total;
        if (pos < -half) pos += this.total;
        return pos;
    }

    /* ---------- EVENTS ---------- */
    _bindEvents() {
        // Scroll (wheel)
        let lastWheel = 0;
        document.addEventListener('wheel', (e) => {
            e.preventDefault();
            const now = Date.now();
            if (now - lastWheel < DEBOUNCE_MS) return;
            lastWheel = now;
            this._navigate(e.deltaY > 0 ? 1 : -1);
        }, { passive: false });

        // Teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 's') this._navigate(1);
            if (e.key === 'ArrowUp' || e.key === 'w') this._navigate(-1);
        });

        // Touch
        document.addEventListener('touchstart', (e) => {
            this.touchStartY = e.touches[0].clientY;
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            const diff = this.touchStartY - e.changedTouches[0].clientY;
            if (Math.abs(diff) > 45) this._navigate(diff > 0 ? 1 : -1);
        }, { passive: true });

        // Botões de navegação
        document.getElementById('navUp').addEventListener('click', () => this._navigate(-1));
        document.getElementById('navDown').addEventListener('click', () => this._navigate(1));
    }
}

/* ============================================================
   INICIALIZAR após DOM pronto
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    new CarouselController(gameData);
});