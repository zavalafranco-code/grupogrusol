// Variables globales
let currentSong = 0;
let isPlaying = false;
let currentSection = 'inicio';
let onlineCount = 247;




// Lista de canciones
const songs = ["song1.mp3", "song2.mp3", "song3.mp3"];
let currentSongIndex = 0;


// Lista de canciones (simulada)
const playlist = [
    {
        title: "Electric Dreams",
        artist: "ROCKSTAR",
        duration: "3:45",
        cover: "R1.jpg"
    },
    {
        title: "Night Rider",
        artist: "ROCKSTAR", 
        duration: "4:12",
        cover: "R3.jpg"
    },
    {
        title: "Thunder Road",
        artist: "ROCKSTAR",
        duration: "3:38",
        cover: "R2.jpg"
    }
];

// Inicialización del sitio
document.addEventListener('DOMContentLoaded', function() {
    // Loader animation
    setTimeout(() => {
        document.getElementById('loader').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loader').style.display = 'none';
        }, 500);
    }, 3000);

    // Inicializar navegación
    initNavigation();
    
    // Inicializar reproductores
    initMusicPlayer();
    
    // Inicializar galería
    initGallery();
    
    // Inicializar formularios
    initForms();
    
    // Inicializar efectos
    initEffects();
    
    // Actualizar contador online
    updateOnlineCounter();
    
    // Inicializar countdown del concurso
    initContestCountdown();
    
    // Mobile menu
    initMobileMenu();
    
    console.log('🎸 ROCKSTAR Website Loaded Successfully!');
});

// Sistema de navegación
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            showSection(targetId);
            
            // Actualizar clase activa en navegación
            navLinks.forEach(nl => nl.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Efectos especiales por sección
        if (sectionId === 'musica') {
            animateEqualizer();
        }
    }
}



// Referencias a los elementos
const audio = document.getElementById('audio');
const audioSource = document.getElementById('audioSource');
const songNameElement = document.getElementById('songName').querySelector('span');
const playPauseButton = document.getElementById('playPause');
const stopButton = document.getElementById('stop');
const nextSongButton = document.getElementById('nextSong');
const previousSongButton = document.getElementById('previousSong');
const shareButton = document.getElementById('share');



  // Cambiar la canción actual
 function changeSong() {
     audioSource.src = songs[currentSongIndex];
     songNameElement.textContent = songs[currentSongIndex];
     
      const song = playlist[currentSongIndex];
    const albumCover = document.querySelector('.album-cover');
    const songTitle = document.querySelector('.song-title');
    const songArtist = document.querySelector('.song-artist');
    const totalTime = document.querySelector('.total-time');
    
    if (albumCover && songTitle && songArtist && totalTime) {
        albumCover.src = song.cover;
        songTitle.textContent = song.title;
        songArtist.textContent = song.artist;
        totalTime.textContent = song.duration;
    }



     audio.load();
 }






 // Función para reproducir o pausar
 function togglePlayPause() {
     if (audio.paused) {
         audio.play();
         playPauseButton.textContent = "❚❚ Pausar";
     } else {
         audio.pause();
         playPauseButton.textContent = "▶ Reproducir";
     }
 }

 // Función para detener la música
 function stopMusic() {
     audio.pause();
     audio.currentTime = 0;
     playPauseButton.textContent = "▶ Reproducir";
 }

 // Función para ir a la siguiente canción
 function nextSong() {
     currentSongIndex = (currentSongIndex + 1) % songs.length;
     changeSong();
     audio.play();
     playPauseButton.textContent = "❚❚ Pausar";
 }

 // Función para ir a la canción anterior
 function previousSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    changeSong();
    audio.play();
     playPauseButton.textContent = "❚❚ Pausar";
 }

// Función para compartir la canción actual
 function shareSong() {
     const currentSong = songs[currentSongIndex];
     const shareMessage = `Estoy escuchando "${currentSong}" en mi reproductor de música.`;
     alert(shareMessage);
 }

 // Eventos de los botones
 playPauseButton.addEventListener('click', togglePlayPause);
 stopButton.addEventListener('click', stopMusic);
 nextSongButton.addEventListener('click', nextSong);
 previousSongButton.addEventListener('click', previousSong);
 shareButton.addEventListener('click', shareSong);

// Inicializar la primera canción
changeSong();



// // Reproductor de música
// function initMusicPlayer() {
//     updateCurrentSong();
//     simulatePlayback();
// }

// function updateCurrentSong() {
//     const song = playlist[currentSong];
//     const albumCover = document.querySelector('.album-cover');
//     const songTitle = document.querySelector('.song-title');
//     const songArtist = document.querySelector('.song-artist');
//     const totalTime = document.querySelector('.total-time');
    
//     if (albumCover && songTitle && songArtist && totalTime) {
//         albumCover.src = song.cover;
//         songTitle.textContent = song.title;
//         songArtist.textContent = song.artist;
//         totalTime.textContent = song.duration;
//     }
// }

