// ===========================================
// DADOS - Array de objetos com notícias
// ===========================================

const newsData = [ // Array contendo objetos de notícias
    {
        id: 1, // Identificador único
        title: "Avanços em Computação Quântica Prometem Revolucionar a Tecnologia", // Título
        excerpt: "Pesquisadores anunciaram um marco histórico na computação quântica, alcançando estabilidade de qubits por tempo recorde.", // Resumo
        content: "Pesquisadores do Instituto de Tecnologia de Massachusetts (MIT) anunciaram um marco histórico na computação quântica, alcançando estabilidade de qubits por tempo recorde de 10 minutos. Essa descoberta pode abrir caminho para aplicações práticas em criptografia, simulação molecular e inteligência artificial. A equipe utilizou uma nova técnica de resfriamento a laser que permite manter os qubits em estado de superposição por muito mais tempo do que era possível anteriormente. Os resultados foram publicados na revista Nature e representam um passo significativo em direção a computadores quânticos práticos e escaláveis.", // Conteúdo completo
        category: "tecnologia", // Categoria
        author: "Maria Silva", // Autor
        date: "12 de Janeiro, 2025", // Data
        readingTime: "5 min", // Tempo de leitura
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop", // URL da imagem
        featured: true // Se é destaque
    },
    {
        id: 2,
        title: "Inteligência Artificial Detecta Câncer com Precisão Recorde",
        excerpt: "Novo algoritmo de IA consegue identificar tumores em exames de imagem com 99% de precisão.",
        content: "Um novo algoritmo de inteligência artificial desenvolvido por pesquisadores da Universidade de Stanford conseguiu identificar tumores malignos em exames de imagem com precisão de 99%, superando especialistas humanos. O sistema foi treinado com mais de 1 milhão de imagens médicas e pode processar um exame em menos de 30 segundos. Os testes clínicos mostraram que a IA reduziu em 40% os casos de diagnósticos incorretos. A tecnologia já está sendo testada em hospitais parceiros e deve ser disponibilizada para o sistema de saúde público nos próximos dois anos.",
        category: "ciencia",
        author: "Carlos Mendes",
        date: "11 de Janeiro, 2025",
        readingTime: "4 min",
        image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=400&fit=crop",
        featured: false
    },
    {
        id: 3,
        title: "PlayStation 6: Sony Confirma Desenvolvimento do Novo Console",
        excerpt: "Empresa japonesa revela primeiros detalhes sobre a próxima geração de consoles para 2027.",
        content: "A Sony confirmou oficialmente o desenvolvimento do PlayStation 6, com lançamento previsto para 2027. O novo console promete gráficos fotorrealistas graças a uma nova arquitetura de GPU desenvolvida em parceria com a AMD. A empresa também anunciou que o PS6 terá suporte nativo para jogos em 8K a 120fps e recursos avançados de ray tracing. A controladora será redesenhada com tecnologia háptica de última geração e gatilhos adaptativos ainda mais precisos. O preço estimado deve ficar entre US$ 599 e US$ 699.",
        category: "games",
        author: "Ana Rodrigues",
        date: "10 de Janeiro, 2025",
        readingTime: "3 min",
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&h=400&fit=crop",
        featured: false
    },
    {
        id: 4,
        title: "Tesla Apresenta Novo Modelo de Carro Voador",
        excerpt: "Empresa de Elon Musk revela protótipo de veículo elétrico com capacidade de voo vertical.",
        content: "A Tesla surpreendeu o mercado ao apresentar o primeiro protótipo funcional de seu carro voador elétrico, batizado de Model A. O veículo é capaz de decolar verticalmente e atingir velocidades de até 300 km/h no modo voo. Com autonomia de 500 km no solo e 200 km no ar, o modelo visa revolucionar o transporte urbano. Elon Musk afirmou que a produção em série deve começar em 2028, com preço inicial de US$ 250.000. A empresa já recebeu mais de 10.000 pré-encomendas.",
        category: "tecnologia",
        author: "Roberto Campos",
        date: "9 de Janeiro, 2025",
        readingTime: "4 min",
        image: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=800&h=400&fit=crop",
        featured: false
    },
    {
        id: 5,
        title: "Cientistas Descobrem Novo Planeta Potencialmente Habitável",
        excerpt: "Exoplaneta localizado a 40 anos-luz possui condições similares à Terra.",
        content: "Uma equipe internacional de astrônomos anunciou a descoberta de um exoplaneta com características potencialmente habitáveis. Localizado a apenas 40 anos-luz da Terra, o planeta possui água líquida em sua superfície e uma atmosfera rica em oxigênio. As análises espectrais indicam a presença de moléculas orgânicas, o que aumenta as chances de existência de vida. O planeta orbita uma anã vermelha estável e tem temperatura média de 15°C. Esta é considerada uma das descobertas mais importantes da astronomia moderna.",
        category: "ciencia",
        author: "Patricia Lima",
        date: "8 de Janeiro, 2025",
        readingTime: "5 min",
        image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800&h=400&fit=crop",
        featured: false
    },
    {
        id: 6,
        title: "Bitcoin Supera Marca de US$ 150 Mil",
        excerpt: "Criptomoeda atinge novo recorde histórico com aprovação de ETFs institucionais.",
        content: "O Bitcoin atingiu a marca histórica de US$ 150.000 pela primeira vez, impulsionado pela aprovação de novos ETFs institucionais nos Estados Unidos e Europa. Analistas preveem que a criptomoeda pode chegar a US$ 200.000 até o final do ano. O mercado de criptomoedas como um todo registrou volume de negociação de US$ 500 bilhões em 24 horas. Grandes instituições financeiras como BlackRock e Fidelity aumentaram suas posições em Bitcoin, sinalizando confiança no ativo digital.",
        category: "mercado",
        author: "Fernando Costa",
        date: "7 de Janeiro, 2025",
        readingTime: "3 min",
        image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&h=400&fit=crop",
        featured: false
    }
];

