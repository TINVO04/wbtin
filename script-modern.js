// ========================================================================
//    MODERN PRO - Advanced Interactions & Animations
//    Author: Tin Vo
//    Version: 3.0.0
//    Professional IT Portfolio with Smooth Animations
// ========================================================================

// ===== CONFIGURATION =====
const CONFIG = {
  debug: false,
  
  scroll: {
    offset: 80,
    behavior: 'smooth',
    threshold: 300
  },
  
  animation: {
    observerThreshold: 0.1,
    observerRootMargin: '0px 0px -50px 0px',
    staggerDelay: 100
  },
  
  music: {
    playlist: [
      { title: "Lofi Chill", artist: "Background Vibes", src: "assets/music/1.mp3" },
      { title: "2 Giờ I Lays", artist: "Unknown Artist", src: "assets/music/2goilays.mp3" },
      { title: "Ambient Dream", artist: "Relaxing Mix", src: "assets/music/4.mp3" },
      { title: "Cocktail", artist: "TLINH", src: "assets/music/mixtape-1-cocktail-tlinh.mp3" }
    ],
    defaultVolume: 0.25,
    fadeSpeed: 80
  },
  
  typing: {
    texts: ['AI-Powered Developer', 'Vibe Coder', 'Prompt Engineer', 'Đam Mê UI/UX', 'Creative Problem Solver'],
    typingSpeed: 100,
    deletingSpeed: 60,
    delayBetweenTexts: 2500
  },
  
  counter: {
    duration: 2000
  },
  
  cursor: {
    enabled: true,
    size: 20,
    hoverSize: 50
  }
};

// ===== UTILITIES =====
const debounce = (func, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

const log = (msg, data = null) => {
  if (CONFIG.debug) {
    data ? console.log(`[ModernPro] ${msg}`, data) : console.log(`[ModernPro] ${msg}`);
  }
};

const throttle = (func, wait) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, wait);
    }
  };
};

const easeOutQuad = t => t * (2 - t);
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const easeOutExpo = t => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

// ===== CUSTOM CURSOR =====
class CustomCursor {
  constructor() {
    if (!CONFIG.cursor.enabled || window.matchMedia('(max-width: 768px)').matches) return;
    
    this.cursor = null;
    this.mouseX = 0;
    this.mouseY = 0;
    this.cursorX = 0;
    this.cursorY = 0;
    this.isHovering = false;
    
    this.init();
  }
  
  init() {
    // Create cursor element
    this.cursor = document.createElement('div');
    this.cursor.className = 'cursor';
    document.body.appendChild(this.cursor);
    
    // Hide default cursor
    document.body.style.cursor = 'none';
    
    // Track mouse movement
    document.addEventListener('mousemove', e => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });
    
    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-tag, .social-link, input, textarea');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => this.onHover(true));
      el.addEventListener('mouseleave', () => this.onHover(false));
    });
    
    // Start animation loop
    this.animate();
    
    log('Custom cursor initialized');
  }
  
  onHover(isHovering) {
    this.isHovering = isHovering;
    this.cursor.classList.toggle('hovering', isHovering);
  }
  
  animate() {
    // Smooth follow effect
    this.cursorX += (this.mouseX - this.cursorX) * 0.15;
    this.cursorY += (this.mouseY - this.cursorY) * 0.15;
    
    this.cursor.style.left = `${this.cursorX}px`;
    this.cursor.style.top = `${this.cursorY}px`;
    
    requestAnimationFrame(() => this.animate());
  }
}

// ===== NAVIGATION CONTROLLER =====
class NavigationController {
  constructor() {
    this.navbar = document.querySelector('.navbar');
    this.navLinks = document.querySelectorAll('[data-scroll-to]');
    this.sections = document.querySelectorAll('[data-section]');
    this.currentSection = 'hero';
    this.lastScrollY = 0;
    
    this.init();
  }
  