// function togglePlay() {
//     const playBtn = document.getElementById('playBtn');
//     const equalizer = document.querySelectorAll('.equalizer .bar');
    
//     isPlaying = !isPlaying;
    
//     if (isPlaying) {
//         playBtn.textContent = '⏸';
//         playBtn.classList.add('playing');
//         equalizer.forEach(bar => bar.style.animationPlayState = 'running');
//         animateEqualizer();
//     } else {
//         playBtn.textContent = '▶';
//         playBtn.classList.remove('playing');
//         equalizer.forEach(bar => bar.style.animationPlayState = 'paused');
//     }
// }

// function nextSong() {
//     currentSong = (currentSong + 1) % playlist.length;
//     updateCurrentSong();
//     if (isPlaying) {
//         // Reiniciar progreso
//         document.getElementById('progress').style.width = '0%';
//         simulatePlayback();
//     }
// }

// function previousSong() {
//     currentSong = currentSong === 0 ? playlist.length - 1 : currentSong - 1;
//     updateCurrentSong();
//     if (isPlaying) {
//         document.getElementById('progress').style.width = '0%';
//         simulatePlayback();
//     }
// }

function playSong(index) {
    currentSong = index;
    updateCurrentSong();
    if (!isPlaying) {
        togglePlay();
    }
    document.getElementById('progress').style.width = '0%';
    simulatePlayback();
}

function simulatePlayback() {
    if (!isPlaying) return;
    
    const progress = document.getElementById('progress');
    const currentTimeElement = document.querySelector('.current-time');
    let progressPercent = 0;
    
    const interval = setInterval(() => {
        if (!isPlaying) {
            clearInterval(interval);
            return;
        }
        
        progressPercent += 0.5;
        progress.style.width = progressPercent + '%';
        
        // Actualizar tiempo actual (simulado)
        const totalSeconds = 225; // 3:45 en segundos
        const currentSeconds = Math.floor((progressPercent / 100) * totalSeconds);
        const minutes = Math.floor(currentSeconds / 60);
        const seconds = currentSeconds % 60;
        currentTimeElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        if (progressPercent >= 100) {
            clearInterval(interval);
            nextSong();
        }
    }, 100);
}

function animateEqualizer() {
    const bars = document.querySelectorAll('.equalizer .bar');
    bars.forEach(bar => {
        bar.style.animation = 'none';
        setTimeout(() => {
            bar.style.animation = 'equalizer 1.5s ease infinite';
        }, 10);
    });
}

function playFeaturedSong() {
    showSection('musica');
    setTimeout(() => {
        if (!isPlaying) {
            togglePlay();
        }
    }, 500);
}

// Sistema de galería
function initGallery() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Actualizar botones activos
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filtrar elementos
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

function openLightbox(element) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    const img = element.querySelector('img');
    const overlay = element.querySelector('.gallery-overlay span');
    
    lightboxImg.src = img.src;
    lightboxCaption.textContent = overlay ? overlay.textContent : '';
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Funcionalidad de videos
function playVideo() {
    alert('🎬 Reproduciendo: Electric Dreams - Official Video\n\nEn una implementación real, aquí se abriría el reproductor de video o se redirige a YouTube/Vimeo.');
}

