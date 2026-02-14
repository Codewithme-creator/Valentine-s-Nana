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
        }, 50);
    };

    // Navigation Buttons
    document.getElementById('open-btn').addEventListener('click', () => {
        switchSection(1);
        setTimeout(() => {
            typeWriter(personalMessageContent, document.getElementById('personal-message'), () => {
                document.getElementById('next-btn').classList.remove('hidden');
                document.getElementById('next-btn').classList.add('active');
            });
        }, 1000);
    });

    document.getElementById('next-btn').addEventListener('click', () => {
        switchSection(2);
    });

    document.getElementById('yes-btn').addEventListener('click', () => {
        switchSection(3);
        startSuccessCelebration();
    });

    // Dodging "No" Button
    const noBtn = document.getElementById('no-btn');
    noBtn.addEventListener('mouseover', () => {
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
        
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
        noBtn.style.zIndex = '1000';
    });

    function switchSection(index) {
        document.getElementById(sections[currentSectionIndex]).classList.remove('active');
        currentSectionIndex = index;
        setTimeout(() => {
            document.getElementById(sections[currentSectionIndex]).classList.add('active');
        }, 500);
    }

    // Floating Hearts Background Overlay
    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.className = 'floating-heart';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.animationDuration = Math.random() * 3 + 3 + 's';
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 6000);
    }

    setInterval(createHeart, 300);

    function startSuccessCelebration() {
        // More intense heart particles
        for(let i=0; i<50; i++) {
            setTimeout(createHeart, i * 100);
        }
    }
});