// ===========================================
// DADOS - Trending topics
// ===========================================

const trendingTopics = [ // Array de trending topics
    "#ComputaçãoQuântica",
    "#InteligênciaArtificial",
    "#Bitcoin150k",
    "#PlayStation6",
    "#VooEspacial"
];

// ===========================================
// DADOS - Categorias
// ===========================================

const categories = [ // Array de categorias com contagem
    { name: "Tecnologia", slug: "tecnologia", count: 2 },
    { name: "Ciência", slug: "ciencia", count: 2 },
    { name: "Games", slug: "games", count: 1 },
    { name: "Mercado", slug: "mercado", count: 1 }
];

// ===========================================
// VARIÁVEIS GLOBAIS - Estado da aplicação
// ===========================================

let currentCategory = "todas"; // Categoria atual selecionada
let searchQuery = ""; // Query de busca atual

// ===========================================
// SELEÇÃO DE ELEMENTOS DO DOM
// ===========================================

const newsGrid = document.getElementById("newsGrid"); // Grid de notícias
const trendingList = document.getElementById("trendingList"); // Lista de trending
const categoryList = document.getElementById("categoryList"); // Lista de categorias
const navLinks = document.querySelectorAll(".nav-link"); // Links de navegação
const searchInput = document.getElementById("searchInput"); // Campo de busca
const searchBtn = document.getElementById("searchBtn"); // Botão de busca
const newsletterForm = document.getElementById("newsletterForm"); // Formulário newsletter
const emailInput = document.getElementById("emailInput"); // Campo de e-mail
const newsletterMessage = document.getElementById("newsletterMessage"); // Mensagem feedback
const modal = document.getElementById("newsModal"); // Modal
const modalBody = document.getElementById("modalBody"); // Corpo do modal
const modalClose = document.getElementById("modalClose"); // Botão fechar modal
const footerDate = document.getElementById("footerDate"); // Data do footer