// Message Board
function postMessage() {
    const authorInput = document.getElementById('messageAuthor');
    const textInput = document.getElementById('messageText');
    const messagesContainer = document.getElementById('messagesContainer');
    
    if (!authorInput.value.trim() || !textInput.value.trim()) {
        alert('⚠️ Por favor, completa todos los campos');
        return;
    }
    
    const messageHTML = `
        <div class="message-item" style="opacity: 0; transform: translateY(20px);">
            <div class="message-header">
                <strong class="message-author">${escapeHtml(authorInput.value)}</strong>
                <span class="message-time">Ahora mismo</span>
            </div>
            <div class="message-content">${escapeHtml(textInput.value)}</div>
        </div>
    `;
    
    messagesContainer.insertAdjacentHTML('afterbegin', messageHTML);
    
    // Animar entrada del nuevo mensaje
    const newMessage = messagesContainer.firstElementChild;
    setTimeout(() => {
        newMessage.style.opacity = '1';
        newMessage.style.transform = 'translateY(0)';
    }, 100);
    
    // Limpiar formulario
    authorInput.value = '';
    textInput.value = '';
    
    // Feedback visual
    showNotification('✅ ¡Mensaje enviado correctamente!');
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Concursos
function initContestCountdown() {
    updateContestTimer();
    setInterval(updateContestTimer, 60000); // Actualizar cada minuto
}

function updateContestTimer() {
    // Fecha objetivo (15 días desde ahora para demo)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 15);
    targetDate.setHours(23, 59, 59, 999);
    
    const now = new Date();
    const difference = targetDate - now;
    
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    
    if (daysElement && hoursElement && minutesElement) {
        daysElement.textContent = days.toString().padStart(2, '0');
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
    }
}

function submitContest() {
    const inputs = document.querySelectorAll('.contest-input');
    const email = inputs[0].value.trim();
    const name = inputs[1].value.trim();
    
    if (!email || !name) {
        alert('⚠️ Por favor, completa todos los campos');
        return;
    }
    
    if (!validateEmail(email)) {
        alert('⚠️ Por favor, ingresa un email válido');
        return;
    }
    
    // Simular envío
    showNotification('🏆 ¡Participación registrada! Te hemos enviado un email de confirmación.');
    
    // Limpiar campos
    inputs.forEach(input => input.value = '');
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Formularios
function initForms() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const formInputs = e.target.querySelectorAll('input, textarea');
    
    // Validar campos requeridos
    let isValid = true;
    formInputs.forEach(input => {
        if (input.required && !input.value.trim()) {
            input.style.borderColor = 'var(--red)';
            isValid = false;
        } else {
            input.style.borderColor = 'var(--silver)';
        }
    });
    
    if (!isValid) {
        showNotification('⚠️ Por favor, completa todos los campos requeridos');
        return;
    }
    
    // Simular envío
    showNotification('✅ ¡Mensaje enviado! Te contactaremos pronto.');
    
    // Limpiar formulario
    e.target.reset();
}

// Efectos generales
function initEffects() {
    // Contador online fluctuante
    setInterval(() => {
        const variation = Math.floor(Math.random() * 10) - 5;
        onlineCount += variation;
        onlineCount = Math.max(200, Math.min(300, onlineCount));
        
        const counter = document.getElementById('onlineCount');
        if (counter) {
            counter.textContent = onlineCount;
        }
    }, 30000);
    
    // Efectos parallax simples en scroll
    window.addEventListener('scroll', handleScrollEffects);
}

function handleScrollEffects() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg && currentSection === 'inicio') {
        heroBg.style.transform = `translateY(${rate}px)`;
    }
}

function updateOnlineCounter() {
    const counter = document.getElementById('onlineCount');
    if (counter) {
        // Simular fluctuación de usuarios online
        setInterval(() => {
            const variation = Math.floor(Math.random() * 20) - 10;
            onlineCount = Math.max(180, Math.min(320, onlineCount + variation));
            counter.textContent = onlineCount;
        }, 15000);
    }
}

// Mobile Menu
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const nav = document.getElementById('nav');
    
    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', () => {
            nav.classList.toggle('mobile-active');
            mobileToggle.classList.toggle('active');
        });
        
        // Cerrar menú al hacer click en un enlace
        const navLinks = nav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('mobile-active');
                mobileToggle.classList.remove('active');
            });
        });
    }
}

// Sistema de notificaciones
function showNotification(message) {
    // Crear notificación
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            ${message}
            <button onclick="this.parentElement.parentElement.remove()" class="notification-close">&times;</button>
        </div>
    `;
    
    // Estilos inline para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(45deg, #FFD700, #FFA500);
        color: black;
        padding: 20px;
        border-radius: 10px;
        border: 2px solid #FFD700;
        box-shadow: 0 0 20px rgba(255, 215, 0, 0.6);
        z-index: 10001;
        max-width: 300px;
        animation: slideInRight 0.5s ease;
        font-weight: bold;
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove después de 5 segundos
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }
    }, 5000);
}

// Añadir estilos CSS para las animaciones de notificación
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .notification-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
    }
    
    .notification-close {
        background: none;
        border: none;
        font-size: 1.2rem;
        font-weight: bold;
        cursor: pointer;
        color: black;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .notification-close:hover {
        background: rgba(0,0,0,0.1);
        border-radius: 50%;
    }
    
    @media (max-width: 768px) {
        .nav.mobile-active {
            display: block !important;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(0, 0, 0, 0.95);
            backdrop-filter: blur(10px);
            border-top: 2px solid var(--gold);
        }
        
        .nav.mobile-active ul {
            flex-direction: column;
            padding: 20px;
            gap: 10px;
        }
        
        .mobile-menu-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .mobile-menu-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
`;
document.head.appendChild(notificationStyles);

// Funciones de utilidad
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Event listeners para lightbox
document.addEventListener('click', (e) => {
    if (e.target === document.getElementById('lightbox')) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// Mejorar la experiencia del usuario con smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Console easter egg
console.log(`
🎸 ROCKSTAR BAND WEBSITE 🎸
═══════════════════════════════════════
Desarrollado con HTML, CSS y JavaScript puro
Estilo retro inspirado en el Web Design Museum
═══════════════════════════════════════
✨ Funciones disponibles desde consola:
- showSection('sectionName'): Navegar a una sección
- togglePlay(): Controlar reproductor
- openLightbox(): Abrir galería
- showNotification('mensaje'): Mostrar notificación
═══════════════════════════════════════
¡El rock nunca muere! 🤘
`);

// Preload crítico de imágenes
function preloadCriticalImages() {
    const criticalImages = [
        'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
        'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg',
        'https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Ejecutar preload
preloadCriticalImages();