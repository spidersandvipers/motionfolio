gsap.registerPlugin(ScrollTrigger);

$(document).ready(function() {

  document.querySelector('.logo').addEventListener('click', function() {
    window.location.href = '/index.html';
  });

  // Retrieve the theme mode from localStorage
  var savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    $('html').attr('data-theme', savedTheme);
  }

  //LOADING SCREEN ANIM
// setTimeout(function() {
//   locoScroll.stop();
// }, 0); // adjust the timeout value as needed
// setTimeout(function() {
//   $('#top').removeClass("vh-screenx2");
// },10);
//
  setTimeout(function() {
    $('.loading-screen').addClass("loading-screen-fade");
}, 400);

  setTimeout(function() {
    $('.loading-screen').addClass("loading-screen-disabled");
},800);

setTimeout(function() {
  $('#top').addClass("vh-screenx2");
},1200);

setTimeout(function() {
  locoScroll.start();
}, 2200); // adjust the timeout value as needed

setTimeout(function() {
  $('.sel-works-text').removeClass("sel-works-text-inactive");
},1800);





    //LOADING SCREEN END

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
    


    const navBar = document.querySelector('.nav-bar');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      const scrollDirection = currentScrollY > lastScrollY ? 'down' : 'up';
    
      if (scrollDirection === 'down') {
        navBar.classList.add('nav-bar-inactive');
      } else if (scrollDirection === 'up') {
        navBar.classList.remove('nav-bar-inactive');
      }
    
      lastScrollY = currentScrollY;
    });

    ScrollTrigger.create({
        start: "top 5%",
        end: "top 10%",
        trigger: "#footermain",

        scrub: 1,
        //toggleClass: { className: "nav-bar-alt-active", targets: "#navbaralt" }
        onEnter: () => {
          document.querySelector(".nav-bar-alt").classList.add("nav-bar-alt-active");
        },
        onLeaveBack: () => {
          document.querySelector(".nav-bar-alt").classList.remove("nav-bar-alt-active");
        }
      });


      // Refresh the ScrollTrigger with a timeout delay

/*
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
            
      */
      /* bruh */


    /* HAMBURGER MENU SCRIPTS START */

    $(".ho-text").on({
        mouseenter: function() {
            $(".ho-effect").addClass("menu-effect-active");
            $(".ho-shadow").addClass("shadow-active");

        },
        mouseleave: function() {
            $(".ho-effect").removeClass("menu-effect-active");
            $(".ho-shadow").removeClass("shadow-active");
        }
      });


    $(".pr-text").on({
        mouseenter: function() {
            $(".pr-effect").addClass("menu-effect-active");
            $(".pr-shadow").addClass("shadow-active");
        },
        mouseleave: function() {
            $(".pr-effect").removeClass("menu-effect-active");
            $(".pr-shadow").removeClass("shadow-active");
        }
      });

    $(".ga-text").on({
        mouseenter: function() {
            $(".ga-effect").addClass("menu-effect-active");
            $(".ga-shadow").addClass("shadow-active");
        },
        mouseleave: function() {
            $(".ga-effect").removeClass("menu-effect-active");
            $(".ga-shadow").removeClass("shadow-active");
        }
      });

    $(".ab-text").on({
        mouseenter: function() {
            $(".ab-effect").addClass("menu-effect-active");
            $(".ab-shadow").addClass("shadow-active");
        },
        mouseleave: function() {
            $(".ab-effect").removeClass("menu-effect-active");
            $(".ab-shadow").removeClass("shadow-active");
        }
      });

    $(".co-text").on({
        mouseenter: function() {
            $(".co-effect").addClass("menu-effect-active");
            $(".co-shadow").addClass("shadow-active");
        },
        mouseleave: function() {
            $(".co-effect").removeClass("menu-effect-active");
            $(".co-shadow").removeClass("shadow-active");
        }
      });


      $(".close-button").on("click", function() {
        setTimeout(function() {
          locoScroll.start();
        }, 40); // adjust the timeout value as needed
        // Your jQuery function code here
        $('.menu-container').addClass('menu-container-disabled');
        $('.select-effect-box').removeClass('select-effect-box-open');
        $('.menu-el-box').removeClass('menu-el-box-open');
        $('.mel-text').addClass('mel-text-hidden');
        setTimeout(function() {
            $('#myElement').addClass('class2');
}, 500);
      });

      $(".switch-box").on("click", function() {
        setTimeout(function() {
          locoScroll.stop();
        }, 40); // adjust the timeout value as needed
        // Your jQuery function code here
        $('.menu-container').removeClass('menu-container-disabled');
        $('.select-effect-box').addClass('select-effect-box-open');
        $('.menu-el-box').addClass('menu-el-box-open');
        $('.ho-text').removeClass('mel-text-hidden');
        setTimeout(function() {
            $('.ho-text').removeClass('mel-text-hidden');
}, 50);
setTimeout(function() {
    $('.pr-text').removeClass('mel-text-hidden');
}, 150);
setTimeout(function() {
    $('.ga-text').removeClass('mel-text-hidden');
}, 250);
setTimeout(function() {
    $('.ab-text').removeClass('mel-text-hidden');
}, 350);
setTimeout(function() {
    $('.co-text').removeClass('mel-text-hidden');
}, 450);
      });
    

    /* HAMBURGER MENU SCRIPTS END */
