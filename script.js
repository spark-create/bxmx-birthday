// ============================================
// CONFIGURATION & DATA
// ============================================

const CONFIG = {
    PASSWORD: 'BXMX',
    WRONG_PASSWORDS: [
        '❌ Nice try stranger.',
        '❌ Clearly not Bermond.',
        '❌ Relationship privileges revoked 😂',
        '❌ Nice attempt... but you\'re not him.',
        '❌ Access denied.'
    ],
    WRONG_QUIZ_RESPONSES: [
        '😂 Evidence suggests otherwise...',
        '😂 Hmm... that\'s not how I remember it.',
        '😂 Appeal denied.',
        '😂 Nice try... but the archives disagree.',
        '😂 The Relationship Committee has rejected that answer.'
    ]
};

const QUIZ_QUESTIONS = [
    {
        question: "What is Mims most likely to do after an argument?",
        options: ["Move on immediately", "Read old chats", "Forget it happened", "Become a motivational speaker"],
        correct: 1,
        correctMessage: '✔ Yep, caught redhanded 😂'
    },
    {
        question: "How long can a normal call between us become?",
        options: ["10 minutes", "30 minutes", "1 hour", "Let's just say I should charge my phone first"],
        correct: 3,
        correctMessage: '✔ Exactly! Phone chargers are essential 😂'
    },
    {
        question: "What's one thing we've proven?",
        options: ["Long distance is easy", "Communication isn't important", "We refuse to give up on each other", "Mims isn't stubborn"],
        correct: 2,
        correctMessage: '✔ Through thick and thin ❤️'
    },
    {
        question: "Who usually says goodnight first?",
        options: ["Always me", "You, of course", "We fight about this too", "The one who falls asleep first 😂"],
        correct: 2,
        correctMessage: '✔ It\'s become a whole thing 😂'
    },
    {
        question: "What's today's mission?",
        options: ["Eat cake", "Smile", "Feel loved", "All of the above"],
        correct: 3,
        correctMessage: '✔ The perfect mission ❤️'
    }
];

const TIMELINE_ITEMS = [
    {
        year: "Late 2023",
        text: "Someone started liking someone before she even realized it 👀"
    },
    {
        year: "2024",
        text: "We officially became us ❤️"
    },
    {
        year: "The Tough Times",
        text: "We've had conversations that could have broken us, but somehow we stayed on the phone for hours trying to understand each other instead of walking away."
    },
    {
        year: "My Birthday",
        text: "The day you secretly worked with my sister and completely surprised me ❤️"
    }
];

const ACHIEVEMENTS = [
    {
        icon: '🌍',
        name: 'Long Distance Survivor',
        description: 'Successfully maintained relationship despite distance, time zones and technology occasionally acting stupid.'
    },
    {
        icon: '🎨',
        name: 'Adobe Night Shift Champion',
        description: 'Completed countless overnight missions while somehow still managing boyfriend duties.'
    },
    {
        icon: '⭐',
        name: 'Professional Girlfriend Handler',
        description: 'Successfully navigated random silliness, excessive affection, sudden overthinking, and unexpected emotional audits.',
        details: 'Difficulty: ⭐⭐⭐⭐⭐'
    },
    {
        icon: '👑',
        name: 'Level 2 Boss & Boyfriend',
        description: 'Managed professional responsibilities while maintaining boyfriend responsibilities.',
        details: 'Rare achievement unlocked'
    },
    {
        icon: '♾️',
        name: 'Lifetime Subscription Holder',
        description: 'Unlocked after successful agreement renewal.'
    }
];

