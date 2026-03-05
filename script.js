// Tournament Data
const tournamentData = {
    totalPlayers: 256,
    registeredPlayers: 192,
    games: {
        'PUBG Mobile': 65,
        'Counter-Strike 2': 48,
        'Valorant': 35,
        'League of Legends': 28,
        'Dota 2': 16
    },
    prizePool: {
        '1st': 20000,
        '2nd': 15000,
        '3rd': 10000,
        '4-10th': 5000
    }
};

// Registered Players
let registeredPlayers = [
    { name: 'Rihistilla Abdurazzoq', game: 'PUBG Mobile' },
    { name: 'CyberWarrior', game: 'Counter-Strike 2' },
    { name: 'ProGamer123', game: 'Valorant' }
];

// Tab Switching Function
function showTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab content
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Add active class to clicked button
    const clickedButton = event.target;
    if (clickedButton && clickedButton.classList.contains('tab-btn')) {
        clickedButton.classList.add('active');
    }
}

// Enhanced Registration Form Handler
function handleRegistration(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const playerName = formData.get('playerName');
    const realName = formData.get('realName');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const age = formData.get('age');
    const country = formData.get('country');
    const game = formData.get('game');
    const skillLevel = formData.get('skillLevel');
    const team = formData.get('team');
    const experience = formData.get('experience');
    const gameId = formData.get('gameId');
    const accommodation = formData.get('accommodation');
    const comments = formData.get('comments');
    const terms = formData.get('terms');
    
    // Validate form
    if (!playerName || !realName || !email || !phone || !age || !country || !game || !skillLevel || !gameId || !terms) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Validate age
    if (parseInt(age) < 16) {
        showNotification('You must be at least 16 years old to participate', 'error');
        return;
    }
    
    // Add to registered players with more details
    const newPlayer = {
        name: playerName,
        realName: realName,
        game: getGameDisplayName(game),
        skillLevel: getSkillLevelName(skillLevel),
        country: getCountryName(country),
        team: team || 'Individual',
        experience: experience ? `${experience} years` : 'Not specified'
    };
    
    registeredPlayers.unshift(newPlayer);
    updatePlayerList();
    
    // Update registration count
    tournamentData.registeredPlayers++;
    updateRegistrationProgress();
    
    // Show success message with more details
    showNotification(`Successfully registered! Welcome ${playerName}! Check your email for confirmation.`, 'success');
    
    // Reset form
    e.target.reset();
    
    // Redirect after delay (simulating page navigation)
    setTimeout(() => {
        if (playerName.toLowerCase().includes('rihistilla') || playerName.toLowerCase().includes('abdurazzoq')) {
            // Special redirect for Rihistilla Abdurazzoq
            window.open('https://www.pubgmobile.com/', '_blank');
        } else {
            // Redirect to game website based on selection
            const gameUrls = {
                'pubg': 'https://www.pubgmobile.com/',
                'cs2': 'https://www.counter-strike.net/',
                'valorant': 'https://playvalorant.com/',
                'lol': 'https://www.leagueoflegends.com/',
                'dota2': 'https://www.dota2.com/'
            };
            
            if (gameUrls[game]) {
                window.open(gameUrls[game], '_blank');
            }
        }
    }, 2000);
}

// Helper Functions
function getSkillLevelName(skillCode) {
    const skillLevels = {
        'beginner': '🥉 Beginner',
        'gold': '🥇 Gold',
        'platinum': '💎 Platinum',
        'diamond': '💎 Diamond',
        'professional': '🏆 Professional'
    };
    return skillLevels[skillCode] || skillCode;
}

function getCountryName(countryCode) {
    const countries = {
        'UZ': '🇺🇿 Uzbekistan',
        'KZ': '🇰🇿 Kazakhstan',
        'RU': '🇷🇺 Russia',
        'TJ': '🇹🇯 Tajikistan',
        'KG': '🇰🇬 Kyrgyzstan',
        'OTHER': '🌍 Other'
    };
    return countries[countryCode] || countryCode;
}

// Enhanced Player List Update
function updatePlayerList() {
    const playersList = document.getElementById('playersList');
    if (playersList) {
        playersList.innerHTML = '';
        
        registeredPlayers.slice(0, 5).forEach((player, index) => {
            const playerItem = document.createElement('div');
            playerItem.className = 'player-item';
            playerItem.style.animationDelay = `${index * 0.1}s`;
            
            playerItem.innerHTML = `
                <div class="player-main-info">
                    <span class="player-name">${player.name}</span>
                    <span class="player-game">${player.game}</span>
                </div>
                <div class="player-details">
                    <span class="player-skill">${player.skillLevel}</span>
                    <span class="player-country">${player.country}</span>
                </div>
            `;
            
            playersList.appendChild(playerItem);
        });
        
        // Add "show more" if there are more players
        if (registeredPlayers.length > 5) {
            const showMore = document.createElement('div');
            showMore.className = 'show-more';
            showMore.innerHTML = `<span>+${registeredPlayers.length - 5} more players</span>`;
            playersList.appendChild(showMore);
        }
    }
}

// Enhanced Chart with More Data
function initializeChart() {
    const ctx = document.getElementById('gameChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(tournamentData.games),
                datasets: [{
                    data: Object.values(tournamentData.games),
                    backgroundColor: [
                        '#00ff88',
                        '#ff00ff',
                        '#00ccff',
                        '#ff6b6b',
                        '#feca57'
                    ],
                    borderColor: '#1a1a1a',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#ffffff',
                            padding: 20,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: ${value} players (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }
}

// Add more animations and interactions
function startAnimations() {
    // Animate tournament cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);
    
    // Observe all cards
    document.querySelectorAll('.tournament-card, .game-card, .stat-card, .info-card, .rule-category, .prize-tier').forEach(card => {
        observer.observe(card);
    });
    
    // Animate platform bars
    const platformBars = document.querySelectorAll('.platform-bar');
    platformBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        // Add focus styles for better accessibility
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-nav');
});

// Add loading states for form submission
function showLoadingState(button) {
    button.disabled = true;
    button.innerHTML = '<span class="loading"></span> Registering...';
}

function hideLoadingState(button) {
    button.disabled = false;
    button.innerHTML = 'Register Now<span class="btn-pulse"></span>';
}

// Form validation with real-time feedback
function setupFormValidation() {
    const form = document.getElementById('registrationForm');
    if (!form) return;
    
    const inputs = form.querySelectorAll('input[required], select[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    } else if (field.type === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
    } else if (field.type === 'tel' && value && !isValidPhone(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number';
    } else if (field.type === 'number' && field.min && parseInt(value) < parseInt(field.min)) {
        isValid = false;
        errorMessage = `Minimum value is ${field.min}`;
    }
    
    if (isValid) {
        field.classList.remove('error');
        field.classList.add('valid');
        removeFieldError(field);
    } else {
        field.classList.add('error');
        field.classList.remove('valid');
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^[\d\s\-\+\(\)]+$/.test(phone) && phone.length >= 10;
}

function showFieldError(field, message) {
    removeFieldError(field);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
}

function removeFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeChart();
    updatePlayerList();
    setupEventListeners();
    startAnimations();
    setupFormValidation();
});

// Export functions for global access
window.scrollToRegister = scrollToRegister;
window.showNotification = showNotification;
window.showTab = showTab;
