// script.js
function openGift() {
    // ১. মিউজিক প্লে করা
    const music = document.getElementById('bdaySong');
    music.play();

    // ২. ইন্টারফেস পরিবর্তন
    document.getElementById('gift-overlay').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('gift-overlay').classList.add('hidden');
        document.getElementById('main-card').classList.remove('hidden');
        createButterflies(); // প্রজাপতি তৈরি
    }, 1000);
}

// প্রজাপতি তৈরি করার ফাংশন
function createButterflies() {
    const container = document.getElementById('butterflies');
    for (let i = 0; i < 15; i++) {
        const b = document.createElement('div');
        b.className = 'butterfly';
        
        // রেন্ডম পজিশন এবং টাইমিং
        b.style.left = Math.random() * 100 + 'vw';
        b.style.top = Math.random() * 100 + 'vh';
        b.style.animationDelay = Math.random() * 5 + 's';
        b.style.opacity = Math.random();
        
        container.appendChild(b);
    }
}