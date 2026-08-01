
    // CONFIGURATION
    const CORRECT_PASSCODE = "1012"; 


    // Live Clock
    function updateClock() {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      hours = hours < 10 ? '0' + hours : hours;
      minutes = minutes < 10 ? '0' + minutes : minutes;
      document.getElementById('clock').innerText = `${hours}:${minutes}`;
    }
    updateClock();
    setInterval(updateClock, 1000);

    // Passcode Logic
    let currentInput = "";
    const dots = document.querySelectorAll('.dot');
    function pressKey(num) {
      if (currentInput.length < 4) {
        currentInput += num;
        updateDots();
        if (currentInput.length === 4) setTimeout(checkPasscode, 200);
      }
    }
    function deleteKey() { currentInput = currentInput.slice(0, -1); updateDots(); }
    function updateDots() {
      dots.forEach((dot, idx) => {
        if (idx < currentInput.length) dot.classList.add('filled');
        else dot.classList.remove('filled');
      });
    }
    function checkPasscode() {
      if (currentInput === CORRECT_PASSCODE) unlockScreen();
      else {
        const lockScreen = document.getElementById('lock-screen');
        lockScreen.classList.add('shake');
        setTimeout(() => { lockScreen.classList.remove('shake'); currentInput = ""; updateDots(); }, 400);
      }
    }
    function unlockScreen() {
      const lockScreen = document.getElementById('lock-screen');
      lockScreen.style.opacity = '0';
      setTimeout(() => { lockScreen.style.visibility = 'hidden'; }, 1000);
    }

    // Background effects
    function createBgEffects() {
      const container = document.getElementById('bg-animation');
      for (let i = 0; i < 15; i++) {
        const circle = document.createElement('div');
        circle.classList.add('pop-circle');
        const size = Math.random() * 60 + 20;
        circle.style.width = `${size}px`;
        circle.style.height = `${size}px`;
        circle.style.left = `${Math.random() * 100}%`;
        circle.style.top = `${Math.random() * 100}%`;
        circle.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(circle);
      }
      setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = '❤️';
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.animationDuration = `${Math.random() * 3 + 4}s`;
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 7000);
      }, 600);
    }
    createBgEffects();

    // Interaction Logic
    let exploded = false;
    function triggerExplosion() {
    if (exploded) return;
    exploded = true;

    document.body.classList.remove("lock-scroll");

    const tapHint = document.querySelector('.tap-hint');
    if (tapHint) tapHint.style.display = 'none';
    const gifContainer = document.querySelector('.flower-gif-container');
    if (gifContainer) {
      gifContainer.style.transform = 'scale(0) translateY(100px)';
      gifContainer.style.opacity = '0';
    }

    explodePetals();

    setTimeout(() => {
        document.querySelectorAll('.post-explosion-content')
            .forEach(el => el.classList.add('visible'));

        if (!typingStarted) {
            typingStarted = true;
            setTimeout(typeLetter, 600);
        }
    }, 500);

    }

    // Canvas Petal Explosion
    const canvas = document.getElementById('canvas-explosion');
    const ctx = canvas.getContext('2d');
    let particles = [];
    function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class PetalParticle {
      constructor(x, y) {
        this.x = x; this.y = y;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 12 + 6;
        this.friction = 0.97; this.gravity = 0.2;
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.size = Math.random() * 12 + 6;
        this.color = ['#ffeb3b', '#f44336', '#ff80ab', '#ff758f', '#ffb3c1'][Math.floor(Math.random() * 5)];
        this.rotation = Math.random() * 360; this.spin = (Math.random() - 0.5) * 10;
        this.phase = 'explode'; this.wobble = Math.random() * 10;
      }
      update() {
        if (this.phase === 'explode') {
          this.vx *= this.friction; this.vy *= this.friction;
          this.x += this.vx; this.y += this.vy; this.vy += this.gravity;
          if (Math.abs(this.vx) < 0.2 && this.vy > 0) this.phase = 'fall';
        } else {
          this.y += 2 + Math.random();
          this.x += Math.sin(this.y / 30 + this.wobble) * 2.5;
        }
        this.rotation += this.spin;
      }
      draw() {
        ctx.save(); ctx.translate(this.x, this.y); ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color; ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(this.size, -this.size, this.size, this.size, 0, this.size);
        ctx.bezierCurveTo(-this.size, this.size, -this.size, -this.size, 0, 0);
        ctx.fill(); ctx.restore();
      }
    }

    function explodePetals() {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2.5;
      for (let i = 0; i < 300; i++) particles.push(new PetalParticle(centerX, centerY));
      animateParticles();
    }
    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, idx) => {
        p.update(); p.draw();
        if (p.y > canvas.height + 50) particles.splice(idx, 1);
      });
      if (particles.length > 0) requestAnimationFrame(animateParticles);
    }

    // Scroll Animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    const letter = `Happy first day of August! 💖

Ang bilis talaga ng panahon, no? Another month na naman ang dumaan, and honestly, isa ka pa rin sa mga bagay na pinaka-thankful ako this year.

Thank you sa lahat, sa mga kwentuhan natin, sa mga gala, sa mga tawanan, at kahit sa mga simpleng moments na magkasama tayo. Hindi mo siguro alam, pero sobrang naa-appreciate ko lahat ng 'yon.

Habang mas nakikilala kita, mas lalo kitang naa-admire. And syempre, wala pa ring nagbabago. I still like you, and my feelings for you only keep growing stronger. Pero tulad ng sinabi ko dati, hindi kita mamadaliin. I respect you, your feelings, and your own timing.

For now, gusto ko lang sabihin na sobrang thankful ako na nakilala kita. Thank you for being one of the reasons why this year has been so much brighter for me.

Please no matter what challenges or misunderstandings we may face in the future, we'll overcome them together with understanding, patience, and respect for each other. Hindi man natin alam kung ano ang naghihintay sa atin, pero kung bibigyan mo ako ng pagkakataon, pipiliin pa rin kita, every single day. I will always choose you.

I hope this month brings you more happiness, more blessings, and less stress. Sana makagawa ulit tayo ng maraming memories together.

Take care palagi, and thank you for being you. ❤️`;

let index = 0;
let typingStarted = false;

function typeLetter() {
    const element = document.getElementById("typing-text");

    if (index < letter.length) {
        element.innerHTML += letter.charAt(index);
        index++;
        setTimeout(typeLetter, 50); // typing speed
    }
}

function typeLetter() {
    const element = document.getElementById("typing-text");

    if (index < letter.length) {
        element.innerHTML += letter.charAt(index);
        index++;
        setTimeout(typeLetter, 40);
    } else {
        element.classList.add("finished");
    }
    
}

const script = document.createElement("script");

script.src = "https://tenor.com/embed.js";
script.async = true;

document.body.appendChild(script);