  init() {
    // Smooth scroll for nav links
    this.navLinks.forEach(link => {
      link.addEventListener('click', e => this.handleNavClick(e));
    });
    
    // Setup section indicators
    this.setupSectionIndicators();
    
    // Navbar scroll behavior
    window.addEventListener('scroll', throttle(() => {
      this.onScroll();
    }, 50));
    
    this.onScroll();
    
    log('Navigation initialized');
  }
  
  handleNavClick(e) {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('data-scroll-to');
    const target = document.getElementById(targetId);
    
    if (target) {
      const offset = target.offsetTop - CONFIG.scroll.offset;
      window.scrollTo({
        top: offset,
        behavior: 'smooth'
      });
    }
  }
  
  onScroll() {
    const scrollY = window.scrollY;
    
    // Navbar background on scroll
    if (scrollY > 50) {
      this.navbar?.classList.add('scrolled');
    } else {
      this.navbar?.classList.remove('scrolled');
    }
    
    // Update active section
    this.updateActiveSection(scrollY);
    
    this.lastScrollY = scrollY;
  }
  
  updateActiveSection(scrollY) {
    const viewportMiddle = scrollY + window.innerHeight / 3;
    
    this.sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('data-section');
      
      if (viewportMiddle >= top && viewportMiddle < bottom) {
        if (this.currentSection !== id) {
          this.currentSection = id;
          this.updateActiveStates(id);
        }
      }
    });
  }
  
  updateActiveStates(sectionId) {
    // Update nav links
    this.navLinks.forEach(link => {
      const targetId = link.getAttribute('data-scroll-to');
      link.classList.toggle('active', targetId === sectionId);
    });
    
    // Update section indicators
    document.querySelectorAll('.section-indicator').forEach(indicator => {
      indicator.classList.toggle('active', indicator.getAttribute('data-section') === sectionId);
    });
  }
  
  setupSectionIndicators() {
    document.querySelectorAll('.section-indicator').forEach(indicator => {
      indicator.addEventListener('click', () => {
        const sectionId = indicator.getAttribute('data-section');
        const section = document.getElementById(sectionId);
        if (section) {
          const offset = section.offsetTop - CONFIG.scroll.offset;
          window.scrollTo({ top: offset, behavior: 'smooth' });
        }
      });
    });
  }
}

// ===== SCROLL CONTROLLER =====
class ScrollController {
  constructor() {
    this.progressBar = document.querySelector('.scroll-progress__bar');
    this.backToTopBtn = document.getElementById('backToTop');
    
    this.init();
  }
  
  init() {
    window.addEventListener('scroll', throttle(() => {
      this.updateProgress();
      this.toggleBackToTop();
    }, 16));
    
    if (this.backToTopBtn) {
      this.backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    
    log('Scroll controller initialized');
  }
  
  updateProgress() {
    if (!this.progressBar) return;
    
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / scrollHeight) * 100;
    
    this.progressBar.style.width = `${progress}%`;
  }
  
  toggleBackToTop() {
    if (!this.backToTopBtn) return;
    
    this.backToTopBtn.classList.toggle('visible', window.scrollY > CONFIG.scroll.threshold);
  }
}

// ===== ANIMATION CONTROLLER =====
class AnimationController {
  constructor() {
    this.elements = document.querySelectorAll('[data-animate]');
    this.observer = null;
    
    this.init();
  }
  
  init() {
    if (!('IntersectionObserver' in window)) {
      this.elements.forEach(el => el.classList.add('animate'));
      return;
    }
    
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement(entry.target);
        }
      });
    }, {
      threshold: CONFIG.animation.observerThreshold,
      rootMargin: CONFIG.animation.observerRootMargin
    });
    
    this.elements.forEach(el => this.observer.observe(el));
    
    log(`Animation controller initialized with ${this.elements.length} elements`);
  }
  
  animateElement(element) {
    const delay = parseInt(element.getAttribute('data-animate-delay')) || 0;
    
    setTimeout(() => {
      element.classList.add('animate');
    }, delay);
    
    this.observer?.unobserve(element);
  }
}