const SCENARIOS = [
    {
        question: 'Your girlfriend says: "I\'m fine."',
        options: ['Believe her', 'Ask what\'s wrong', 'Send hugs', 'Panic'],
        result: 'Unfortunately... there was never a correct answer. Better luck next time. 😂'
    },
    {
        question: 'She says she\'s "not mad" but uses the period emoji.',
        options: ['Apologize immediately', 'Give her space', 'Send memes', 'Go silent'],
        result: 'You have entered dangerous territory. Proceed with extreme caution and lots of affection.'
    },
    {
        question: 'She\'s suddenly quiet after you said something funny.',
        options: ['Ask if she\'s okay', 'Send another joke', 'Assume she\'s asleep', 'Panic mode'],
        result: 'She probably fell asleep. She always does. Sweet dreams, love. 💤'
    }
];

const REWARDS = [
    '❤️ One Free Forehead Kiss',
    '🤗 Emergency Hug Coupon',
    '💕 24 Hours of Extra Girlfriend Love',
    '😎 Permission to Brag About Being My Boyfriend',
    '🎂 Unlimited Birthday Privileges',
    '👑 LEGENDARY: Lifetime Access to Mims™'
];

const HIDDEN_HEART_MESSAGES = [
    '❤️ Our first long phone call.',
    '❤️ One conversation I\'ll never forget.',
    '❤️ One of my favourite laughs.',
    '❤️ You still make me smile.',
    '❤️ This is why I chose you.'
];

// ============================================
// STATE MANAGEMENT
// ============================================

const state = {
    soundEnabled: true,
    quizScore: 0,
    currentQuestion: 0,
    selectedAnswer: null,
    hasAnswered: false,
    achievementIndex: 0,
    scenarioIndex: 0,
    collectedHearts: 0,
    currentScreen: 'password'
};

// ============================================
// DOM ELEMENTS
// ============================================

const passwordInput = document.getElementById('password-input');
const unlockBtn = document.getElementById('unlock-btn');
const errorMessage = document.getElementById('error-message');
const passwordScreen = document.querySelector('.password-screen');
const quizScreen = document.querySelector('.quiz-screen');
const achievementScreen = document.querySelector('.achievement-screen');
const achievementCenterScreen = document.querySelector('.achievement-center-screen');
const archiveScreen = document.querySelector('.archive-screen');
const expiredAlertScreen = document.querySelector('.expired-alert-screen');
const subscriptionScreen = document.querySelector('.subscription-screen');
const renewalSuccessScreen = document.querySelector('.renewal-success-screen');
const fateScreen = document.querySelector('.fate-screen');
const rewardScreen = document.querySelector('.reward-screen');
const encryptedAlertScreen = document.querySelector('.encrypted-alert-screen');
const timelineScreen = document.querySelector('.timeline-screen');
const letterScreen = document.querySelector('.letter-screen');
const celebrationScreen = document.querySelector('.celebration-screen');
const heartsContainer = document.querySelector('.hearts-container');
const confettiContainer = document.getElementById('confetti-container');
const soundToggleBtn = document.getElementById('sound-toggle-btn');
const hiddenHeartsProgress = document.getElementById('hidden-hearts-progress');
const heartFoundPopup = document.getElementById('heart-found-popup');

// ============================================
// INITIALIZATION
// ============================================

function init() {
    createFloatingHearts();
    attachPasswordEventListeners();
    attachHiddenHeartsListener();
    passwordInput.focus();
    setupHiddenHearts();
}

function attachPasswordEventListeners() {
    unlockBtn.addEventListener('click', handleUnlock);
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUnlock();
        }
    });
    passwordInput.addEventListener('input', () => {
        clearErrorMessage();
    });
}

// ============================================
// AUDIO MANAGER
// ============================================

class AudioManager {
    constructor() {
        this.enabled = !localStorage.getItem('audioMuted');
        this.audioCache = {};
        this.audioPath = '/audio/';
    }

    toggle() {
        this.enabled = !this.enabled;
        if (this.enabled) {
            localStorage.removeItem('audioMuted');
        } else {
            localStorage.setItem('audioMuted', 'true');
        }
    }

    play(soundName) {
        if (!this.enabled) return;

        try {
            // Try to load and play audio
            const audioElement = new Audio(`${this.audioPath}${soundName}.mp3`);
            audioElement.volume = 0.5;
            audioElement.play().catch(() => {
                // Fail gracefully if audio file not found
            });
        } catch (e) {
            // Silently fail if audio system unavailable
        }
    }

