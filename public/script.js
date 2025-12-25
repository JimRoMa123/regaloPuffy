// ======================================
// REGALO NAVIDEÑO MÁGICO PARA PUFFY
// JavaScript avanzado con interactividad compleja
// ======================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('%c🎄✨ Feliz Navidad, Puffy! ✨🦉', 'font-size: 24px; color: #64b5f6; text-shadow: 0 0 15px #64b5f6; font-weight: bold;');
    console.log('%c🌟 Esta página fue creada con magia y amor 🌟', 'font-size: 16px; color: #ffd700; font-style: italic;');
    console.log('%cQue tengas una Navidad llena de magia, como las noches en Hogwarts 🏰', 'font-size: 14px; color: #fff;');
    console.log('%c💙 Descubre las letras secretas en los tesoros mágicos... 💙', 'font-size: 14px; color: #64b5f6; font-style: italic;');
    
    // Inicializar todos los sistemas mágicos
    initializeStars();
    initializeMagicalHover();
    initializeClickMagic();
    initializeAmbientEffects();
    initializeParallax();
    initializeCountdown();
    initializeMusicPlayer();
    initializeSpellButton();
    initializeLetterLock(); // Sistema de candado
    initializeInteractiveGallery();
});

// ======================================
// ESTRELLAS PARPADEANTES
// ======================================
function initializeStars() {
    const container = document.body;
    const numberOfStars = 100;
    
    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        const size = Math.random() * 3 + 1;
        star.className = 'star';
        star.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: white;
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: twinkle ${2 + Math.random() * 4}s infinite;
            box-shadow: 0 0 ${3 + Math.random() * 5}px rgba(255, 255, 255, 0.9);
            z-index: 1;
            pointer-events: none;
        `;
        container.appendChild(star);
    }
    
    if (!document.querySelector('#star-animation')) {
        const style = document.createElement('style');
        style.id = 'star-animation';
        style.textContent = `
            @keyframes twinkle {
                0%, 100% { 
                    opacity: 0.2; 
                    transform: scale(1); 
                }
                50% { 
                    opacity: 1; 
                    transform: scale(1.5); 
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ======================================
// HOVER MÁGICO MEJORADO
// ======================================
function initializeMagicalHover() {
    const magicElements = document.querySelectorAll('.magic-item, .letter, .hufflepuff-badge, .music-player');
    
    magicElements.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            createSparkles(x, y, 12);
        });
    });
}

// ======================================
// CHISPAS MÁGICAS MEJORADAS
// ======================================
function createSparkles(x, y, count = 8) {
    const colors = ['#64b5f6', '#ffd700', '#fff', '#ffb300', '#89cff0'];
    
    for (let i = 0; i < count; i++) {
        const sparkle = document.createElement('div');
        const angle = (Math.PI * 2 * i) / count;
        const velocity = 60 + Math.random() * 80;
        const size = 4 + Math.random() * 6;
        
        sparkle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${x}px;
            top: ${y}px;
            box-shadow: 0 0 15px currentColor;
        `;
        
        document.body.appendChild(sparkle);
        
        const deltaX = Math.cos(angle) * velocity;
        const deltaY = Math.sin(angle) * velocity;
        
        sparkle.animate([
            { 
                transform: 'translate(0, 0) scale(1) rotate(0deg)', 
                opacity: 1 
            },
            { 
                transform: `translate(${deltaX}px, ${deltaY}px) scale(0) rotate(360deg)`, 
                opacity: 0 
            }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        }).onfinish = () => sparkle.remove();
    }
}

// ======================================
// MAGIA AL HACER CLIC
// ======================================
function initializeClickMagic() {
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('button')) {
            return;
        }
        
        createSparkles(e.pageX, e.pageY, 16);
        createMagicCircle(e.pageX, e.pageY);
        createMagicRipple(e.pageX, e.pageY);
    });
}

// ======================================
// CÍRCULO MÁGICO EXPANSIVO
// ======================================
function createMagicCircle(x, y) {
    const circle = document.createElement('div');
    circle.style.cssText = `
        position: fixed;
        width: 30px;
        height: 30px;
        border: 3px solid #64b5f6;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${x - 15}px;
        top: ${y - 15}px;
        box-shadow: 0 0 30px #64b5f6, inset 0 0 20px #64b5f6;
    `;
    
    document.body.appendChild(circle);
    
    circle.animate([
        { 
            transform: 'scale(1) rotate(0deg)', 
            opacity: 1 
        },
        { 
            transform: 'scale(5) rotate(180deg)', 
            opacity: 0 
        }
    ], {
        duration: 800,
        easing: 'ease-out'
    }).onfinish = () => circle.remove();
}

// ======================================
// ONDAS MÁGICAS
// ======================================
function createMagicRipple(x, y) {
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: fixed;
                width: 20px;
                height: 20px;
                border: 2px solid #ffd700;
                border-radius: 50%;
                pointer-events: none;
                z-index: 9998;
                left: ${x - 10}px;
                top: ${y - 10}px;
            `;
            
            document.body.appendChild(ripple);
            
            ripple.animate([
                { 
                    transform: 'scale(1)', 
                    opacity: 0.8 
                },
                { 
                    transform: 'scale(6)', 
                    opacity: 0 
                }
            ], {
                duration: 1200,
                easing: 'ease-out'
            }).onfinish = () => ripple.remove();
        }, i * 200);
    }
}