// ===========================================
// FUNÇÕES DE RENDERIZAÇÃO
// ===========================================

/**
 * Renderiza os cards de notícias no grid
 * @param {string} categoryFilter - Categoria para filtrar (opcional)
 * @param {string} searchTerm - Termo de busca (opcional)
 */
function renderNews(categoryFilter = "todas", searchTerm = "") { // Função com parâmetros padrão
    // Filtra notícias que não são destaque
    let filteredNews = newsData.filter(news => !news.featured); // Filter retorna novo array
    
    // Aplica filtro de categoria se não for "todas"
    if (categoryFilter !== "todas") { // Verifica se há filtro
        filteredNews = filteredNews.filter( // Filtra por categoria
            news => news.category === categoryFilter
        );
    }
    
    // Aplica filtro de busca se houver termo
    if (searchTerm.trim() !== "") { // Verifica se há termo de busca
        const term = searchTerm.toLowerCase(); // Converte para minúsculas
        filteredNews = filteredNews.filter(news => // Filtra por termo
            news.title.toLowerCase().includes(term) || // Busca no título
            news.excerpt.toLowerCase().includes(term) // Busca no resumo
        );
    }
    
    // Limpa o grid antes de renderizar
    newsGrid.innerHTML = ""; // Remove conteúdo existente
    
    // Verifica se há resultados
    if (filteredNews.length === 0) { // Se não houver notícias
        newsGrid.innerHTML = ` // Exibe mensagem
            <div class="no-results">
                <p>Nenhuma notícia encontrada.</p>
            </div>
        `;
        return; // Encerra a função
    }
    
    // Itera sobre as notícias filtradas
    filteredNews.forEach((news, index) => { // forEach com índice
        const card = createNewsCard(news, index); // Cria elemento do card
        newsGrid.appendChild(card); // Adiciona ao grid
    });
}

/**
 * Cria um elemento HTML de card de notícia
 * @param {Object} news - Objeto com dados da notícia
 * @param {number} index - Índice para delay de animação
 * @returns {HTMLElement} - Elemento do card
 */
function createNewsCard(news, index) { // Função que retorna HTMLElement
    const card = document.createElement("article"); // Cria elemento article
    card.className = "news-card animate-in"; // Adiciona classes
    card.style.animationDelay = `${index * 0.1}s`; // Delay progressivo
    card.dataset.id = news.id; // Armazena ID no dataset
    
    // Estrutura HTML do card
    card.innerHTML = `
        <img 
            src="${news.image}" 
            alt="${news.title}"
            class="news-card-image"
            loading="lazy"
        >
        <div class="news-card-content">
            <span class="article-category" data-category="${news.category}">
                ${capitalizeFirst(news.category)}
            </span>
            <h3 class="news-card-title">${news.title}</h3>
            <p class="news-card-excerpt">${news.excerpt}</p>
            <div class="news-card-meta">
                <span>${news.author}</span>
                <span>${news.date}</span>
            </div>
        </div>
    `;
    
    // Adiciona evento de clique para abrir modal
    card.addEventListener("click", () => openModal(news)); // Event listener
    
    return card; // Retorna o elemento
}

/**
 * Renderiza a lista de trending topics
 */
function renderTrending() { // Função sem parâmetros
    trendingList.innerHTML = ""; // Limpa lista existente
    
    trendingTopics.forEach((topic, index) => { // Itera sobre topics
        const li = document.createElement("li"); // Cria elemento li
        li.className = "trending-item"; // Adiciona classe
        
        li.innerHTML = `
            <span class="trending-number">${index + 1}</span>
            <span class="trending-text">${topic}</span>
        `;
        
        // Adiciona evento de clique para buscar
        li.addEventListener("click", () => { // Event listener
            searchInput.value = topic.replace("#", ""); // Remove hashtag
            searchQuery = topic.replace("#", ""); // Atualiza query
            renderNews(currentCategory, searchQuery); // Re-renderiza
        });
        
        trendingList.appendChild(li); // Adiciona à lista
    });
}