    isEnabled() {
        return this.enabled;
    }
}

const audioManager = new AudioManager();
function playSound(name) {
    audioManager.play(name);
}

function attachSoundToggleListener() {
    const icon = document.getElementById('sound-toggle-btn');

    if (!icon) return;

    icon.textContent = audioManager.isEnabled() ? '🔊' : '🔇';

  icon.addEventListener('click', () => {
audioManager.toggle();
icon.textContent = audioManager.isEnabled() ? '🔊' : '🔇';
});
}
 // ============================================
// FLOATING HEARTS
// ============================================

function createFloatingHearts() {
    const heartCount = 9;
    const hearts = ['❤️', '💗', '💖', '💕', '💝'];

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.bottom = Math.random() * 20 + '%';
        heartsContainer.appendChild(heart);
    }
}

// ============================================
// HIDDEN HEARTS SYSTEM
// ============================================

function setupHiddenHearts() {
    updateHeartsDisplay();
}

function attachHiddenHeartsListener() {
    document.addEventListener('contextmenu', (e) => {
        if (Math.random() > 0.85) {
            collectHeart();
        }
    });
    
    document.addEventListener('click', (e) => {
        if (state.collectedHearts < 5 && Math.random() > 0.95) {
            collectHeart();
        }
    });
}

function collectHeart() {
    if (state.collectedHearts >= 5) return;
    
    state.collectedHearts++;
    playSound('achievement');
    updateHeartsDisplay();
    showHeartFoundPopup();
    createConfetti(50);
    
    if (state.collectedHearts === 5) {
        setTimeout(() => {
            alert('🔓 SECRET FILE UNLOCKED - All hidden hearts collected!');
        }, 500);
    }
}

function updateHeartsDisplay() {
    document.getElementById('hearts-count').textContent = state.collectedHearts;
}

function showHeartFoundPopup() {
    const message = HIDDEN_HEART_MESSAGES[state.collectedHearts - 1];
    document.getElementById('heart-message').textContent = message;
    heartFoundPopup.style.display = 'block';
    
    setTimeout(() => {
        heartFoundPopup.style.display = 'none';
    }, 3000);
}

// ============================================
// PASSWORD VALIDATION
// ============================================

function handleUnlock() {
    const inputValue = passwordInput.value.toUpperCase();

    if (inputValue === CONFIG.PASSWORD) {
        handleCorrectPassword();
    } else if (inputValue.length > 0) {
        handleWrongPassword();
    } else {
        showErrorMessage('Please enter a password.');
    }
}

function handleWrongPassword() {
    const randomMessage = CONFIG.WRONG_PASSWORDS[
        Math.floor(Math.random() * CONFIG.WRONG_PASSWORDS.length)
    ];
    showErrorMessage(randomMessage);
    shakeCard();
    passwordInput.value = '';
    passwordInput.focus();
    playSound('click');
}

function handleCorrectPassword() {
    passwordInput.disabled = true;
    unlockBtn.disabled = true;
    playSound('unlock');
    createConfetti(100);

    setTimeout(() => {
        passwordScreen.classList.add('hide');
        transitionToQuiz();
    }, 300);
}

function showErrorMessage(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
}

function clearErrorMessage() {
    errorMessage.textContent = '';
    errorMessage.classList.remove('show');
}

function shakeCard() {
    const card = document.querySelector('.glass-card');
    card.style.animation = 'none';
    setTimeout(() => {
        card.style.animation = '';
    }, 10);
}

// ============================================
// QUIZ SYSTEM
// ============================================

function transitionToQuiz() {
    setTimeout(() => {
        quizScreen.classList.add('active');
        state.currentQuestion = 0;
        state.quizScore = 0;
        state.selectedAnswer = null;
        state.hasAnswered = false;
        loadQuestion();
    }, 600);
}

