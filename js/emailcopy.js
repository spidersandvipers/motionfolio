gsap.registerPlugin(ScrollTrigger);

function copyEmail() {
  // Get the text field
  var copyText = document.getElementById("email-input");

  // Select the text field
  copyText.select();
  copyText.setSelectionRange(0, 99999); // For mobile devices

  // Copy the text inside the text field
  navigator.clipboard.writeText(copyText.value);

  // Get the #change-copy div
  var copyDiv = document.getElementById("change-copy");

  // Change the text to "COPIED"
  copyDiv.innerText = "COPIED! (TO CLIPBOARD)";

  // Revert back to original text after 30 seconds
  setTimeout(function() {
    copyDiv.innerText = "COPY TO CLIPBOARD";
  }, 30000);
}

$(document).ready(function() {

  document.querySelector('.logo').addEventListener('click', function() {
    window.location.href = 'index.html';
  });

  // Retrieve the theme mode from localStorage
  var savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    $('html').attr('data-theme', savedTheme);
  }

  //LOADING SCREEN ANIM
  setTimeout(function() {
    $('.loading-screen').addClass("loading-screen-fade");
}, 400);

  setTimeout(function() {
    $('.loading-screen').addClass("loading-screen-disabled");
},800);

setTimeout(function() {
  $('#top').addClass("vh-screenx2");
},1200);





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




      // Refresh the ScrollTrigger with a timeout delay

});

