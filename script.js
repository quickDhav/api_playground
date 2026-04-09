// DOM Elements mapping
const elements = {
    dog: { btn: document.getElementById('btn-dog'), content: document.getElementById('content-dog') },
    joke: { btn: document.getElementById('btn-joke'), content: document.getElementById('content-joke') },
    user: { btn: document.getElementById('btn-user'), content: document.getElementById('content-user') },
    uni: { btn: document.getElementById('btn-uni'), content: document.getElementById('content-uni') },
    advice: { btn: document.getElementById('btn-advice'), content: document.getElementById('content-advice') },
    poke: { btn: document.getElementById('btn-poke'), content: document.getElementById('content-poke') }
};

// UI Helpers
const showLoading = (container) => {
    container.innerHTML = '<div class="loader"></div>';
};

const showError = (container, message) => {
    container.innerHTML = `<div class="error">${message}</div>`;
};

// 1. Dog API Fetcher
const fetchDog = async () => {
    const { btn, content } = elements.dog;
    btn.disabled = true;
    showLoading(content);
    
    try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        if (!response.ok) throw new Error('API Error');
        const data = await response.json();
        
        const match = data.message.match(/breeds\/([^/]+)/);
        let breed = match ? match[1].split('-').reverse().join(' ') : 'Unknown Breed';
        breed = breed.replace(/\b\w/g, char => char.toUpperCase());
        
        content.innerHTML = `
            <div class="dog-container">
                <img src="${data.message}" alt="Random Dog" class="dog-image">
                <div class="dog-info">
                    <span class="dog-breed">${breed}</span>
                    <button class="copy-btn" onclick="navigator.clipboard.writeText('${data.message}')" 
                            title="Copy image URL"
                            style="width:auto; padding:4px; background:transparent; border:none; cursor:pointer; color:var(--text-muted);">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                    </button>
                </div>
            </div>
        `;
    } catch (error) {
        showError(content, 'Failed to fetch dog. Please try again.');
    } finally {
        btn.disabled = false;
    }
};

// 2. Joke API Fetcher
const fetchJoke = async () => {
    const { btn, content } = elements.joke;
    btn.disabled = true;
    showLoading(content);
    
    try {
        const response = await fetch('https://v2.jokeapi.dev/joke/Any?type=twopart&blacklistFlags=nsfw,religious,political,racist,sexist,explicit');
        if (!response.ok) throw new Error('API Error');
        const data = await response.json();
        
        content.innerHTML = `
            <div class="joke-container">
                <div class="joke-setup">"${data.setup}"</div>
                <div class="joke-punchline">${data.delivery}</div>
            </div>
        `;
    } catch (error) {
        showError(content, 'Failed to fetch a joke. The internet isn\'t funny today.');
    } finally {
        btn.disabled = false;
    }
};

// 3. Random User Fetcher
const fetchUser = async () => {
    const { btn, content } = elements.user;
    btn.disabled = true;
    showLoading(content);
    
    try {
        const response = await fetch('https://randomuser.me/api/');
        if (!response.ok) throw new Error('API Error');
        const data = await response.json();
        const user = data.results[0];
        
        content.innerHTML = `
            <div class="user-profile">
                <img src="${user.picture.large}" alt="Avatar" class="user-avatar" style="border-color:var(--accent-user);">
                <div class="user-details">
                    <h3 style="margin-bottom:0.75rem; font-size:1.2rem; color:var(--text-primary); text-align:center;">
                        ${user.name.first} ${user.name.last} 
                        <span style="font-weight:400; color:var(--text-muted);">(${user.dob.age})</span>
                    </h3>
                    <div class="user-detail-row">
                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                         <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${user.email}</span>
                    </div>
                    <div class="user-detail-row">
                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                         <span>${user.phone}</span>
                    </div>
                    <div class="user-detail-row">
                         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z"></path></svg>
                         <span>${user.location.country}</span>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        showError(content, 'Could not generate a user profile.');
    } finally {
        btn.disabled = false;
    }
};

// 4. University Finder (Stable API)
const fetchUni = async () => {
    const { btn, content } = elements.uni;
    btn.disabled = true;
    showLoading(content);
    
    try {
        const countries = ['United States', 'India', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France'];
        const randomCountry = countries[Math.floor(Math.random() * countries.length)];
        
        const response = await fetch(`https://universities.hipolabs.com/search?country=${encodeURIComponent(randomCountry)}`);
        if (!response.ok) throw new Error('API Error');
        const unis = await response.json();
        
        // Pick 3 random unis
        const shuffled = unis.sort(() => 0.5 - Math.random()).slice(0, 3);
        
        const uniHtml = shuffled.map(uni => `
            <div class="uni-item">
                <span class="uni-name">${uni.name}</span>
                <a href="${uni.web_pages[0]}" target="_blank" class="uni-link">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    Visit Website
                </a>
            </div>
        `).join('');
        
        content.innerHTML = `
            <div class="uni-container">
                <div style="font-size:0.8rem; font-weight:600; color:var(--text-muted); text-transform:uppercase; margin-bottom:0.5rem;">Results for ${randomCountry}</div>
                ${uniHtml}
            </div>
        `;
    } catch (error) {
        showError(content, 'Failed to fetch universities. Campus is closed.');
    } finally {
        btn.disabled = false;
    }
};

// 5. Advice API
const fetchAdvice = async () => {
    const { btn, content } = elements.advice;
    btn.disabled = true;
    showLoading(content);
    
    try {
        const response = await fetch('https://api.adviceslip.com/advice');
        if (!response.ok) throw new Error('API Error');
        const data = await response.json();
        
        content.innerHTML = `
            <div class="joke-container" style="text-align:center;">
                <div class="joke-setup" style="font-size:1.1rem; font-weight:700; color:var(--text-primary); line-height:1.5;">"${data.slip.advice}"</div>
            </div>
        `;
    } catch (error) {
        showError(content, 'Advice unreachable. Just follow your heart.');
    } finally {
        btn.disabled = false;
    }
};

// 6. PokeFinder
const fetchPoke = async () => {
    const { btn, content } = elements.poke;
    btn.disabled = true;
    showLoading(content);
    
    try {
        const randomId = Math.floor(Math.random() * 898) + 1;
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        if (!response.ok) throw new Error('API Error');
        const pokemon = await response.json();
        
        const types = pokemon.types.map(t => `<span class="poke-badge" style="background:rgba(239,68,68,0.1); color:var(--accent-poke);">${t.type.name}</span>`).join('');
        
        content.innerHTML = `
            <div class="poke-container">
                <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}" class="poke-image">
                <div class="poke-name" style="color:var(--text-primary); margin-bottom:0.5rem;">${pokemon.name}</div>
                <div class="poke-types">${types}</div>
            </div>
        `;
    } catch (error) {
        showError(content, 'Wild Pokémon fled!');
    } finally {
        btn.disabled = false;
    }
};

// Event Listeners
elements.dog.btn.addEventListener('click', fetchDog);
elements.joke.btn.addEventListener('click', fetchJoke);
elements.user.btn.addEventListener('click', fetchUser);
elements.uni.btn.addEventListener('click', fetchUni);
elements.advice.btn.addEventListener('click', fetchAdvice);
elements.poke.btn.addEventListener('click', fetchPoke);