/*

    gsap.to('#vh-s1', {
      paddingLeft: 0,
      paddingRight: 0,
      paddingBottom: 0,
      paddingTop: 0,
      ease : "none",
      scrollTrigger: {
          trigger: "#vh-s1",
          start: "top center",
          end: "center bottom",
          scrub: true,
          markers: true,
          invalidateOnRefresh: true,


      },
      }
  ) */




      // Initialize the ScrollTrigger
        gsap.to('#vh-s1', {
        paddingLeft: 0,
        paddingRight: 0,
        paddingBottom: 0,
        paddingTop: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".sel-works-content-box",
          start: "top center",
          end: "75% center",
          scrub: true,
        },
      });
      



        gsap.to('.square-bg-rot', {
        paddingLeft: 80,
        ease : "none",
        scrollTrigger: {
            trigger: "#vh-s1",
            start: "top-=50% top",
            end: "center bottom",
            scrub: true,

        },
        }
    )

    gsap.from('.about-text-box', {
        x: -100,
        ease : "circ.out",
        duration : 2,
        scrollTrigger: {
            trigger: ".about-text-box",
            start: "top bottom",
            scrub: false,

            toggleActions: "restart none none restart",

        },
        }
    )

    gsap.from('#softwarebox', {
        x: -100,
        ease : "circ.out",
        duration : 0.3,
        scrollTrigger: {
            trigger: ".skills-box",
            start: "top bottom",
            scrub: false,

            toggleActions: "restart none none restart",

        },
        }
    )

    gsap.from('#skillbox', {
        x: -100,
        ease : "circ.out",
        duration : 0.5,
        scrollTrigger: {
            trigger: ".skills-box",
            start: "top bottom",
            scrub: false,

            toggleActions: "restart none none restart",

        },
        }
    )


    gsap.from('.what-ido-text', {

      ease : "none",
      duration : 1.6,
      scrollTrigger: {
          trigger: ".what-ido-screen",
          start: "5% bottom",
          scrub: false,

          toggleActions: "restart none none restart",
          onEnter: () => {
            document.querySelector('.what-ido-text').classList.remove('what-ido-text-inactive');
          },
          onLeaveBack: () => {
            document.querySelector('.what-ido-text').classList.add('what-ido-text-inactive');
          },
      },
      }
  )
    gsap.from('.soft-title', {

      ease : "none",
      duration : 1.6,
      scrollTrigger: {
          trigger: ".softwares-screen",
          start: "30% bottom",
          scrub: false,

          toggleActions: "restart none none restart",
          onEnter: () => {
            document.querySelector('.soft-title').classList.remove('soft-title-inactive');
          },
          onLeaveBack: () => {
            document.querySelector('.soft-title').classList.add('soft-title-inactive');
          },
      },
      }
  )
    gsap.from('#ido-gd', {
      x: -100,
      ease : "circ.out",
      duration : 1.6,
      scrollTrigger: {
          trigger: ".what-ido-screen",
          start: "5% bottom",
          scrub: false,

          toggleActions: "restart none none restart",

      },
      }
  )

    gsap.from('#ido-ui', {
      x: 100,
      ease : "circ.out",
      duration : 1.6,
      scrollTrigger: {
          trigger: ".what-ido-screen",
          start: "5% bottom",
          scrub: false,

          toggleActions: "restart none none restart",

      },
      }
  )
    gsap.from('#ido-phot', {
      x: 150,
      ease : "circ.out",
      duration : 2,
      scrollTrigger: {
          trigger: ".what-ido-screen",
          start: "5% bottom",
          scrub: false,

          toggleActions: "restart none none restart",

      },
      }
  )
    gsap.from('#ido-media', {
      x: -150,
      ease : "circ.out",
      duration : 2,
      scrollTrigger: {
          trigger: ".what-ido-screen",
          start: "5% bottom",
          scrub: false,

          toggleActions: "restart none none restart",

      },
      }
  )
    
    