// ===== TYPING EFFECT =====
class TypingEffect {
  constructor() {
    this.element = document.getElementById('heroTagline');
    if (!this.element) return;
    
    this.texts = CONFIG.typing.texts;
    this.textIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    
    this.init();
  }
  
  init() {
    this.type();
    log('Typing effect started');
  }
  
  type() {
    const currentText = this.texts[this.textIndex];
    
    if (this.isDeleting) {
      this.element.textContent = currentText.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.element.textContent = currentText.substring(0, this.charIndex + 1);
      this.charIndex++;
    }
    
    let speed = this.isDeleting ? CONFIG.typing.deletingSpeed : CONFIG.typing.typingSpeed;
    
    if (!this.isDeleting && this.charIndex === currentText.length) {
      speed = CONFIG.typing.delayBetweenTexts;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.textIndex = (this.textIndex + 1) % this.texts.length;
    }
    
    setTimeout(() => this.type(), speed);
  }
}

// ===== COUNTER ANIMATION =====
class CounterAnimation {
  constructor() {
    this.counters = document.querySelectorAll('[data-counter]');
    if (this.counters.length === 0) return;
    
    this.init();
  }
  
  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    this.counters.forEach(counter => observer.observe(counter));
    
    log(`Counter animation initialized for ${this.counters.length} elements`);
  }
  
  animateCounter(element) {
    const target = parseInt(element.getAttribute('data-counter'));
    const duration = CONFIG.counter.duration;
    const startTime = performance.now();
    
    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(progress);
      
      element.textContent = Math.floor(target * eased);
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target;
      }
    };
    
    requestAnimationFrame(update);
  }
}

// ===== MUSIC PLAYER =====
class MusicPlayer {
  constructor() {
    this.audio = document.getElementById('bgMusic');
    if (!this.audio) return;
    
    this.playlist = CONFIG.music.playlist;
    // Mặc định mở bài Cocktail (index 3)
    this.currentIndex = 3; // Cocktail - TLINH
    this.isPlaying = false;
    this.isMuted = false;
    this.volume = CONFIG.music.defaultVolume;
    
    // DOM Elements
    this.container = document.querySelector('.music-player');
    this.toggleBtn = document.querySelector('.music-player__toggle');
    this.playBtn = document.getElementById('playPauseBtn');
    this.playIcon = document.getElementById('playPauseIcon');
    this.prevBtn = document.getElementById('prevBtn');
    this.nextBtn = document.getElementById('nextBtn');
    this.muteBtn = document.getElementById('muteBtn');
    this.volumeIcon = document.getElementById('volumeIcon');
    this.volumeSlider = document.getElementById('volumeSlider');
    this.volumeValue = document.getElementById('volumeValue');
    this.progressFill = document.querySelector('.music-player__progress-fill');
    this.timeCurrent = document.querySelector('.music-player__time-current');
    this.timeDuration = document.querySelector('.music-player__time-duration');
    this.trackTitle = document.querySelector('.music-player__track');
    this.trackArtist = document.querySelector('.music-player__artist');
    this.visualizerBars = document.querySelectorAll('.visualizer-bar');
    
    this.init();
  }
  
  init() {
    this.loadTrack(this.currentIndex);
    this.audio.volume = this.volume;
    
    if (this.volumeSlider) {
      this.volumeSlider.value = this.volume * 100;
    }
    
    this.setupEventListeners();
    
    // Update progress every 100ms
    setInterval(() => this.updateProgress(), 100);
    
    log('Music player initialized with random track:', this.playlist[this.currentIndex].title);
  }
  
  // Auto play method to be called from intro screen
  autoPlay() {
    this.play();
  }
  
