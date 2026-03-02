document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('nameInput');
    const greetBtn = document.getElementById('greetBtn');
    const greetingDisplay = document.getElementById('greetingDisplay');
    const animationContainer = document.getElementById('animation-container');

    greetBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        if (name) {
            greetingDisplay.innerHTML = `<span class="greeting-text">Hello ${name}!</span>`;
            triggerRandomAnimation();
        } else {
            greetingDisplay.innerHTML = `<span class="greeting-text" style="color: #ef4444;">Please enter your name</span>`;
        }
    });

    function triggerRandomAnimation() {
        clearAnimations();
        const animations = ['confetti', 'partyPopper', 'glowingBurst'];
        const randomChoice = animations[Math.floor(Math.random() * animations.length)];
        
        switch (randomChoice) {
            case 'confetti':
                runConfetti();
                break;
            case 'partyPopper':
                runPartyPopper();
                break;
            case 'glowingBurst':
                runGlowingBurst();
                break;
        }
    }

    function clearAnimations() {
        animationContainer.innerHTML = '';
        if (window.confettiInterval) clearInterval(window.confettiInterval);
        if (window.popperTimeout) clearTimeout(window.popperTimeout);
    }

    // --- Animation 1: Confetti ---
    function runConfetti() {
        const colors = ['#f43f5e', '#ec4899', '#d946ef', '#a855f7', '#8b5cf6', '#6366f1', '#3b82f6'];
        const particleCount = 100;

        for (let i = 0; i < particleCount; i++) {
            createConfettiPiece(colors);
        }
    }

    function createConfettiPiece(colors) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti-piece');
        
        const size = Math.random() * 10 + 5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        Object.assign(confetti.style, {
            position: 'absolute',
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: color,
            left: `${Math.random() * 100}vw`,
            top: `-20px`,
            borderRadius: '2px',
            opacity: Math.random(),
            transform: `rotate(${Math.random() * 360}deg)`,
            transition: `transform ${Math.random() * 3 + 2}s linear, top ${Math.random() * 3 + 2}s linear, opacity 2s ease-out`
        });

        animationContainer.appendChild(confetti);

        // Animate down
        setTimeout(() => {
            confetti.style.top = '110vh';
            confetti.style.transform = `rotate(${Math.random() * 720}deg) translateX(${Math.random() * 100 - 50}px)`;
            confetti.style.opacity = '0';
        }, 10);

        // Remove after animation
        setTimeout(() => confetti.remove(), 5000);
    }

    // --- Animation 2: Party Popper ---
    function runPartyPopper() {
        const side = Math.random() > 0.5 ? 'left' : 'right';
        const colors = ['#fbbf24', '#f59e0b', '#fb923c', '#f97316', '#ef4444'];
        
        for (let i = 0; i < 60; i++) {
            createPopperStreamer(side, colors);
        }
    }

    function createPopperStreamer(side, colors) {
        const streamer = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 8 + 4;
        
        Object.assign(streamer.style, {
            position: 'absolute',
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: color,
            bottom: '0',
            [side]: '0',
            borderRadius: '50%',
            transition: `all ${Math.random() * 1 + 0.5}s cubic-bezier(0.25, 1, 0.5, 1)`
        });

        animationContainer.appendChild(streamer);

        const targetX = side === 'left' ? Math.random() * 100 : -(Math.random() * 100);
        const targetY = -(Math.random() * 80 + 20);

        setTimeout(() => {
            streamer.style.transform = `translate(${targetX}vw, ${targetY}vh) scale(0)`;
            streamer.style.opacity = '0';
        }, 10);

        setTimeout(() => streamer.remove(), 1500);
    }

    // --- Animation 3: Glowing Burst ---
    function runGlowingBurst() {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const colors = ['#818cf8', '#6366f1', '#c084fc', '#e879f9'];

        for (let i = 0; i < 12; i++) {
            const burst = document.createElement('div');
            burst.classList.add('burst-particle');
            
            const angle = (i / 12) * Math.PI * 2;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            Object.assign(burst.style, {
                left: `${centerX}px`,
                top: `${centerY}px`,
                background: `linear-gradient(to top, transparent, ${color})`,
                transform: `translate(-50%, -50%) rotate(${angle}rad) translateY(-50px)`
            });

            animationContainer.appendChild(burst);
            
            setTimeout(() => burst.remove(), 800);
        }
    }
});
