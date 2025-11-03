// main.js — jQuery-based interactions for portfolio
$(function(){
  // update footer year
  $('#year').text(new Date().getFullYear());

  // THEME: apply persisted theme or default to dark
  function applyTheme(theme){
    $('body').attr('data-theme', theme);
    // toggle button appearance
    var $btn = $('#themeToggle');
    if(! $btn.length) return;
    if(theme === 'light'){
      $btn.removeClass('btn-outline-light').addClass('btn-outline-dark');
      $btn.text('☀️');
      $btn.attr('title','Switch to dark theme');
    } else {
      $btn.removeClass('btn-outline-dark').addClass('btn-outline-light');
      $btn.text('🌙');
      $btn.attr('title','Switch to light theme');
    }
  }
  var savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);
  $('#themeToggle').on('click', function(){
    var current = $('body').attr('data-theme') || 'dark';
    var next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });

  // swap navbar classes so the navbar colors match theme
  function syncNavbar(theme){
    var $nav = $('#mainNav');
    if(!$nav.length) return;
    if(theme === 'light'){
      $nav.removeClass('navbar-dark bg-dark').addClass('navbar-light bg-light');
    } else {
      $nav.removeClass('navbar-light bg-light').addClass('navbar-dark bg-dark');
    }
  }
  // keep navbar in sync initially and on toggles
  syncNavbar(savedTheme);
  $('#themeToggle').on('click.themeSync', function(){
    var current = $('body').attr('data-theme') || 'dark';
    syncNavbar(current);
  });

  // Initialize AOS (Animate On Scroll)
  if(typeof AOS !== 'undefined'){
    AOS.init({
      once: true,
      duration: 800,
      easing: 'ease-in-out',
    });
  }

  // smooth scrolling for nav links
  $('a.nav-link, a.btn').on('click', function(e){
    var href = $(this).attr('href');
    if(href && href.startsWith('#')){
      e.preventDefault();
      var target = $(href);
      if(target.length){
        $('html, body').animate({scrollTop: target.offset().top - 65}, 600);
      }
    }
  });

  // animate skill bars when visible
  function animateSkills(){
    var winTop = $(window).scrollTop();
    var winBottom = winTop + $(window).height();
    var el = $('#skills');
    if(!el.length) return;
    var elTop = el.offset().top;
    if(winBottom > elTop + 50){
      $('#skills .progress-bar').each(function(){
        var $this = $(this);
        var p = $this.data('percent') || 0;
        $this.css('width',''+p+'%');
      });
      // remove handler after animation
      $(window).off('scroll.animateSkills');
    }
  }
  $(window).on('scroll.animateSkills', animateSkills);
  animateSkills(); // try once on load

  // simple contact form validation + fake submit
  $('#contactForm').on('submit', function(e){
    e.preventDefault();
    var name = $('#name').val().trim();
    var email = $('#email').val().trim();
    var message = $('#message').val().trim();
    var $alert = $('#formAlert');
    function showAlert(type, text){
      $alert.removeClass('success error').addClass(type).text(text).show();
    }
    if(!name || !email || !message){
      showAlert('error','Please complete all fields.');
      return;
    }
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRe.test(email)){
      showAlert('error','Please enter a valid email address.');
      return;
    }
    // simulate sending
    showAlert('success','Thanks '+name+' — your message was sent (simulated). I will contact you soon.');
    // reset form after a short delay
    setTimeout(function(){
      $('#contactForm')[0].reset();
    },1500);
  });
});