/*  SEL WORKS START  

    gsap.from('#swi1', {
        x: -100,
        ease : "circ.out",
        duration : 1.1,
        scrollTrigger: {
            trigger: ".sel-works-box",
            start: "top 80%",
            scrub: false,
            toggleActions: "restart none none restart",

        },
        }
    )

    gsap.from('#swi2', {
        x: -100,
        ease : "circ.out",
        duration : 0.9,
        scrollTrigger: {
            trigger: ".sel-works-box",
            start: "top 80%",
            scrub: false,
            toggleActions: "restart none none restart",

        },
        }
    )

    gsap.from('#swi3', {
        x: -100,
        ease : "circ.out",
        duration : 0.7,
        scrollTrigger: {
            trigger: ".sel-works-box",
            start: "top 80%",
            scrub: false,
            toggleActions: "restart none none restart",

        },
        }
    )

    gsap.from('#swi4', {
        x: -100,
        ease : "circ.out",
        duration : 0.5,
        scrollTrigger: {
            trigger: ".sel-works-box",
            start: "top 80%",
            scrub: false,
            toggleActions: "restart none none restart",

        },
        }
    )

/*  SEL WORKS END  */


    gsap.from('.footer', {
        paddingLeft: 0,
        paddingRight: 0,
        paddingTop: 0,
        ease : "none",
        scrollTrigger: {
            trigger: ".footer",
            start: "top center",
            end: "bottom bottom",
            scrub: true,

        },
        }
    )

    gsap.from('.contact-box', {
        paddingRight: 30,
        paddingTop: 100,
        ease : "none",
        scrollTrigger: {
            trigger: "#footermain",
            start: "top-=50% top",
            end: "bottom bottom",
            scrub: true,

        },
        }
    )

    gsap.from('.about-me-effect-box', {
      xPercent: 60,
      ease : "none",
      scrollTrigger: {
          trigger: ".about-me-screen",
          start: "5% bottom",
          end: "80% bottom",
          scrub: 1,
          toggleActions: "restart none none restart",
          onEnter: () => {
            document.querySelector('.about-me-text-text').classList.remove('about-me-text-text-inactive');
          },
          onLeaveBack: () => {
            document.querySelector('.about-me-text-text').classList.add('about-me-text-text-inactive');
          },

      },
      }
  )
  



    const aboutsection = document.getElementById('aboutsection');
    const herotop = document.getElementById('top');
    const contactsection = document.getElementById('footermain')

    function scrollTo(params) {
        const { target, options } = params;
        locoScroll.scrollTo(target, options);
    }
    