function loadQuestion() {
    const question = QUIZ_QUESTIONS[state.currentQuestion];
    const questionNumber = state.currentQuestion + 1;

    document.getElementById('current-question').textContent = questionNumber;
    document.getElementById('quiz-score').textContent = state.quizScore;
    const progressPercent = (questionNumber / QUIZ_QUESTIONS.length) * 100;
    document.getElementById('progress-fill').style.width = progressPercent + '%';

    document.getElementById('question-text').textContent = question.question;

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const card = document.createElement('div');
        card.className = 'option-card';
        card.textContent = option;
        card.dataset.index = index;
        card.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(card);
    });

    state.selectedAnswer = null;
    state.hasAnswered = false;
    document.getElementById('quiz-continue-btn').style.display = 'none';
}

function selectAnswer(index) {
    if (state.hasAnswered) return;

    state.hasAnswered = true;
    state.selectedAnswer = index;

    const question = QUIZ_QUESTIONS[state.currentQuestion];
    const correctIndex = question.correct;
    const optionCards = document.querySelectorAll('.option-card');

    optionCards.forEach((card, i) => {
        card.classList.add('disabled');
        if (i === correctIndex) {
            card.classList.add('correct');
            playSound('success');
        } else if (i === index && index !== correctIndex) {
            card.classList.add('incorrect');
        }
    });

    if (index === correctIndex) {
        state.quizScore++;
    }

    document.getElementById('quiz-score').textContent = state.quizScore;

    setTimeout(() => {
        if (state.currentQuestion < QUIZ_QUESTIONS.length - 1) {
            document.getElementById('quiz-continue-btn').style.display = 'block';
            document.getElementById('quiz-continue-btn').textContent = 'Next Question';
            document.getElementById('quiz-continue-btn').addEventListener('click', nextQuestion, { once: true });
        } else {
            document.getElementById('quiz-continue-btn').style.display = 'block';
            document.getElementById('quiz-continue-btn').textContent = 'See Achievement';
            document.getElementById('quiz-continue-btn').addEventListener('click', transitionToAchievement, { once: true });
        }
    }, 800);
}

function nextQuestion() {
    state.currentQuestion++;
    loadQuestion();
}

// ============================================
// ACHIEVEMENT SCREENS
// ============================================

function transitionToAchievement() {
    quizScreen.classList.remove('active');
    
    setTimeout(() => {
        achievementScreen.classList.add('active');
        document.getElementById('final-score').textContent = state.quizScore + '/5';
        playSound('achievement');
        createConfetti(100);

        const continueBtn = document.getElementById('achievement-continue');
        continueBtn.addEventListener('click', transitionToAchievementCenter, { once: true });
    }, 600);
}

function transitionToAchievementCenter() {
    achievementScreen.classList.remove('active');
    
    setTimeout(() => {
        achievementCenterScreen.classList.add('active');
        state.achievementIndex = 0;
        displayCurrentAchievement();
    }, 600);
}

function displayCurrentAchievement() {
    if (state.achievementIndex >= ACHIEVEMENTS.length) {
        finishAchievements();
        return;
    }

    const achievement = ACHIEVEMENTS[state.achievementIndex];
    const achievementCard = document.getElementById('current-achievement');
    
    achievementCard.innerHTML = `
        <div class="achievement-icon">${achievement.icon}</div>
        <div class="achievement-name">${achievement.name}</div>
        <div class="achievement-description">${achievement.description}</div>
        ${achievement.details ? `<div class="achievement-details">${achievement.details}</div>` : ''}
    `;

    playSound('achievement');
    createConfetti(80);

    const nextBtn = document.getElementById('next-achievement-btn');
    const completeBtn = document.getElementById('achievements-complete-btn');
    
    if (state.achievementIndex < ACHIEVEMENTS.length - 1) {
        nextBtn.style.display = 'block';
        completeBtn.style.display = 'none';
        nextBtn.onclick = () => {
            state.achievementIndex++;
            displayCurrentAchievement();
        };
    } else {
        nextBtn.style.display = 'none';
        completeBtn.style.display = 'block';
        completeBtn.onclick = finishAchievements;
    }
}

