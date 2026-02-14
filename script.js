let player;

// YouTube IFrame API Initialization (Must be global)
window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player('player', {
        height: '0',
        width: '0',
        videoId: 'o_mF5H9f5hI', // Tamia - So Into You
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'modestbranding': 1,
            'loop': 1,
            'rel': 0
        }
    });
};

document.addEventListener('DOMContentLoaded', () => {
    const sections = ['rose-section', 'letter-section', 'question-section', 'success-section'];
    const personalMessageContent = "Dearest Nana,\n\nFrom the moment you entered my life, everything became brighter. You are my sunshine, my best friend, and my greatest inspiration. I wanted to make something special just for you because you deserve the world.\n\nToday, I have a very important question to ask...";

    let currentSectionIndex = 0;

    // Typewriter Effect Function
    const typeWriter = (text, element, callback) => {
        let i = 0;
        element.innerHTML = '';
        const cursor = document.createElement('span');
        cursor.className = 'cursor';
        element.appendChild(cursor);

        const typing = setInterval(() => {
            if (i < text.length) {
                if (text.charAt(i) === '\n') {
                    element.insertBefore(document.createElement('br'), cursor);
                } else {
                    element.insertBefore(document.createTextNode(text.charAt(i)), cursor);
                }
                i++;
            } else {
                clearInterval(typing);
                if (callback) callback();
            }
        }, 60);
    };

    // Section Switching Logic
    function switchSection(index) {
        const currentSection = document.getElementById(sections[currentSectionIndex]);
        const nextSection = document.getElementById(sections[index]);

        currentSection.classList.remove('active');
        setTimeout(() => {
            currentSection.style.display = 'none';
            nextSection.style.display = 'block';
            setTimeout(() => {
                nextSection.classList.add('active');
            }, 50);
        }, 500);

        currentSectionIndex = index;
    }

    // Navigation Buttons
    document.getElementById('open-btn').addEventListener('click', () => {
        switchSection(1);
        setTimeout(() => {
            typeWriter(personalMessageContent, document.getElementById('personal-message'), () => {
                const nextBtn = document.getElementById('next-btn');
                nextBtn.classList.remove('hidden');
                setTimeout(() => nextBtn.classList.add('active'), 100);
            });
        }, 1000);
    });

    document.getElementById('next-btn').addEventListener('click', () => {
        switchSection(2);
    });

    document.getElementById('yes-btn').addEventListener('click', () => {
        switchSection(3);
        if (player && player.playVideo) {
            player.playVideo();
        }
        startSuccessCelebration();
    });

    // Dodging "No" Button (Mouse & Touch)
    const noBtn = document.getElementById('no-btn');
    const dodge = () => {
        const margin = 50;
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - margin * 2) + margin;
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - margin * 2) + margin;

        noBtn.style.position = 'fixed';
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
        noBtn.style.zIndex = '1000';
    };

    noBtn.addEventListener('mouseover', dodge);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        dodge();
    });

    // Floating Hearts
    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.className = 'floating-heart';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.animationDuration = Math.random() * 3 + 3 + 's';
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 6000);
    }

    setInterval(createHeart, 300);

    function startSuccessCelebration() {
        for (let i = 0; i < 100; i++) {
            setTimeout(createHeart, i * 50);
        }
    }
});