/*
    $('.ho-text').click(function() {
        scrollTo({ target: herotop, options: {
          duration: 4,
        } });
      });   */


    $('.ab-text').click(function() {

        // CLOSE ANIM
        setTimeout(function() {
          locoScroll.start();
        }, 0); 
        $('.menu-container').addClass('menu-container-disabled');
        $('.select-effect-box').removeClass('select-effect-box-open');
        $('.menu-el-box').removeClass('menu-el-box-open');
        $('.mel-text').addClass('mel-text-hidden');
        setTimeout(function() {
            $('#myElement').addClass('class2');
    }, 500);
        // CLOSE ANIM END
        setTimeout(function() {
          scrollTo({ target: aboutsection, options: {
            duration: 2,
        } });
        }, 40); 

    });

    $('.co-text').click(function() {

        // CLOSE ANIM
        setTimeout(function() {
          locoScroll.start();
        }, 0); 
        $('.menu-container').addClass('menu-container-disabled');
        $('.select-effect-box').removeClass('select-effect-box-open');
        $('.menu-el-box').removeClass('menu-el-box-open');
        $('.mel-text').addClass('mel-text-hidden');
        setTimeout(function() {
            $('#myElement').addClass('class2');
    }, 500);
        // CLOSE ANIM END
    
        setTimeout(function() {
          scrollTo({ target: contactsection, options: {
            duration: 2,
        } });
        }, 40); 
    });

    $(function() {
        var addDelay = 100; // 1 second delay before adding class
        var removeDelay = 400; // 1 second delay before removing class
        var cycleDelay = 3000; // 2 second delay before repeating cycle
        var elements = ['#f-email', '#f-linkedin', '#f-behance'];
      
        function animateSocialLinks(index) {
          if (index >= elements.length) {
            setTimeout(function() {
              animateSocialLinks(0); // reset to first element after cycle delay
            }, cycleDelay);
            return;
          }
          $(elements[index]).addClass('social-links-hey-active');
          setTimeout(function() {
            $(elements[index]).removeClass('social-links-hey-active');
          }, removeDelay);
          setTimeout(function() {
            animateSocialLinks(index + 1); // move to next element
          }, addDelay);
        }
      
        animateSocialLinks(0); // start with first element
      });

      $(function() {
        var addDelay = 100; // 1 second delay before adding class
        var removeDelay = 300; // 1 second delay before removing class
        var cycleDelay = 1000; // 2 second delay before repeating cycle
        var elements = ['.ho-effect','.pr-effect' , '.ga-effect','.ab-effect' ,'.co-effect', ];
      
        function animateSocialLinks(index) {
          if (index >= elements.length) {
            setTimeout(function() {
              animateSocialLinks(0); // reset to first element after cycle delay
            }, cycleDelay);
            return;
          }
          $(elements[index]).addClass('menu-effect-active-alt');
          setTimeout(function() {
            $(elements[index]).removeClass('menu-effect-active-alt');
          }, removeDelay);
          setTimeout(function() {
            animateSocialLinks(index + 1); // move to next element
          }, addDelay);
        }
      
        animateSocialLinks(0); // start with first element
      });


      $(function() {
        var addDelay = 100; // 1 second delay before adding class
        var removeDelay = 300; // 1 second delay before removing class
        var cycleDelay = 1000; // 2 second delay before repeating cycle
        var elements = ['#wave1', '#wave2', '#wave3', '#wave4', '#wave5', '#wave6', '#wave7', '#wave8', '#wave9', '#wave10',  ];
      
        function animateSocialLinks(index) {
          if (index >= elements.length) {
            setTimeout(function() {
              animateSocialLinks(0); // reset to first element after cycle delay
            }, cycleDelay);
            return;
          }
          $(elements[index]).addClass('cool-wave-active');
          setTimeout(function() {
            $(elements[index]).removeClass('cool-wave-active');
          }, removeDelay);
          setTimeout(function() {
            animateSocialLinks(index + 1); // move to next element
          }, addDelay);
        }
      
        animateSocialLinks(0); // start with first element
      });


      $(function() {
        var addDelay = 300; // 1 second delay before adding class
        var removeDelay = 300; // 1 second delay before removing class
        var cycleDelay = 5000; // 2 second delay before repeating cycle
        var elements = ['#ido-gd', '#ido-ui', '#ido-media', '#ido-phot',  ];
      
        function animateSocialLinks(index) {
          if (index >= elements.length) {
            setTimeout(function() {
              animateSocialLinks(0); // reset to first element after cycle delay
            }, cycleDelay);
            return;
          }
          $(elements[index]).addClass('ido-box-active');
          setTimeout(function() {
            $(elements[index]).removeClass('ido-box-active');
          }, removeDelay);
          setTimeout(function() {
            animateSocialLinks(index + 1); // move to next element
          }, addDelay);
        }
      
        animateSocialLinks(0); // start with first element
      });


      // Refresh the ScrollTrigger with a timeout delay

});