function finishAchievements() {
    achievementCenterScreen.classList.remove('active');
    
    setTimeout(() => {
        transitionToArchive();
    }, 600);
}

// ============================================
// ARCHIVE SCREEN
// ============================================

function transitionToArchive() {
    archiveScreen.classList.add('active');
    playSound('lottery');
    animateArchiveScan();
}

function animateArchiveScan() {
    const progressFill = document.getElementById('archive-progress-fill');
    let progress = 0;

    const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress > 100) progress = 100;
        progressFill.style.width = progress + '%';

        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                document.getElementById('archive-scan').style.display = 'none';
                document.getElementById('archive-progress').style.display = 'none';
                document.getElementById('archive-results').style.display = 'block';
                
                setTimeout(() => {
                    archiveScreen.classList.remove('active');
                    transitionToExpiredAlert();
                }, 3000);
            }, 800);
        }
    }, 300);
}

// ============================================
// EXPIRED DOCUMENT ALERT
// ============================================

function transitionToExpiredAlert() {
    setTimeout(() => {
        expiredAlertScreen.classList.add('active');
        playSound('click');

        const openBtn = document.getElementById('open-document-btn');
        openBtn.addEventListener('click', transitionToSubscription, { once: true });
    }, 600);
}

// ============================================
// SUBSCRIPTION SCREEN
// ============================================

function transitionToSubscription() {
    expiredAlertScreen.classList.remove('active');
    
    setTimeout(() => {
        subscriptionScreen.classList.add('active');
        setSignDate();

        const renewBtn = document.getElementById('renew-subscription-btn');
        renewBtn.addEventListener('click', handleSubscriptionRenewal, { once: true });
    }, 600);
}

function setSignDate() {
    const year = new Date().getFullYear();
    document.getElementById('sign-date').textContent = year;
}

function handleSubscriptionRenewal() {
    subscriptionScreen.classList.remove('active');
    playSound('success');
    
    setTimeout(() => {
        renewalSuccessScreen.classList.add('active');
        createConfetti(150);
        playSound('achievement');

        setTimeout(() => {
            renewalSuccessScreen.classList.remove('active');
            transitionToFate();
        }, 3000);
    }, 600);
}

// ============================================
// CHOOSE YOUR FATE SCREEN
// ============================================

function transitionToFate() {
    setTimeout(() => {
        fateScreen.classList.add('active');
        state.scenarioIndex = 0;
        displayScenario();
    }, 600);
}

function displayScenario() {
    if (state.scenarioIndex >= SCENARIOS.length) {
        finishScenarios();
        return;
    }

    const scenario = SCENARIOS[state.scenarioIndex];
    document.getElementById('scenario-question').textContent = scenario.question;
    
    const optionsContainer = document.getElementById('scenario-options');
    optionsContainer.innerHTML = '';

    scenario.options.forEach((option) => {
        const btn = document.createElement('div');
        btn.className = 'scenario-option';
        btn.textContent = option;
        btn.addEventListener('click', () => handleScenarioChoice(scenario.result));
        optionsContainer.appendChild(btn);
    });

    document.getElementById('scenario-box').style.display = 'block';
    document.getElementById('scenario-result').style.display = 'none';
}

function handleScenarioChoice(result) {
    document.getElementById('scenario-box').style.display = 'none';
    document.getElementById('scenario-result').style.display = 'block';
    document.getElementById('result-text').textContent = result;

    const nextBtn = document.getElementById('next-scenario-btn');
    nextBtn.onclick = () => {
        state.scenarioIndex++;
        displayScenario();
    };
}

function finishScenarios() {
    fateScreen.classList.remove('active');
    
    setTimeout(() => {
        transitionToRewardScreen();
    }, 600);
}