  setupEventListeners() {
    this.toggleBtn?.addEventListener('click', () => this.togglePlayer());
    this.playBtn?.addEventListener('click', () => this.togglePlayPause());
    this.prevBtn?.addEventListener('click', () => this.prevTrack());
    this.nextBtn?.addEventListener('click', () => this.nextTrack());
    this.muteBtn?.addEventListener('click', () => this.toggleMute());
    this.volumeSlider?.addEventListener('input', e => this.setVolume(e.target.value / 100));
    
    this.audio.addEventListener('ended', () => this.nextTrack());
    this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
    
    // Keyboard shortcuts
    document.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      
      if (e.code === 'Space') {
        e.preventDefault();
        this.togglePlayPause();
      }
    });
  }
  
  loadTrack(index) {
    const track = this.playlist[index];
    if (!track) return;
    
    this.audio.src = track.src;
    if (this.trackTitle) this.trackTitle.textContent = track.title;
    if (this.trackArtist) this.trackArtist.textContent = track.artist;
  }
  
  togglePlayer() {
    this.container?.classList.toggle('expanded');
  }
  
  togglePlayPause() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }
  
  play() {
    this.audio.play()
      .then(() => {
        this.isPlaying = true;
        this.playIcon?.classList.replace('fa-play', 'fa-pause');
        this.container?.classList.add('playing');
        this.startVisualizer();
      })
      .catch(err => log('Playback failed', err));
  }
  
  pause() {
    this.audio.pause();
    this.isPlaying = false;
    this.playIcon?.classList.replace('fa-pause', 'fa-play');
    this.container?.classList.remove('playing');
    this.stopVisualizer();
  }
  
  nextTrack() {
    this.currentIndex = (this.currentIndex + 1) % this.playlist.length;
    this.loadTrack(this.currentIndex);
    if (this.isPlaying) this.play();
  }
  
  prevTrack() {
    this.currentIndex = (this.currentIndex - 1 + this.playlist.length) % this.playlist.length;
    this.loadTrack(this.currentIndex);
    if (this.isPlaying) this.play();
  }
  
  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value));
    this.audio.volume = this.volume;
    
    if (this.volumeSlider) this.volumeSlider.value = this.volume * 100;
    if (this.volumeValue) this.volumeValue.textContent = `${Math.round(this.volume * 100)}%`;
    
    this.updateVolumeIcon();
  }
  
  toggleMute() {
    this.isMuted = !this.isMuted;
    this.audio.muted = this.isMuted;
    this.updateVolumeIcon();
  }
  
  updateVolumeIcon() {
    if (!this.volumeIcon) return;
    
    this.volumeIcon.className = 'fas';
    if (this.isMuted || this.volume === 0) {
      this.volumeIcon.classList.add('fa-volume-mute');
    } else if (this.volume < 0.5) {
      this.volumeIcon.classList.add('fa-volume-down');
    } else {
      this.volumeIcon.classList.add('fa-volume-up');
    }
  }
  
  updateProgress() {
    if (!this.audio.duration || !this.progressFill) return;
    
    const progress = (this.audio.currentTime / this.audio.duration) * 100;
    this.progressFill.style.width = `${progress}%`;
    
    if (this.timeCurrent) {
      this.timeCurrent.textContent = this.formatTime(this.audio.currentTime);
    }
  }
  
  updateDuration() {
    if (this.timeDuration) {
      this.timeDuration.textContent = this.formatTime(this.audio.duration);
    }
  }
  
  formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
  
  startVisualizer() {
    this.visualizerBars.forEach(bar => {
      bar.style.animationPlayState = 'running';
    });
  }
  
  stopVisualizer() {
    this.visualizerBars.forEach(bar => {
      bar.style.animationPlayState = 'paused';
      bar.style.height = '4px';
    });
  }
}

// ===== FORM HANDLER =====
class FormHandler {
  constructor() {
    this.form = document.getElementById('contactForm');
    if (!this.form) return;
    
    this.init();
  }
  