// ======================================
// EFECTOS AMBIENTALES
// ======================================
function initializeAmbientEffects() {
    // Nieve interactiva al mover el mouse
    let mouseX = 0, mouseY = 0;
    let lastSnowTime = 0;
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.pageX;
        mouseY = e.pageY;
        
        const currentTime = Date.now();
        if (currentTime - lastSnowTime > 100 && Math.random() > 0.7) {
            createSnowflake(mouseX, mouseY);
            lastSnowTime = currentTime;
        }
    });
    
    // Generar notas musicales periódicamente
    setInterval(createFloatingNote, 3000);
    
    // Generar estrellas fugaces ocasionalmente
    setInterval(createShootingStar, 8000);
}

function createSnowflake(x, y) {
    const snowflake = document.createElement('div');
    snowflake.textContent = ['❅', '❆', '❄'][Math.floor(Math.random() * 3)];
    snowflake.style.cssText = `
        position: fixed;
        font-size: ${18 + Math.random() * 25}px;
        color: rgba(255, 255, 255, ${0.7 + Math.random() * 0.3});
        pointer-events: none;
        z-index: 9999;
        left: ${x}px;
        top: ${y}px;
        text-shadow: 0 0 15px rgba(255, 255, 255, 0.9);
    `;
    
    document.body.appendChild(snowflake);
    
    snowflake.animate([
        { 
            transform: 'translateY(0) rotate(0deg) scale(1)', 
            opacity: 1 
        },
        { 
            transform: `translateY(${150 + Math.random() * 150}px) rotate(${Math.random() * 360}deg) scale(0.5)`, 
            opacity: 0 
        }
    ], {
        duration: 2500 + Math.random() * 2000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    }).onfinish = () => snowflake.remove();
}

function createFloatingNote() {
    const notes = ['♪', '♫', '♬', '🎵', '🎶'];
    const note = document.createElement('div');
    note.textContent = notes[Math.floor(Math.random() * notes.length)];
    note.style.cssText = `
        position: fixed;
        font-size: ${25 + Math.random() * 35}px;
        color: rgba(255, 215, 0, ${0.5 + Math.random() * 0.5});
        pointer-events: none;
        z-index: 5;
        left: ${Math.random() * window.innerWidth}px;
        bottom: -50px;
        text-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
    `;
    
    document.body.appendChild(note);
    
    note.animate([
        { 
            transform: 'translateY(0) rotate(0deg) scale(1)', 
            opacity: 0.8 
        },
        { 
            transform: `translateY(-${window.innerHeight + 100}px) rotate(${360 + Math.random() * 360}deg) scale(1.5)`, 
            opacity: 0 
        }
    ], {
        duration: 8000 + Math.random() * 4000,
        easing: 'linear'
    }).onfinish = () => note.remove();
}