// ============================================
// REWARD GENERATOR SCREEN
// ============================================

function transitionToRewardScreen() {
    setTimeout(() => {
        rewardScreen.classList.add('active');
        const spinBtn = document.getElementById('spin-btn');
        spinBtn.addEventListener('click', spinRewardWheel, { once: true });
    }, 600);
}

function spinRewardWheel() {
    const wheel = document.querySelector('.spinner-wheel');
    const spinBtn = document.getElementById('spin-btn');
    const rewardDisplay = document.getElementById('reward-display');
    
    spinBtn.disabled = true;
    playSound('lottery');
    
    const randomSpins = Math.floor(Math.random() * 5) + 5;
    const randomDegree = Math.random() * 360;
    const totalRotation = randomSpins * 360 + randomDegree;
    
    wheel.style.animation = 'none';
    wheel.offsetHeight;
    wheel.style.animation = `wheel-spin ${2 + randomSpins * 0.2}s ease-out`;
    
    setTimeout(() => {
        const selectedIndex = Math.floor(randomDegree / 60) % REWARDS.length;
        const reward = REWARDS[selectedIndex];
        
        rewardDisplay.textContent = reward;
        playSound('success');
        createConfetti(100);
        
        setTimeout(() => {
            rewardScreen.classList.remove('active');
            transitionToEncryptedAlert();
        }, 2000);
    }, 2000 + randomSpins * 200);
}

// ============================================
// ENCRYPTED FILE ALERT
// ============================================

function transitionToEncryptedAlert() {
    setTimeout(() => {
        encryptedAlertScreen.classList.add('active');
        playSound('click');
        animateDecryption();
    }, 600);
}

function animateDecryption() {
    const progressFill = document.getElementById('decryption-progress-fill');
    let progress = 0;

    const interval = setInterval(() => {
        progress += Math.random() * 25;
        if (progress > 100) progress = 100;
        progressFill.style.width = progress + '%';

        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                document.getElementById('decryption-progress').style.display = 'none';
                document.getElementById('access-granted').style.display = 'block';

                const openEnvelopeBtn = document.getElementById('open-envelope-btn');
                openEnvelopeBtn.addEventListener('click', transitionToLetter, { once: true });
            }, 500);
        }
    }, 200);
}

// ============================================
// LETTER SCREEN
// ============================================

function transitionToLetter() {
    encryptedAlertScreen.classList.remove('active');

    setTimeout(() => {
        letterScreen.classList.add('active');
        playSound('envelope');
        const continueBtn = document.getElementById('letter-continue');
        continueBtn.addEventListener('click', transitionToCelebration, { once: true });
    }, 600);
}

// ============================================
// CELEBRATION SCREEN
// ============================================

function transitionToCelebration() {
    letterScreen.classList.remove('active');

    setTimeout(() => {
        celebrationScreen.classList.add('active');
        createMassiveConfetti();
        playSound('confetti');

        const restartBtn = document.getElementById('restart-btn');
        restartBtn.addEventListener('click', restartExperience, { once: true });
    }, 600);
}

// ============================================
// CONFETTI EFFECTS
// ============================================

function createConfetti(count = 100) {
    const colors = [
        '#ff6b9d',
        '#a8e6cf',
        '#ffd3b6',
        '#ff8fab',
        '#c8e6e6'
    ];

    for (let i = 0; i < count; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece active';
        piece.textContent = Math.random() > 0.5 ? '❤️' : '✨';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.top = '-20px';
        piece.style.fontSize = Math.random() * 1.5 + 1 + 'rem';
        piece.style.color = colors[Math.floor(Math.random() * colors.length)];
        piece.style.opacity = Math.random() * 0.5 + 0.5;
        piece.style.animation = `confetti-fall ${Math.random() * 1.5 + 2.5}s ease-in forwards`;
        piece.style.animationDelay = Math.random() * 0.2 + 's';
        piece.style.transform = `translateX(${(Math.random() - 0.5) * 500}px) rotateZ(${Math.random() * 360}deg)`;

        confettiContainer.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 3000);
    }
}