  init() {
    this.form.addEventListener('submit', e => this.handleSubmit(e));
    
    // Add floating label effect
    this.form.querySelectorAll('.form-input, .form-textarea').forEach(input => {
      input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
      });
      
      input.addEventListener('blur', () => {
        if (!input.value) {
          input.parentElement.classList.remove('focused');
        }
      });
    });
    
    log('Form handler initialized');
  }
  
  handleSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData.entries());
    
    // Validate
    if (!data.name || !data.email || !data.message) {
      this.showMessage('Please fill in all required fields.', 'error');
      return;
    }
    
    if (!this.isValidEmail(data.email)) {
      this.showMessage('Please enter a valid email address.', 'error');
      return;
    }
    
    // Simulate submission
    this.showMessage('Thank you for your message! I will get back to you soon.', 'success');
    this.form.reset();
    
    log('Form submitted', data);
  }
  
  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
  showMessage(text, type) {
    // Simple alert for now - can be enhanced with custom notification
    alert(text);
  }
}

// ===== MOBILE MENU =====
class MobileMenu {
  constructor() {
    this.toggle = document.querySelector('.navbar__toggle');
    this.menu = document.querySelector('.navbar__menu');
    this.isOpen = false;
    
    if (!this.toggle || !this.menu) return;
    
    this.init();
  }
  
  init() {
    this.toggle.addEventListener('click', () => this.toggleMenu());
    
    // Close on link click
    this.menu.querySelectorAll('.navbar__link').forEach(link => {
      link.addEventListener('click', () => this.close());
    });
    
    // Close on outside click
    document.addEventListener('click', e => {
      if (this.isOpen && !this.toggle.contains(e.target) && !this.menu.contains(e.target)) {
        this.close();
      }
    });
    
    log('Mobile menu initialized');
  }
  
  toggleMenu() {
    this.isOpen = !this.isOpen;
    this.toggle.classList.toggle('active', this.isOpen);
    this.menu.classList.toggle('active', this.isOpen);
    document.body.style.overflow = this.isOpen ? 'hidden' : '';
  }
  
  close() {
    this.isOpen = false;
    this.toggle.classList.remove('active');
    this.menu.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ===== PARTICLE ANIMATION =====
class ParticleAnimation {
  constructor() {
    this.container = document.getElementById('particles');
    if (!this.container) return;
    
    this.particleCount = 30;
    this.symbols = ['<', '>', '{', '}', '0', '1', '/', '*', '+', '-', '='];
    
    this.init();
  }
  
  init() {
    for (let i = 0; i < this.particleCount; i++) {
      setTimeout(() => this.createParticle(), i * 200);
    }
    
    log('Particle animation initialized');
  }
  
  createParticle() {
    const particle = document.createElement('div');
    const isSymbol = Math.random() > 0.5;
    
    if (isSymbol) {
      particle.className = 'fx-particle symbol';
      particle.textContent = this.symbols[Math.floor(Math.random() * this.symbols.length)];
    } else {
      particle.className = 'fx-particle';
    }
    
    // Random starting position
    const startX = Math.random() * 100;
    const startY = Math.random() * 100;
    
    // Random movement
    const tx = (Math.random() - 0.5) * 400;
    const ty = -200 - Math.random() * 300;
    
    // Random color
    const colors = ['var(--color-primary)', 'var(--color-secondary)', 'var(--color-accent)', 'var(--color-success)'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    // Random duration
    const duration = 15 + Math.random() * 15;
    
    particle.style.left = `${startX}%`;
    particle.style.top = `${startY}%`;
    particle.style.setProperty('--tx', `${tx}px`);
    particle.style.setProperty('--ty', `${ty}px`);
    particle.style.color = color;
    particle.style.background = isSymbol ? 'none' : color;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    
    this.container.appendChild(particle);
    
    // Remove and recreate after animation
    particle.addEventListener('animationend', () => {
      particle.remove();
      this.createParticle();
    });
  }
}

// ===== SMOOTH REVEAL =====
class SmoothReveal {
  constructor() {
    this.elements = document.querySelectorAll('.project-card, .stat-card, .skill-category, .contact__method');
    
    this.init();
  }
  
  init() {
    this.elements.forEach((el, index) => {
      el.style.transitionDelay = `${index * 0.1}s`;
    });
  }
}

// ===== SECURITY - ANTI DEVTOOLS =====
class SecurityProtection {
  constructor() {
    this.isDevToolsOpen = false;
    this.threshold = 160;
    
    this.init();
  }
  
  init() {
    // Disable right-click
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      this.showWarning('⚠️ Right-click disabled');
    });
    
    // Disable keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // F12
      if (e.keyCode === 123) {
        e.preventDefault();
        this.showWarning('⚠️ DevTools access disabled');
        return false;
      }
      
      // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C
      if (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) {
        e.preventDefault();
        this.showWarning('⚠️ DevTools access disabled');
        return false;
      }
      
      // Ctrl+U (View Source)
      if (e.ctrlKey && e.keyCode === 85) {
        e.preventDefault();
        this.showWarning('⚠️ Source view disabled');
        return false;
      }
    });
    