function createShootingStar() {
    if (Math.random() > 0.5) return;
    
    const star = document.createElement('div');
    star.style.cssText = `
        position: fixed;
        width: 3px;
        height: 3px;
        background: white;
        border-radius: 50%;
        pointer-events: none;
        z-index: 5;
        top: ${Math.random() * 30}%;
        left: ${80 + Math.random() * 20}%;
        box-shadow: 0 0 10px 2px rgba(255, 255, 255, 0.8),
                    0 0 20px 4px rgba(100, 181, 246, 0.6),
                    -150px 0 50px 20px rgba(255, 255, 255, 0.3);
    `;
    
    document.body.appendChild(star);
    
    star.animate([
        { 
            transform: 'translate(0, 0) scale(1)',
            opacity: 1
        },
        { 
            transform: 'translate(-800px, 400px) scale(0.5)',
            opacity: 0
        }
    ], {
        duration: 2000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    }).onfinish = () => star.remove();
}

// ======================================
// EFECTO PARALLAX
// ======================================
function initializeParallax() {
    let ticking = false;
    
    document.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                const scrolled = window.pageYOffset;
                
                // Mover búhos
                const owls = document.querySelectorAll('.owl');
                owls.forEach((owl, index) => {
                    const speed = 0.3 + (index * 0.15);
                    owl.style.transform = `translateY(${scrolled * speed}px)`;
                });
                
                // Mover luna
                const moon = document.querySelector('.moon-container');
                if (moon) {
                    moon.style.transform = `translateY(${scrolled * 0.5}px)`;
                }
                
                // Mover nubes
                const clouds = document.querySelectorAll('.cloud');
                clouds.forEach((cloud, index) => {
                    const speed = 0.2 + (index * 0.1);
                    cloud.style.transform = `translateY(${scrolled * speed}px)`;
                });
                
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ======================================
// CONTADOR REGRESIVO
// ======================================
function initializeCountdown() {
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (!hoursEl || !minutesEl || !secondsEl) return;
    
    function updateCountdown() {
        const now = new Date();
        const midnight = new Date();
        midnight.setHours(24, 0, 0, 0);
        
        const diff = midnight - now;
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        hoursEl.textContent = hours.toString().padStart(2, '0');
        minutesEl.textContent = minutes.toString().padStart(2, '0');
        secondsEl.textContent = seconds.toString().padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ======================================
// REPRODUCTOR DE MÚSICA INTERACTIVO
// Con melodías navideñas generadas
// ======================================
function initializeMusicPlayer() {
    const playBtn = document.querySelector('.play-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const volumeBtn = document.querySelector('.volume-btn');
    const volumeSlider = document.querySelector('.volume-slider');
    const volumeContainer = document.querySelector('.volume-slider-container');
    const vinyl = document.querySelector('.vinyl-record');
    const visualizerBars = document.querySelectorAll('.visualizer-bar');
    const playlistItems = document.querySelectorAll('.playlist-item');
    const nowPlaying = document.querySelector('.now-playing');
    const musicTitle = document.querySelector('.music-title');
    
    let isPlaying = false;
    let currentTrackIndex = 0;
    let audioContext = null;
    let masterGain = null;
    let currentMelodyInterval = null;
    let backgroundChords = [];
    
    const tracks = Array.from(playlistItems);
    
    // Melodías navideñas (frecuencias de notas)
    const melodies = {
        peaceful: {
            name: 'Noche de Paz Mágica',
            notes: [
                261.63, 293.66, 261.63, 220, // Do Re Do La
                261.63, 293.66, 261.63, 220, // Do Re Do La
                392, 392, 329.63, // Sol Sol Mi
                349.23, 349.23, 261.63, // Fa Fa Do
                293.66, 293.66, 349.23, 293.66, 261.63, 220, // Re Re Fa Re Do La
                293.66, 293.66, 349.23, 293.66, 261.63, 220 // Re Re Fa Re Do La
            ],
            chords: [261.63, 329.63, 392], // Do - Mi - Sol (acorde de Do mayor)
            tempo: 650,
            noteDuration: 1.3 // Las notas duran más para solaparse
        },
        mystical: {
            name: 'Vuelo de los Búhos',
            notes: [
                329.63, 349.23, 392, 440, // Mi Fa Sol La
                440, 392, 349.23, 329.63, // La Sol Fa Mi
                293.66, 329.63, 349.23, 392, // Re Mi Fa Sol
                392, 349.23, 329.63, 293.66, // Sol Fa Mi Re
                261.63, 293.66, 329.63, 349.23, // Do Re Mi Fa
                349.23, 329.63, 293.66, 261.63 // Fa Mi Re Do
            ],
            chords: [220, 277.18, 329.63], // La - Do# - Mi (acorde de La menor)
            tempo: 550,
            noteDuration: 1.2
        },
        winter: {
            name: 'Copos de Nieve',
            notes: [
                523.25, 493.88, 440, 392, // Do La Sol
                349.23, 392, 440, 493.88, // Fa Sol La Si
                523.25, 587.33, 659.25, 587.33, // Do Re Mi Re
                523.25, 493.88, 440, 392, // Do Si La Sol
                349.23, 329.63, 293.66, 261.63 // Fa Mi Re Do
            ],
            chords: [349.23, 440, 523.25], // Fa - La - Do (acorde de Fa mayor)
            tempo: 500,
            noteDuration: 1.3
        },
        warm: {
            name: 'Luces de Hufflepuff',
            notes: [
                261.63, 261.63, 293.66, 261.63, 349.23, 329.63, // Do Do Re Do Fa Mi
                261.63, 261.63, 293.66, 261.63, 392, 349.23, // Do Do Re Do Sol Fa
                261.63, 261.63, 523.25, 440, 349.23, 329.63, 293.66, // Do Do Do' La Fa Mi Re
                466.16, 466.16, 440, 349.23, 392, 349.23 // Sib Sib La Fa Sol Fa
            ],
            chords: [261.63, 329.63, 392], // Do - Mi - Sol (acorde de Do mayor)
            tempo: 450,
            noteDuration: 1.2
        }
    };
    
    let currentMood = 'peaceful';
    let currentNoteIndex = 0;
    
    // Botón Play/Pause
    if (playBtn) {
        playBtn.addEventListener('click', function() {
            if (!audioContext) {
                audioContext = new (window.AudioContext || window.webkitAudioContext)();
                masterGain = audioContext.createGain();
                masterGain.connect(audioContext.destination);
                masterGain.gain.value = volumeSlider ? volumeSlider.value / 100 : 0.5;
            }
            
            isPlaying = !isPlaying;
            
            if (isPlaying) {
                startMelody(currentMood);
                this.textContent = '⏸️';
                vinyl.style.animationPlayState = 'running';
                visualizerBars.forEach(bar => {
                    bar.style.animationPlayState = 'running';
                });
                nowPlaying.textContent = '♪ Reproduciendo...';
                createMusicBurst();
            } else {
                stopMelody();
                this.textContent = '▶️';
                vinyl.style.animationPlayState = 'paused';
                visualizerBars.forEach(bar => {
                    bar.style.animationPlayState = 'paused';
                });
                nowPlaying.textContent = 'En pausa...';
            }
        });
    }
    
    // Botón anterior
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
            changeTrack(currentTrackIndex);
        });
    }
    
    // Botón siguiente
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
            changeTrack(currentTrackIndex);
        });
    }
    
    // Control de volumen
    if (volumeBtn && volumeContainer) {
        volumeBtn.addEventListener('click', function() {
            if (volumeContainer.style.display === 'none') {
                volumeContainer.style.display = 'block';
            } else {
                volumeContainer.style.display = 'none';
            }
        });
    }
    
    if (volumeSlider) {
        volumeSlider.addEventListener('input', function() {
            if (masterGain) {
                masterGain.gain.value = this.value / 100;
            }
            
            if (volumeBtn) {
                if (this.value == 0) {
                    volumeBtn.textContent = '🔇';
                } else if (this.value < 50) {
                    volumeBtn.textContent = '🔉';
                } else {
                    volumeBtn.textContent = '🔊';
                }
            }
        });
    }
    
    // Playlist interactiva
    tracks.forEach((item, index) => {
        item.addEventListener('click', function() {
            currentTrackIndex = index;
            changeTrack(index);
        });
    });
    
    function playNote(frequency, tempo, noteDurationMultiplier = 1.3) {
        if (!audioContext || !masterGain) return;
        
        const now = audioContext.currentTime;
        const actualDuration = (tempo * noteDurationMultiplier) / 1000;
        
        // Nota principal
        const osc = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        osc.type = 'triangle';
        osc.frequency.value = frequency;
        
        gainNode.gain.value = 0;
        gainNode.gain.linearRampToValueAtTime(0.12, now + 0.03);
        gainNode.gain.linearRampToValueAtTime(0.10, now + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + actualDuration);
        
        osc.connect(gainNode);
        gainNode.connect(masterGain);
        
        osc.start(now);
        osc.stop(now + actualDuration);
        
        // Octava superior
        const osc2 = audioContext.createOscillator();
        const gain2 = audioContext.createGain();
        
        osc2.type = 'sine';
        osc2.frequency.value = frequency * 2;
        
        gain2.gain.value = 0;
        gain2.gain.linearRampToValueAtTime(0.04, now + 0.03);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + actualDuration);
        
        osc2.connect(gain2);
        gain2.connect(masterGain);
        
        osc2.start(now);
        osc2.stop(now + actualDuration);
    }
    
    function startBackgroundChords(chordNotes) {
        stopBackgroundChords();
        
        if (!audioContext || !masterGain) return;
        
        backgroundChords = [];
        
        chordNotes.forEach((freq, i) => {
            const osc = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            osc.type = 'sine';
            osc.frequency.value = freq;
            
            gainNode.gain.value = 0;
            gainNode.gain.linearRampToValueAtTime(0.03, audioContext.currentTime + 0.5);
            
            osc.connect(gainNode);
            gainNode.connect(masterGain);
            
            osc.start();
            backgroundChords.push({ osc, gain: gainNode });
            
            // LFO
            const lfo = audioContext.createOscillator();
            const lfoGain = audioContext.createGain();
            
            lfo.frequency.value = 0.1 + i * 0.05;
            lfoGain.gain.value = 2;
            
            lfo.connect(lfoGain);
            lfoGain.connect(osc.detune);
            
            lfo.start();
            backgroundChords.push({ osc: lfo, gain: lfoGain });
        });
    }
    
    function stopBackgroundChords() {
        backgroundChords.forEach(({ osc, gain }) => {
            try {
                gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);
                osc.stop(audioContext.currentTime + 0.6);
            } catch (e) {
                // Ya detenido
            }
        });
        backgroundChords = [];
    }
    
    function startMelody(mood) {
        stopMelody();
        
        const melody = melodies[mood];
        if (!melody) return;
        
        startBackgroundChords(melody.chords);
        
        currentNoteIndex = 0;
        
        function playNextNote() {
            if (!isPlaying) return;
            
            const note = melody.notes[currentNoteIndex];
            playNote(note, melody.tempo, melody.noteDuration);
            
            currentNoteIndex = (currentNoteIndex + 1) % melody.notes.length;
        }
        
        playNextNote();
        currentMelodyInterval = setInterval(playNextNote, melody.tempo);
    }
    
    function stopMelody() {
        if (currentMelodyInterval) {
            clearInterval(currentMelodyInterval);
            currentMelodyInterval = null;
        }
        stopBackgroundChords();
        currentNoteIndex = 0;
    }
    
    function changeTrack(index) {
        if (!tracks[index]) return;
        
        tracks.forEach(item => item.classList.remove('active'));
        tracks[index].classList.add('active');
        
        const trackName = tracks[index].querySelector('.track-name').textContent;
        const mood = tracks[index].getAttribute('data-mood');
        
        currentMood = mood;
        musicTitle.textContent = trackName;
        
        if (isPlaying && audioContext) {
            stopMelody();
            setTimeout(() => {
                startMelody(currentMood);
            }, 100);
        }
        
        const rect = tracks[index].getBoundingClientRect();
        createSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
    }
}