function createMassiveConfetti() {
    const confettiCount = 300;
    const colors = [
        '#ff6b9d',
        '#a8e6cf',
        '#ffd3b6',
        '#ff8fab',
        '#c8e6e6'
    ];

    for (let i = 0; i < confettiCount; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece active';
        piece.textContent = Math.random() > 0.6 ? '❤️' : (Math.random() > 0.5 ? '✨' : '🎉');
        piece.style.left = Math.random() * 100 + '%';
        piece.style.top = Math.random() * 50 + '%';
        piece.style.fontSize = Math.random() * 2 + 1.5 + 'rem';
        piece.style.color = colors[Math.floor(Math.random() * colors.length)];
        piece.style.opacity = Math.random() * 0.6 + 0.4;
        piece.style.animation = `confetti-fall ${Math.random() * 2 + 3}s ease-in forwards`;
        piece.style.animationDelay = Math.random() * 0.3 + 's';
        piece.style.transform = `translateX(${(Math.random() - 0.5) * 800}px) rotateZ(${Math.random() * 720}deg)`;

        confettiContainer.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);
    }
}

// ============================================
// RESTART EXPERIENCE
// ============================================

function restartExperience() {
    celebrationScreen.classList.remove('active');
    showSavingAnimation();
}

function showSavingAnimation() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 3000;
        backdrop-filter: blur(10px);
    `;

    overlay.innerHTML = `
        <p style="color: white; font-size: 1.3rem; margin-bottom: 30px;">Saving today's memories...</p>
        <div style="
            width: 300px;
            height: 8px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 10px;
            overflow: hidden;
            margin-bottom: 30px;
        ">
            <div id="save-progress" style="
                width: 0%;
                height: 100%;
                background: linear-gradient(90deg, #ff6b9d, #a8e6cf);
                border-radius: 10px;
                transition: width 0.1s ease;
            "></div>
        </div>
        <p id="save-text" style="color: rgba(255, 255, 255, 0.6);">0%</p>
    `;

    document.body.appendChild(overlay);
    playSound('success');

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;

        document.getElementById('save-progress').style.width = progress + '%';
        document.getElementById('save-text').textContent = Math.floor(progress) + '%';

        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                overlay.innerHTML = `
                    <p style="color: #a8e6cf; font-size: 1.5rem; font-weight: 700;">Completed.</p>
                    <p style="color: rgba(255, 255, 255, 0.6); font-size: 1.1rem; margin-top: 20px;">See you next year ❤️</p>
                `;

                setTimeout(() => {
                    overlay.remove();
                    resetExperience();
                }, 2000);
            }, 500);
        }
    }, 150);
}

function resetExperience() {
    state.quizScore = 0;
    state.currentQuestion = 0;
    state.selectedAnswer = null;
    state.hasAnswered = false;
    state.achievementIndex = 0;
    state.scenarioIndex = 0;

    confettiContainer.innerHTML = '';

    passwordScreen.classList.remove('hide');
    quizScreen.classList.remove('active');
    achievementScreen.classList.remove('active');
    achievementCenterScreen.classList.remove('active');
    archiveScreen.classList.remove('active');
    expiredAlertScreen.classList.remove('active');
    subscriptionScreen.classList.remove('active');
    renewalSuccessScreen.classList.remove('active');
    fateScreen.classList.remove('active');
    rewardScreen.classList.remove('active');
    encryptedAlertScreen.classList.remove('active');
    timelineScreen.classList.remove('active');
    letterScreen.classList.remove('active');
    celebrationScreen.classList.remove('active');

    passwordInput.value = '';
    passwordInput.disabled = false;
    unlockBtn.disabled = false;
    passwordInput.focus();

    clearErrorMessage();
}

// ============================================
// ENTRY POINT
// ============================================

document.addEventListener('DOMContentLoaded', init);
