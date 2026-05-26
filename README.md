# Ninoedu — Jogos Infantis (APAE)

O **Ninoedu** é uma plataforma web interativa voltada para a seleção de jogos educativos infantis, desenvolvida com foco em acessibilidade e facilidade de uso para crianças. O projeto apresenta os jogos através de um carrossel vertical infinito com efeito de profundidade, proporcionando uma experiência lúdica e engajadora.

## 🚀 Tecnologias Utilizadas

Este projeto foi desenvolvido utilizando as tecnologias fundamentais da web, sem a dependência de frameworks complexos, garantindo leveza e alta performance:

*   **HTML5:** Estruturação semântica da página.
*   **CSS3 (Vanilla):** Estilização completa, incluindo o design responsivo, variáveis de cores e transições/animações fluidas.
*   **JavaScript (Vanilla):** Lógica de funcionamento do carrossel, gerenciamento de eventos (mouse, teclado, touch) e carregamento dinâmico dos dados dos jogos.

## ✨ Funcionalidades

*   **Carrossel Vertical Infinito:** Os jogos são apresentados em uma lista vertical que simula um ambiente 3D (com escala, opacidade e translação baseados na posição relativa ao jogo central). A navegação flui de forma infinita (em loop).
*   **Painéis Laterais Dinâmicos:** Ao navegar pelos jogos, os painéis laterais esquerdo e direito atualizam suavemente suas imagens (com efeito *fade*) para refletir o jogo em destaque no centro.
*   **Multi-Navegação (Acessibilidade):**
    *   **Mouse/Touchpad:** Rolagem da roda do mouse (Scroll).
    *   **Teclado:** Setas para cima/baixo (`ArrowUp` / `ArrowDown`) ou teclas `W` e `S`.
    *   **Dispositivos Móveis:** Gestos de deslizar (Swipe up / Swipe down).
    *   **Interface:** Botões direcionais na própria tela.
*   **Acesso Rápido:** Clicar no card central (ativo) redireciona imediatamente o usuário para jogar (geralmente links hospedados no GitHub Pages).

## 📁 Estrutura de Arquivos

*   `index.html`: Estrutura principal da página (Header, Painéis e Container do Carrossel).
*   `style.css`: Todas as regras de estilo e animações do projeto.
*   `script.js`: Controlador do carrossel (`CarouselController`), eventos de entrada do usuário e base de dados dos jogos.
*   `assets/`: Diretório contendo as mídias visuais do projeto.
    *   `covers/`: Capas (thumbnails) de cada jogo exibido no carrossel.
    *   `panels/`: Imagens de fundo para os painéis laterais dinâmicos.

## ⚙️ Como Utilizar / Executar

Como o projeto é construído unicamente com HTML, CSS e JavaScript estáticos, **não é necessário um ambiente de servidor complexo para executá-lo.**

1.  Clone este repositório ou baixe os arquivos para sua máquina.
2.  Abra o arquivo `index.html` diretamente em qualquer navegador web moderno (Google Chrome, Firefox, Edge, Safari, etc).
3.  *Recomendação:* Caso vá realizar alterações ou se o navegador bloquear o carregamento de imagens locais por políticas de CORS, utilize uma extensão como o "Live Server" do VS Code ou execute um servidor HTTP simples na pasta raiz:
    ```bash
    # Exemplo com Python
    python -m http.server 8000
    ```
    Em seguida, acesse `http://localhost:8000` em seu navegador.

## 🛠️ Como Adicionar, Remover ou Editar Jogos

Toda a lista de jogos é renderizada dinamicamente a partir do arquivo `script.js`.

Para editar a lista, abra o arquivo `script.js` e localize a constante `gameData`:

```javascript
const gameData = [
  { 
    id:  1, 
    title: 'Corrida das Sílabas',    
    url: 'https://educalza.github.io/Corrida-das-Silabas/', 
    color: '#a855f7', 
    cover: 'assets/covers/corridaDasSilabas.jpg' 
  },
  // ... outros jogos
];
```

**Atributos configuráveis para cada jogo:**
*   `id`: Identificador numérico único.
*   `title`: O nome do jogo que aparecerá no card.
*   `url`: O link de destino (URL) para onde o usuário será levado ao clicar no jogo.
*   `color`: Cor em hexadecimal para o sombreamento dinâmico (tint) da capa do jogo.
*   `cover`: Caminho relativo para a imagem de capa do jogo na pasta `assets`.

Para **adicionar um novo jogo**, basta inserir um novo objeto neste array com os dados correspondentes. Para **remover**, apague o objeto do array. O carrossel se ajustará automaticamente ao novo número de jogos.
