<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Programs | Eshragat think tank TV</title>
  <link rel="manifest" href="manifest.json">
  <meta name="theme-color" content="#C6A43F">
  <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{background:#FFFFF5;font-family:'Inter',sans-serif;overflow-x:hidden}
    .container{max-width:1280px;margin:0 auto;padding:0 32px}
    header{background:#FFFFF5;padding:20px 0;border-bottom:1px solid rgba(0,0,0,0.05);position:sticky;top:0;z-index:100}
    .nav-container{display:flex;justify-content:space-between;align-items:center}
    .logo{display:flex;align-items:center;gap:12px}
    .logo-img{width:45px;height:45px;object-fit:contain;border-radius:12px}
    .logo a{font-size:1.6rem;font-weight:700;text-decoration:none;color:#111;font-family:'Playfair Display',serif}
    .logo span{color:#C6A43F}
    nav ul{display:flex;gap:2rem;list-style:none}
    nav a{text-decoration:none;color:#111;font-weight:500;transition:color 0.3s}
    nav a:hover{color:#C6A43F}
    .memory-link{color:#C6A43F}
    .mobile-menu-btn{display:none;background:none;border:none;font-size:1.5rem;cursor:pointer}
    @keyframes fadeUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
    @keyframes scaleIn{from{opacity:0;transform:scale(0.9)}to{opacity:1;transform:scale(1)}}
    .animate-up{animation:fadeUp 0.7s ease forwards;opacity:0}
    .animate-scale{animation:scaleIn 0.5s ease forwards;opacity:0}
    .delay-1{animation-delay:0.1s}
    .delay-2{animation-delay:0.2s}
    .delay-3{animation-delay:0.3s}
    .delay-4{animation-delay:0.4s}
    .delay-5{animation-delay:0.5s}
    .delay-6{animation-delay:0.6s}
    .page-hero{padding:60px 0 40px;text-align:center}
    .page-hero h1{font-size:3rem;font-family:'Playfair Display',serif}
    .programs-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;margin:40px 0 80px}
    .program-card{background:#FFFFF5;padding:32px;border:1px solid rgba(0,0,0,0.05);border-radius:16px;transition:0.4s}
    .program-card:hover{transform:translateY(-8px);border-color:#C6A43F;box-shadow:0 20px 30px -12px rgba(0,0,0,0.1)}
    .program-icon i{font-size:2rem;color:#C6A43F;margin-bottom:15px;display:inline-block}
    .program-card h3{font-family:'Playfair Display',serif;margin-bottom:10px}
    .card-link{color:#111;text-decoration:none;font-weight:500;display:inline-flex;align-items:center;gap:5px;margin-top:15px;transition:0.3s}
    .card-link:hover{color:#C6A43F;gap:10px}
    .cta-section{padding:80px 0;background:#111;color:#FFFFF5;text-align:center}
    .btn-primary{background:#FFFFF5;color:#111;padding:14px 28px;border-radius:50px;text-decoration:none;display:inline-flex;align-items:center;gap:8px;transition:0.3s}
    .btn-primary:hover{background:#C6A43F;transform:translateY(-3px)}
    footer{background:#FFFFF5;padding:40px 0;border-top:1px solid rgba(0,0,0,0.05);text-align:center}
    @media(max-width:992px){.programs-grid{grid-template-columns:repeat(2,1fr)}}
    @media(max-width:768px){.container{padding:0 20px}.mobile-menu-btn{display:block}nav{display:none;position:absolute;top:80px;left:0;right:0;background:#FFFFF5;padding:20px;box-shadow:0 10px 20px rgba(0,0,0,0.05)}nav.show{display:block}nav ul{flex-direction:column;gap:1rem;text-align:center}.programs-grid{grid-template-columns:1fr}}
  </style>
</head>
<body>

<header>
  <div class="container nav-container">
    <div class="logo"><img src="ChatGPT%20Image%20Apr%2026%2C%202026%2C%2007_48_53%20PM%20(1).png" alt="Logo" class="logo-img" onerror="this.style.display='none'"><a href="index.html">Eshragat<span>think tank TV</span></a></div>
    <button class="mobile-menu-btn" id="mobileMenuBtn"><i class="fas fa-bars"></i></button>
    <nav id="mainNav"><ul><li><a href="index.html">Home</a></li><li><a href="about.html">About</a></li><li><a href="programs.html" style="color:#C6A43F;">Programs</a></li><li><a href="insights.html">Insights</a></li><li><a href="contact.html">Contact</a></li><li><a href="loving.html" class="memory-link">In Loving Memory</a></li></ul></nav>
  </div>
</header>

<section class="page-hero"><div class="container"><h1 class="animate-up">Our Programs</h1><p class="animate-up delay-1">The Eshragat Model in action.</p></div></section>

<div class="container"><div class="programs-grid">
  <div class="program-card animate-scale delay-1"><div class="program-icon"><i class="fas fa-chart-line"></i></div><h3>Humanitarian Evidence Lab</h3><p>Actionable insights from crisis data, helping agencies make better decisions faster.</p><a href="#" class="card-link">Learn more <i class="fas fa-arrow-right"></i></a></div>
  <div class="program-card animate-scale delay-2"><div class="program-icon"><i class="fas fa-hand-holding-heart"></i></div><h3>Local Leadership Initiative</h3><p>Capacity-building and funding for locally-led organizations in frontline humanitarian settings.</p><a href="#" class="card-link">Learn more <i class="fas fa-arrow-right"></i></a></div>
  <div class="program-card animate-scale delay-3"><div class="program-icon"><i class="fas fa-chart-simple"></i></div><h3>Impact Measurement Lab</h3><p>Developing new metrics that capture long-term wellbeing, not just immediate outputs.</p><a href="#" class="card-link">Learn more <i class="fas fa-arrow-right"></i></a></div>
  <div class="program-card animate-scale delay-4"><div class="program-icon"><i class="fas fa-newspaper"></i></div><h3>Media & Narrative Change</h3><p>Working with journalists and storytellers to shift public discourse on humanitarian issues.</p><a href="#" class="card-link">Learn more <i class="fas fa-arrow-right"></i></a></div>
  <div class="program-card animate-scale delay-5"><div class="program-icon"><i class="fas fa-handshake"></i></div><h3>Policy & Advocacy Hub</h3><p>Translating evidence into actionable policy recommendations for governments and agencies.</p><a href="#" class="card-link">Learn more <i class="fas fa-arrow-right"></i></a></div>
  <div class="program-card animate-scale delay-6"><div class="program-icon"><i class="fas fa-graduation-cap"></i></div><h3>Future Leaders Fellowship</h3><p>An intensive program for emerging humanitarian professionals from the Global South.</p><a href="#" class="card-link">Learn more <i class="fas fa-arrow-right"></i></a></div>
</div></div>

<section class="cta-section"><div class="container"><div class="animate-scale"><h2>Ready to make an impact?</h2><p>Explore partnership opportunities or apply to our programs.</p><a href="contact.html" class="btn-primary">Connect with us <i class="fas fa-arrow-right"></i></a></div></div></section>

<footer><div class="container"><p>&copy; 2025 Eshragat think tank TV. All rights reserved.</p></div></footer>

<script>
  const btn=document.getElementById('mobileMenuBtn'),nav=document.getElementById('mainNav');
  if(btn&&nav){btn.onclick=()=>nav.classList.toggle('show');}
  if(window.innerWidth<=768&&btn)btn.style.display='block';
  const animated=document.querySelectorAll('.animate-up,.animate-scale');
  const observer=new IntersectionObserver((e)=>{e.forEach(entry=>{if(entry.isIntersecting){entry.target.style.animationPlayState='running';observer.unobserve(entry.target);}});},{threshold:0.1});
  animated.forEach(el=>{el.style.animationPlayState='paused';observer.observe(el);});
</script>
</body>
</html>