/**
 * Renderiza as categorias na sidebar
 */
function renderCategories() { // Função sem parâmetros
    categoryList.innerHTML = ""; // Limpa lista existente
    
    // Adiciona categoria "Todas"
    const allTag = document.createElement("span"); // Cria elemento span
    allTag.className = `category-tag ${currentCategory === "todas" ? "active" : ""}`; // Classes condicionais
    allTag.textContent = `Todas (${newsData.length})`; // Texto com contagem
    allTag.dataset.category = "todas"; // Dataset com categoria
    
    allTag.addEventListener("click", () => { // Evento de clique
        currentCategory = "todas"; // Atualiza categoria
        updateActiveStates(); // Atualiza estados ativos
        renderNews(currentCategory, searchQuery); // Re-renderiza
    });
    
    categoryList.appendChild(allTag); // Adiciona à lista
    
    // Adiciona cada categoria
    categories.forEach(cat => { // Itera sobre categorias
        const tag = document.createElement("span"); // Cria elemento
        tag.className = `category-tag ${currentCategory === cat.slug ? "active" : ""}`; // Classes
        tag.textContent = `${cat.name} (${cat.count})`; // Texto
        tag.dataset.category = cat.slug; // Dataset
        
        tag.addEventListener("click", () => { // Evento de clique
            currentCategory = cat.slug; // Atualiza categoria
            updateActiveStates(); // Atualiza estados
            renderNews(currentCategory, searchQuery); // Re-renderiza
        });
        
        categoryList.appendChild(tag); // Adiciona à lista
    });
}

// ===========================================
// FUNÇÕES UTILITÁRIAS
// ===========================================

/**
 * Capitaliza a primeira letra de uma string
 * @param {string} str - String a ser capitalizada
 * @returns {string} - String capitalizada
 */
function capitalizeFirst(str) { // Função com parâmetro string
    return str.charAt(0).toUpperCase() + str.slice(1); // Primeira maiúscula + resto
}

/**
 * Atualiza os estados ativos dos elementos de navegação e categorias
 */
function updateActiveStates() { // Função sem parâmetros
    // Atualiza links de navegação
    navLinks.forEach(link => { // Itera sobre links
        if (link.dataset.category === currentCategory) { // Verifica se é ativo
            link.classList.add("active"); // Adiciona classe
        } else {
            link.classList.remove("active"); // Remove classe
        }
    });
    
    // Atualiza tags de categoria
    document.querySelectorAll(".category-tag").forEach(tag => { // Itera sobre tags
        if (tag.dataset.category === currentCategory) { // Verifica se é ativo
            tag.classList.add("active"); // Adiciona classe
        } else {
            tag.classList.remove("active"); // Remove classe
        }
    });
}

/**
 * Define a data atual no footer
 */
function setCurrentDate() { // Função sem parâmetros
    const now = new Date(); // Cria objeto Date
    const options = { // Opções de formatação
        weekday: "long", // Dia da semana por extenso
        year: "numeric", // Ano numérico
        month: "long", // Mês por extenso
        day: "numeric" // Dia numérico
    };
    footerDate.textContent = now.toLocaleDateString("pt-BR", options); // Formata e exibe
}

// ===========================================
// FUNÇÕES DO MODAL
// ===========================================

/**
 * Abre o modal com os detalhes de uma notícia
 * @param {Object} news - Objeto com dados da notícia
 */
function openModal(news) { // Função com parâmetro objeto
    modalBody.innerHTML = ` // Preenche conteúdo do modal
        <img 
            src="${news.image}" 
            alt="${news.title}"
            class="modal-image"
        >
        <span class="article-category" data-category="${news.category}">
            ${capitalizeFirst(news.category)}
        </span>
        <h2 class="modal-title">${news.title}</h2>
        <div class="modal-meta">
            <span>Por ${news.author}</span>
            <span>${news.date}</span>
            <span>${news.readingTime} de leitura</span>
        </div>
        <div class="modal-content-text">
            <p>${news.content}</p>
        </div>
    `;
    
    modal.classList.add("active"); // Adiciona classe para exibir
    document.body.style.overflow = "hidden"; // Impede rolagem do body
}

