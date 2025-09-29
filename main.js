// Mini-jeux fictifs pour la démo (peupler avec de vrais jeux plus tard)
const games = [
    {
        id: 'snake',
        title: 'Snake',
        desc: 'Contrôle le serpent, mange les pommes et deviens le plus long possible.',
        type: '2d',
        category: 'arcade',
        img: 'assets/snake.png'
    },
    {
        id: 'pong3d',
        title: 'Pong 3D',
        desc: 'Le classique Pong revisité en 3D ! Défie l’ordinateur ou un ami.',
        type: '3d',
        category: 'arcade',
        img: 'assets/pong3d.png'
    },
    {
        id: 'flappy',
        title: 'Flappy Bird',
        desc: 'Fais passer l’oiseau entre les tuyaux ! Jusqu’où iras-tu ?',
        type: '2d',
        category: 'arcade',
        img: 'assets/flappy.png'
    },
    {
        id: 'lab3d',
        title: 'Labyrinthe 3D',
        desc: 'Trouve la sortie du labyrinthe en vue 3D.',
        type: '3d',
        category: 'puzzle',
        img: 'assets/lab3d.png'
    },
    {
        id: 'memory',
        title: 'Memory',
        desc: 'Retrouve toutes les paires de cartes le plus vite possible.',
        type: '2d',
        category: 'puzzle',
        img: 'assets/memory.png'
    }
];

// Navigation entre sections
function showSection(sectionId) {
    document.getElementById('home-section').style.display = 'none';
    document.getElementById('games-section').style.display = 'none';
    document.getElementById('login-section').style.display = 'none';
    document.getElementById(sectionId).style.display = '';
    // Mettre à jour l’état du menu
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    if(sectionId === 'home-section') document.getElementById('nav-home').classList.add('active');
    if(sectionId === 'games-section') {
        // Par défaut filtre "all"
        document.querySelectorAll('.filter').forEach(f=>f.classList.remove('active'));
        document.querySelector('.filter[data-filter="all"]').classList.add('active');
        filterGames('all');
    }
    if(sectionId === 'login-section') document.getElementById('nav-login').classList.add('active');
}

// Remplir la liste de jeux recommandés
function fillFeaturedGames() {
    const featured = games.slice(0, 4); // les 4 premiers jeux
    const container = document.getElementById('featured-list');
    container.innerHTML = '';
    featured.forEach(game => {
        const div = document.createElement('div');
        div.className = 'game-card';
        div.innerHTML = `
            <img src="${game.img}" alt="${game.title}">
            <h3>${game.title}</h3>
            <p>${game.desc}</p>
            <button onclick="alert('Bientôt disponible!')">Jouer</button>
        `;
        container.appendChild(div);
    });
}

// Liste de tous les jeux filtrés
function fillGamesList(filter = 'all') {
    const container = document.getElementById('games-list');
    container.innerHTML = '';
    let filtered = games;
    if(filter !== 'all') {
        filtered = games.filter(g => g.type === filter || g.category === filter);
    }
    filtered.forEach(game => {
        const div = document.createElement('div');
        div.className = 'game-card';
        div.innerHTML = `
            <img src="${game.img}" alt="${game.title}">
            <h3>${game.title}</h3>
            <p>${game.desc}</p>
            <button onclick="alert('Bientôt disponible!')">Jouer</button>
        `;
        container.appendChild(div);
    });
}

function filterGames(filter) {
    document.querySelectorAll('.filter').forEach(f=>f.classList.remove('active'));
    document.querySelector(`.filter[data-filter="${filter}"]`).classList.add('active');
    fillGamesList(filter);
}

// Gestion des boutons de navigation
document.getElementById('nav-home').onclick = (e) => { e.preventDefault(); showSection('home-section'); }
document.getElementById('nav-2d').onclick = (e) => { e.preventDefault(); showSection('games-section'); filterGames('2d'); }
document.getElementById('nav-3d').onclick = (e) => { e.preventDefault(); showSection('games-section'); filterGames('3d'); }
document.getElementById('nav-login').onclick = (e) => { e.preventDefault(); showSection('login-section'); }
document.getElementById('start-btn').onclick = () => { showSection('games-section'); }

document.querySelectorAll('.filter').forEach(btn => {
    btn.onclick = () => filterGames(btn.dataset.filter);
});

// Placeholder bouton Google
document.getElementById('google-login-btn').onclick = () => {
    alert("Connexion Google à venir ! (Bientôt disponible)");
};

// Initialisation
fillFeaturedGames();
fillGamesList();