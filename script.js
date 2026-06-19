/* ============================================
   LOVE LETTER WEB APP - JAVASCRIPT
   ============================================ */

// CUSTOMIZE: Ganti text surat dengan surat cinta Anda di bawah
const LOVE_LETTER_TEXT = `Sayang,

Waktu berlalu begitu cepat sejak pertama kali kita bertemu. Setiap hari bersama kamu adalah hadiah istimewa, meski kita terpisah jarak.

Dari panggilan malam hingga momen-momen kecil, semua kenangan itu terpatri di hati saya. Kamu adalah alasan aku tersenyum setiap hari. Jarak hanya angka, karena cinta kita lebih kuat dari apapun.

Aku berjanji akan terus berjuang untuk kita, sampai akhirnya kita bisa bersama selamanya. Terima kasih sudah menjadi alasan terbaik hidupku.

Selamanya milikmu,`;

/* ============================================
   1. FLOATING HEARTS ANIMATION
   ============================================ */

function createFloatingHearts() {
    const heartsContainer = document.getElementById('heartsContainer');
    
    // CUSTOMIZE: Ubah angka di bawah jika ingin lebih banyak atau sedikit hearts
    const heartCount = 15;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '💕';
        
        // Random position
        const randomLeft = Math.random() * 100;
        const randomDelay = Math.random() * 3;
        const randomDuration = 8 + Math.random() * 4;
        
        heart.style.left = randomLeft + '%';
        heart.style.bottom = '-20px';
        heart.style.animationDelay = randomDelay + 's';
        heart.style.animationDuration = randomDuration + 's';
        
        heartsContainer.appendChild(heart);
    }
}

// Initialize floating hearts saat page load
window.addEventListener('load', createFloatingHearts);

/* ============================================
   2. MUSIC PLAYER
   ============================================ */

const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
let isMusicPlaying = false;

musicToggle.addEventListener('click', function() {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        musicToggle.classList.remove('playing');
        isMusicPlaying = false;
    } else {
        backgroundMusic.play().catch(err => {
            console.log('Musik tidak bisa diputar:', err);
            alert('Musik tidak bisa diputar. Pastikan file audio tersedia atau gunakan browser yang mendukung autoplay.');
        });
        musicToggle.classList.add('playing');
        isMusicPlaying = true;
    }
});

/* ============================================
   3. ENVELOPE & LOVE LETTER
   ============================================ */

const envelope = document.getElementById('envelope');
const letterContent = document.getElementById('letterContent');
const typewriterText = document.getElementById('typewriterText');
const letterPhoto = document.getElementById('letterPhoto');
let letterOpened = false;

async function playBackgroundMusic() {
    if (!isMusicPlaying) {
        backgroundMusic.muted = false;
        backgroundMusic.currentTime = 0;
        backgroundMusic.load();

        try {
            await backgroundMusic.play();
            isMusicPlaying = true;
            musicToggle.classList.add('playing');
        } catch (err) {
            console.log('Musik tidak bisa diputar:', err);
            alert('Musik tidak bisa diputar. Pastikan file audio tersedia atau gunakan browser yang mendukung pemutaran audio setelah klik.');
        }
    }
}

// Envelope click handler
envelope.addEventListener('click', function() {
    if (!letterOpened) {
        letterOpened = true;
        envelope.classList.add('opened');
        letterContent.style.display = 'block';
        letterContent.classList.add('active');  // Enable button clicks
        letterPhoto.classList.add('active');
        playBackgroundMusic();
        
        // Mulai typewriter effect setelah delay kecil
        setTimeout(() => {
            typewriterEffect(LOVE_LETTER_TEXT, typewriterText, 50);
        }, 400);
    }
});

/* ============================================
   4. TYPEWRITER EFFECT
   ============================================ */

function typewriterEffect(text, element, speed = 50) {
    element.textContent = '';
    let index = 0;
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

/* ============================================
   5. SCROLL NAVIGATION (Continue Button)
   ============================================ */

const continueBtn = document.getElementById('continueBtn');
const gallerySection = document.getElementById('gallerySection');

continueBtn.addEventListener('click', function() {
    gallerySection.scrollIntoView({ behavior: 'smooth' });
});

/* ============================================
   6. GALLERY LIGHTBOX
   ============================================ */

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.querySelector('.lightbox-close');
const galleryItems = document.querySelectorAll('.gallery-item');

// Open lightbox saat klik foto
galleryItems.forEach(item => {
    item.addEventListener('click', function() {
        const imageUrl = this.getAttribute('data-image');
        const caption = this.getAttribute('data-caption');
        
        lightboxImage.src = imageUrl;
        lightboxCaption.textContent = caption;
        lightbox.classList.add('active');
        
        // Disable scroll saat lightbox active
        document.body.style.overflow = 'hidden';
    });
});

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

lightboxClose.addEventListener('click', closeLightbox);

// Close lightbox saat click di luar gambar
lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Close lightbox dengan tombol ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});

/* ============================================
   7. INTERSECTION OBSERVER - Staggered Photo Animation
   ============================================ */

// Ketika gallery section masuk ke viewport, foto muncul one-by-one
const galleryGrid = document.getElementById('galleryGrid');

const observerOptions = {
    threshold: 0.2,  // Trigger saat 20% dari element terlihat
    rootMargin: '0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Gallery sudah visible, mulai animate photos
            const photos = entry.target.querySelectorAll('.gallery-item');
            photos.forEach((photo, index) => {
                setTimeout(() => {
                    photo.classList.remove('hidden');
                    photo.classList.add('visible');
                }, index * 150);  // 150ms delay antara setiap foto
            });
            
            // Stop observing setelah animation dimulai
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Start observing gallery grid
observer.observe(galleryGrid);

/* ============================================
   8. RESPONSIVE CHECK
   ============================================ */

// Adjust layout untuk mobile
function checkMobileView() {
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // Gunakan column single untuk tablet kecil
        document.documentElement.style.setProperty('--grid-cols', '1');
    } else {
        document.documentElement.style.setProperty('--grid-cols', '3');
    }
}

window.addEventListener('resize', checkMobileView);
window.addEventListener('load', checkMobileView);

/* ============================================
   9. SMOOTH SCROLL POLYFILL (untuk browser lama)
   ============================================ */

if (!('scrollBehavior' in document.documentElement.style)) {
    console.log('Smooth scroll tidak didukung, menggunakan polyfill');
}

/* ============================================
   10. PAGE LOAD EVENT
   ============================================ */

window.addEventListener('load', function() {
    console.log('💌 Anniversary Web App Loaded! Selamat menikmati 💕');
    console.log('Customize file audio di index.html line ~25 dengan musik favorit Anda');
    console.log('Customize surat cinta di script.js line ~16 (LOVE_LETTER_TEXT)');
});

// Prevent context menu pada gambar untuk smooth experience
galleryItems.forEach(item => {
    item.addEventListener('contextmenu', function(e) {
        // Optional: allow right-click jika mau, atau uncomment di bawah untuk disable
        // e.preventDefault();
    });
});