    // Detect DevTools
    this.detectDevTools();
    setInterval(() => this.detectDevTools(), 1000);
    
    log('Security protection enabled');
  }
  
  detectDevTools() {
    const widthThreshold = window.outerWidth - window.innerWidth > this.threshold;
    const heightThreshold = window.outerHeight - window.innerHeight > this.threshold;
    
    if (widthThreshold || heightThreshold) {
      if (!this.isDevToolsOpen) {
        this.isDevToolsOpen = true;
        this.onDevToolsOpen();
      }
    } else {
      this.isDevToolsOpen = false;
    }
  }
  
  onDevToolsOpen() {
    // Clear console
    console.clear();
    
    // Show warning in console
    console.log('%c⚠️ CẢNH BÁO BẢO MẬT', 'color: red; font-size: 40px; font-weight: bold;');
    console.log('%c🛑 Truy cập DevTools không được phép!', 'color: orange; font-size: 20px;');
    console.log('%cViệc xem mã nguồn không được ủy quyền có thể vi phạm quyền sở hữu trí tuệ.', 'color: yellow; font-size: 16px;');
    
    // Optional: Redirect or blur page
    // window.location.href = 'about:blank';
    // document.body.style.filter = 'blur(10px)';
  }
  
  showWarning(message) {
    // Create temporary warning notification
    const warning = document.createElement('div');
    warning.textContent = message;
    warning.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: rgba(255, 0, 0, 0.9);
      color: white;
      padding: 15px 25px;
      border-radius: 8px;
      font-weight: bold;
      z-index: 99999;
      animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(warning);
    
    setTimeout(() => {
      warning.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => warning.remove(), 300);
    }, 2000);
  }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  log('='.repeat(50));
  log('Modern Pro - Initializing');
  log('='.repeat(50));
  
  try {
    // Initialize music player first
    const musicPlayer = new MusicPlayer();
    
    // Intro Screen Handler
    const introScreen = document.getElementById('introScreen');
    if (introScreen) {
      introScreen.addEventListener('click', () => {
        introScreen.classList.add('hidden');
        // Auto play random music after intro
        setTimeout(() => {
          musicPlayer.autoPlay();
        }, 500);
      });
    }
    
    // Core features
    const cursor = new CustomCursor();
    const navigation = new NavigationController();
    const scroll = new ScrollController();
    const animation = new AnimationController();
    
    // Interactive elements
    const typing = new TypingEffect();
    const counters = new CounterAnimation();
    // musicPlayer already initialized above
    const form = new FormHandler();
    const mobileMenu = new MobileMenu();
    
    // Visual enhancements
    const particles = new ParticleAnimation();
    const reveal = new SmoothReveal();
    
    // Security protection
    const security = new SecurityProtection();
    
    // Update current year
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    
    // Expose for debugging
    if (CONFIG.debug) {
      window.ModernPro = { navigation, scroll, animation, musicPlayer };
    }
    
    log('='.repeat(50));
    log('Modern Pro - Ready');
    log('='.repeat(50));
    
  } catch (error) {
    console.error('Initialization error:', error);
  }
});

// ===== GLOBAL ERROR HANDLING =====
window.addEventListener('error', e => {
  console.error('Global error:', e.error);
});

window.addEventListener('unhandledrejection', e => {
  console.error('Unhandled rejection:', e.reason);
});