function createMusicBurst() {
    const player = document.querySelector('.music-player');
    if (!player) return;
    
    const rect = player.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createSparkles(centerX, centerY, 8);
        }, i * 50);
    }
}

// ======================================
// BOTÓN DE HECHIZO
// ======================================
function initializeSpellButton() {
    const spellBtn = document.getElementById('castSpell');
    const overlay = document.getElementById('spellOverlay');
    
    if (spellBtn && overlay) {
        spellBtn.addEventListener('click', function() {
            overlay.classList.add('active');
            createMassiveSparkles();
            
            setTimeout(() => {
                overlay.classList.remove('active');
            }, 5000);
        });
        
        overlay.addEventListener('click', function() {
            this.classList.remove('active');
        });
    }
}

function createMassiveSparkles() {
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            createSparkles(x, y, 12);
        }, i * 50);
    }
}

// ======================================
// SISTEMA DE CANDADO DE CARTA
// ======================================
function initializeLetterLock() {
    const foundLetters = new Set();
    const passwordLetters = document.querySelectorAll('.password-letter');
    const progressBar = document.getElementById('progressBar');
    const lettersFoundSpan = document.getElementById('lettersFound');
    const letterLock = document.getElementById('letterLock');
    const letterUnlocked = document.getElementById('letterUnlocked');
    
    // Total de letras necesarias
    const totalLetters = 5; // T-E-A-M-O
    
    window.revealSecretLetter = function(letter) {
        if (foundLetters.has(letter)) return; // Ya encontrada
        
        foundLetters.add(letter);
        
        // Revelar la letra en el display
        passwordLetters.forEach(el => {
            if (el.getAttribute('data-letter') === letter) {
                el.textContent = letter;
                el.classList.add('revealed');
                
                // Efecto de partículas
                const rect = el.getBoundingClientRect();
                for (let i = 0; i < 20; i++) {
                    setTimeout(() => {
                        createSparkles(
                            rect.left + rect.width / 2,
                            rect.top + rect.height / 2,
                            12
                        );
                    }, i * 30);
                }
            }
        });
        
        // Actualizar progreso
        const progress = (foundLetters.size / totalLetters) * 100;
        progressBar.style.width = progress + '%';
        lettersFoundSpan.textContent = foundLetters.size;
        
        // Verificar si se completó
        if (foundLetters.size === totalLetters) {
            setTimeout(() => {
                unlockLetter();
            }, 1000);
        }
    };
    
    function unlockLetter() {
        // Animación de desbloqueo
        letterLock.classList.add('unlocking');
        
        // Explosión masiva de partículas
        createMassiveSparkles();
        
        // Sonido de celebración (visual)
        setTimeout(() => {
            letterLock.style.display = 'none';
            letterUnlocked.style.display = 'block';
            
            // Scroll suave a la carta
            setTimeout(() => {
                letterUnlocked.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 500);
            
            // Mensaje de celebración
            console.log('%c💙 ¡TE AMO, PUFFY! 💙', 'font-size: 30px; color: #ffd700; font-weight: bold; text-shadow: 0 0 10px #ffd700;');
            console.log('%c✨ Has desbloqueado la carta secreta ✨', 'font-size: 20px; color: #64b5f6;');
        }, 1500);
    }
}

// ======================================
// GALERÍA INTERACTIVA CON PORTALES
// ======================================
function initializeInteractiveGallery() {
    const magicItems = document.querySelectorAll('.magic-item');
    const portalOverlay = document.getElementById('portalOverlay');
    const portalClose = document.getElementById('portalClose');
    const allPortals = document.querySelectorAll('.magic-portal');
    
    magicItems.forEach(item => {
        item.addEventListener('click', function() {
            const magicType = this.getAttribute('data-magic');
            const portalId = `portal-${magicType}`;
            const portal = document.getElementById(portalId);
            
            if (portal && portalOverlay) {
                const rect = this.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                // Crear explosión de partículas
                createSparkles(centerX, centerY, 24);
                
                // Crear ondas concéntricas
                for (let i = 0; i < 5; i++) {
                    setTimeout(() => {
                        createMagicCircle(centerX, centerY);
                    }, i * 100);
                }
                
                // Animación de pulso
                this.animate([
                    { transform: 'scale(1)' },
                    { transform: 'scale(1.15)' },
                    { transform: 'scale(1)' }
                ], {
                    duration: 300,
                    easing: 'ease-out'
                });
                
                // Abrir portal después de un momento
                setTimeout(() => {
                    openPortal(portal);
                }, 400);
            }
        });
    });
    
    // Cerrar portal
    if (portalClose) {
        portalClose.addEventListener('click', closeAllPortals);
    }
    
    // Cerrar al hacer clic fuera del portal
    if (portalOverlay) {
        portalOverlay.addEventListener('click', function(e) {
            if (e.target === portalOverlay) {
                closeAllPortals();
            }
        });
    }
    
    // Cerrar con tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllPortals();
        }
    });
    
    function openPortal(portal) {
        // Ocultar todos los portales primero
        allPortals.forEach(p => {
            p.style.display = 'none';
        });
        
        // Mostrar el portal específico
        portal.style.display = 'block';
        
        // Activar overlay
        portalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Setup question validation if this portal has a secret letter
        const secretLetter = portal.getAttribute('data-secret-letter');
        if (secretLetter) {
            setupQuestionValidation(portal);
        }
        
        // Crear efecto de estrellas al abrir
        setTimeout(() => {
            createPortalMagic();
        }, 300);
    }
    
    function setupQuestionValidation(portal) {
        const questionDiv = portal.querySelector('.portal-question');
        const input = questionDiv?.querySelector('.question-input');
        const submitBtn = questionDiv?.querySelector('.question-submit');
        const feedback = questionDiv?.querySelector('.question-feedback');
        const secretLetterReveal = portal.querySelector('.secret-letter-reveal');
        
        if (!questionDiv || !input || !submitBtn || !feedback) return;
        
        // Check if already answered
        if (questionDiv.classList.contains('answered')) {
            secretLetterReveal.style.display = 'block';
            return;
        }
        
        // Clear previous listeners
        const newSubmitBtn = submitBtn.cloneNode(true);
        submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);
        
        newSubmitBtn.addEventListener('click', () => validateAnswer(portal, input, feedback, questionDiv, secretLetterReveal));
        
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                validateAnswer(portal, input, feedback, questionDiv, secretLetterReveal);
            }
        });
    }
    
    function validateAnswer(portal, input, feedback, questionDiv, secretLetterReveal) {
        const userAnswer = input.value.trim().toLowerCase();
        const correctAnswer = portal.getAttribute('data-answer').toLowerCase();
        const secretLetter = portal.getAttribute('data-secret-letter');
        
        if (!userAnswer) {
            feedback.textContent = '✨ Por favor, escribe una respuesta ✨';
            feedback.className = 'question-feedback';
            return;
        }
        
        // Check if answer is correct (handle multiple possible answers with |)
        const possibleAnswers = correctAnswer.split('|');
        const isCorrect = possibleAnswers.some(answer => userAnswer === answer.trim());
        
        if (isCorrect) {
            feedback.textContent = '✨ ¡Correcto! Revelando letra secreta... ✨';
            feedback.className = 'question-feedback correct';
            
            // Mark as answered
            questionDiv.classList.add('answered');
            
            // Show secret letter reveal with animation
            setTimeout(() => {
                secretLetterReveal.style.display = 'block';
                secretLetterReveal.style.animation = 'fadeInScale 0.8s ease';
                
                // Hide question after showing letter
                setTimeout(() => {
                    questionDiv.style.display = 'none';
                }, 1500);
                
                // Trigger letter reveal in lock system
                if (secretLetter && window.revealSecretLetter) {
                    window.revealSecretLetter(secretLetter);
                }
                
                // Create celebration sparkles
                createPortalMagic();
            }, 800);
            
        } else {
            feedback.textContent = '❌ Respuesta incorrecta. Intenta de nuevo ❌';
            feedback.className = 'question-feedback incorrect';
            input.value = '';
            input.focus();
        }
    }
    
    function closeAllPortals() {
        portalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Crear efecto de cierre
        createClosingEffect();
    }
    
    function createPortalMagic() {
        const portalContent = document.querySelector('.portal-overlay.active .portal-content');
        if (!portalContent) return;
        
        const rect = portalContent.getBoundingClientRect();
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const x = rect.left + Math.random() * rect.width;
                const y = rect.top + Math.random() * rect.height;
                createSparkles(x, y, 8);
            }, i * 50);
        }
    }
    
    function createClosingEffect() {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createMagicCircle(centerX, centerY);
            }, i * 80);
        }
    }
}
