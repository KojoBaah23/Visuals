// Navbar
window.addEventListener('scroll', function() {
  var navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Cursor
var cursor = document.querySelector('.cursor');
var follower = document.querySelector('.cursor-follower');
if (cursor) {
  document.addEventListener('mousemove', function(e) {
    cursor.style.left = (e.clientX - 5) + 'px';
    cursor.style.top = (e.clientY - 5) + 'px';
    setTimeout(function() {
      follower.style.left = (e.clientX - 17) + 'px';
      follower.style.top = (e.clientY - 17) + 'px';
    }, 80);
  });
}

// Particles
var canvas = document.getElementById('particles');
if (canvas) {
  var ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  var particles = [];
  for (var i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.5 + 0.1
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 102, 255, ' + p.opacity + ')';
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    }
    requestAnimationFrame(drawParticles);
  }
  drawParticles();
}

// Hamburger
var hamburger = document.querySelector('.hamburger');
var navLinks = document.querySelector('.nav-links');
if (hamburger) {
  hamburger.addEventListener('click', function() {
    navLinks.classList.toggle('active');
  });
}

// Counter
var counters = document.querySelectorAll('.stat-number');
counters.forEach(function(counter) {
  var target = parseInt(counter.getAttribute('data-target'));
  var count = 0;
  var increment = target / 50;
  var timer = setInterval(function() {
    count += increment;
    if (count >= target) {
      counter.textContent = target;
      clearInterval(timer);
    } else {
      counter.textContent = Math.floor(count);
    }
  }, 40);
});

// Skill bars
var skillFills = document.querySelectorAll('.skill-fill');
skillFills.forEach(function(fill) {
  var width = fill.style.width;
  fill.style.width = '0';
  setTimeout(function() {
    fill.style.width = width;
  }, 500);
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Form
var form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var btn = form.querySelector('button span');
    btn.textContent = 'Message Sent! ✓';
    setTimeout(function() {
      btn.textContent = 'Send Message';
    }, 3000);
  });
}