/**
 * Fecha o modal
 */
function closeModal() { // Função sem parâmetros
    modal.classList.remove("active"); // Remove classe active
    document.body.style.overflow = ""; // Restaura rolagem do body
}

// ===========================================
// EVENT LISTENERS - Navegação
// ===========================================

navLinks.forEach(link => { // Itera sobre links de navegação
    link.addEventListener("click", (e) => { // Adiciona evento de clique
        e.preventDefault(); // Previne comportamento padrão
        currentCategory = link.dataset.category; // Atualiza categoria atual
        updateActiveStates(); // Atualiza estados visuais
        renderNews(currentCategory, searchQuery); // Re-renderiza notícias
    });
});

// ===========================================
// EVENT LISTENERS - Busca
// ===========================================

searchBtn.addEventListener("click", () => { // Evento no botão de busca
    searchQuery = searchInput.value; // Captura valor do input
    renderNews(currentCategory, searchQuery); // Re-renderiza com filtro
});

searchInput.addEventListener("keypress", (e) => { // Evento de tecla no input
    if (e.key === "Enter") { // Verifica se é Enter
        searchQuery = searchInput.value; // Captura valor
        renderNews(currentCategory, searchQuery); // Re-renderiza
    }
});

// ===========================================
// EVENT LISTENERS - Newsletter
// ===========================================

newsletterForm.addEventListener("submit", (e) => { // Evento de submit
    e.preventDefault(); // Previne envio padrão
    
    const email = emailInput.value; // Captura e-mail
    
    // Validação simples de e-mail
    if (email && email.includes("@")) { // Verifica se tem @
        newsletterMessage.textContent = "Inscrição realizada com sucesso!"; // Mensagem sucesso
        newsletterMessage.className = "newsletter-message success"; // Classe de sucesso
        emailInput.value = ""; // Limpa campo
    } else {
        newsletterMessage.textContent = "Por favor, insira um e-mail válido."; // Mensagem erro
        newsletterMessage.className = "newsletter-message error"; // Classe de erro
    }
    
    // Limpa mensagem após 3 segundos
    setTimeout(() => { // Timeout para limpar
        newsletterMessage.textContent = ""; // Limpa texto
        newsletterMessage.className = "newsletter-message"; // Remove classe
    }, 3000); // 3 segundos
});

// ===========================================
// EVENT LISTENERS - Modal
// ===========================================

modalClose.addEventListener("click", closeModal); // Fecha modal ao clicar no X

modal.addEventListener("click", (e) => { // Fecha ao clicar fora
    if (e.target === modal) { // Verifica se é o overlay
        closeModal(); // Fecha modal
    }
});

document.addEventListener("keydown", (e) => { // Fecha com ESC
    if (e.key === "Escape" && modal.classList.contains("active")) { // Verifica ESC e modal aberto
        closeModal(); // Fecha modal
    }
});

// ===========================================
// EVENT LISTENERS - Botões de Ler Mais
// ===========================================

document.addEventListener("click", (e) => { // Delegação de eventos
    if (e.target.classList.contains("read-more-btn")) { // Verifica se é botão ler mais
        const newsId = parseInt(e.target.dataset.id); // Captura ID
        const news = newsData.find(n => n.id === newsId); // Encontra notícia
        if (news) { // Se encontrou
            openModal(news); // Abre modal
        }
    }
});

// ===========================================
// INICIALIZAÇÃO DA APLICAÇÃO
// ===========================================

/**
 * Inicializa a aplicação renderizando todos os componentes
 */
function init() { // Função de inicialização
    renderNews(); // Renderiza notícias
    renderTrending(); // Renderiza trending
    renderCategories(); // Renderiza categorias
    setCurrentDate(); // Define data atual
}

// Executa quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", init); // Aguarda DOM pronto
