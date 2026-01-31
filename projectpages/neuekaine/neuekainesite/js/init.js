gsap.registerPlugin(ScrollTrigger);

$(document).ready(function() {

  // Retrieve the theme mode from localStorage
  var savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    $('html').attr('data-theme', savedTheme);
  }

  $('#switch-box').click(function() {
    var currentTheme = $('html').attr('data-theme');
    var newTheme = (currentTheme === 'dark') ? 'light' : 'dark';
    $('html').attr('data-theme', newTheme);
    
    // Store the selected theme mode in localStorage
    localStorage.setItem('theme', newTheme);
  });

    let locoScroll = new LocomotiveScroll({
        el: document.querySelector('[data-scroll-container]'),
        smooth: true,
        lenisOptions: {
            lerp: 0.1,
            smoothWheel: true,
            wheelMultiplier: 1.5
        }
    });


    Splitting({
        target: ".abc",
        by: "chars"
      });
      
      chars = document.getElementsByClassName('char');
      
      const timeAnim = 0.6;
      
      gsap.to(chars, {
          '--abcwght': 400,
          duration: timeAnim,
        repeat: -1,
       
          stagger: {
              yoyo: true,
          from: 'start',
              each: 0.1,
          repeat: 1
          },
          ease: 'sine.out'
      });


      $('.weights > div').click(function() {
        var fontWeight = $(this).data('weight');
        
        // Update font weight of #variable-test
        $('#variable-test').css('font-weight', fontWeight);
        
        // Update active class
        $('.weight-active').removeClass('weight-active');
        $(this).addClass('weight-active');
      });

      /* thank u */

      $('#sliderWeight').on('input', function() {
        $('#sliderValueWeight').text($(this).val());
      });
      
      $('#sliderSize').on('input', function() {
        $('#sliderValueSize').text($(this).val());
      });
      
      $('#sliderLineHeight').on('input', function() {
        $('#sliderValueLineHeight').text($(this).val());
      });
      
      $('#sliderWeight').on('input', function() {
        var weightValue = $(this).val();
        $('#sliderValueWeight').text(weightValue);
        $('#rangeAffectThisText').css('font-weight', weightValue);
      });
      
      $('#sliderSize').on('input', function() {
        var sizeValue = $(this).val();
        $('#sliderValueSize').text(sizeValue);
        $('#rangeAffectThisText').css('font-size', sizeValue + 'px');
      });
      
      $('#sliderLineHeight').on('input', function() {
        var letterSpacingValue = $(this).val();
        $('#sliderValueLineHeight').text(letterSpacingValue);
        $('#rangeAffectThisText').css('letter-spacing', letterSpacingValue + 'px');
    });

      /* bruh */

    gsap.to('#vh-s1', {
        paddingLeft: 0,
        paddingRight: 0,
        paddingBottom: 0,
        ease : "none",
        scrollTrigger: {
            trigger: "#vh-s1",
            start: "top-=50% top",
            end: "bottom bottom",
            scrub: true,

        },
        }
    )

    gsap.to('#dark-bg3', {
        paddingLeft: 0,
        paddingRight: 0,
        ease : "none",
        scrollTrigger: {
            trigger: "#dark-bg3",
            start: "top-=50% top",
            end: "bottom bottom",
            scrub: true,
  
        },
        }
    )

    gsap.to('#vh-s5', {
        paddingLeft: 0,
        paddingRight: 0,
        paddingTop: 0,
        ease : "none",
        scrollTrigger: {
            trigger: "#vh-s5",
            start: "top-=50% top",
            end: "bottom bottom",
            scrub: true,

        },
        }
    )

    gsap.from('#mark', {
        y: -120,
        ease : "easein",
        scrollTrigger: {
            trigger: ".mark-title",
            start: "top bottom",
            end: "bottom+=70% 30%",
            scrub: true,

        },
        }
    )

    gsap.from('#of', {
        y: -80,
        ease : "easein",
        scrollTrigger: {
            trigger: ".mark-title",
            start: "top bottom",
            end: "bottom+=70% 30%",
            scrub: true,

        },
        }
    )
    gsap.from('#cain', {
        y: -40,
        ease : "easein",
        scrollTrigger: {
            trigger: ".mark-title",
            start: "top bottom",
            end: "bottom+=70% 30%",
            scrub: true,

        },
        }
    )

    const thefooter = document.getElementById('vh-s5');
    const herotop = document.getElementById('top');

    function scrollTo(params) {
        const { target, options } = params;
        locoScroll.scrollTo(target, options);
    }
    


    $('#dwnld-btn').click(function() {
        scrollTo({ target: thefooter, options: {
          duration: 4,
        } });
      });

      $('#back-top').click(function() {
        scrollTo({ target: herotop, options: {
            duration: 2,
        } });
      });

});
