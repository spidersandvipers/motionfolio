
// SCROLL TRIGGER MARKERS
ScrollTrigger.defaults({
    markers: false,
});

//  Nonfi Hero Entrance

const slideNonfiRight = new IntersectionObserver ((entries) => {
    entries.forEach ((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('nonfi-right-active');
        }

    } );
});

const grabNonfiRight = document.querySelectorAll('.hero-nonfi-right');
grabNonfiRight.forEach ((el) => slideNonfiRight.observe(el)); 

const slideNonfiLeft = new IntersectionObserver ((entries) => {
    entries.forEach ((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('nonfi-left-active');
        }

    } );
});

const grabNonfiLeft = document.querySelectorAll('.hero-nonfi-left');
grabNonfiLeft.forEach ((el) => slideNonfiLeft.observe(el)); 
//MARKER



//Navigation bar

const showAnim = gsap.from('.master-header', { 
    yPercent: -100,
    paused: true,
    duration: 0.2
  }).progress(1);
  
  ScrollTrigger.create({
    start: "top top",
    end: 4800,
    onUpdate: (self) => {
        if (self.direction === -1) {
            showAnim.play()
        } else {
            showAnim.reverse()
        }
    }
  });

//RX7

gsap.registerPlugin(ScrollTrigger);

gsap.from(".rx7", {
    scrollTrigger: {
        trigger: ".rx7",
        start: "top bottom",
        end: "bottom 30%",
        
        scrub: 0.8,

    },
    xPercent: 100,

});

//check it

gsap.from(".checkitmid", {
    scrollTrigger: {
        trigger: ".checkitmid",
        start: "top 95%",
        end: "top 25%",
        
        scrub: 0.8,
        
    },
    xPercent: -120,

});
//Scroll to Home SCROLL TO STUFF

gsap.registerPlugin(ScrollToPlugin);

function scrollToHome(){    
    gsap.to(window, {duration: 1, scrollTo:{y: 0}})};

//scroll to About

function scrollToAbout(){    
    gsap.to(window, {duration: 1, scrollTo:{y: "#aboutsection"}})};

//scroll to About

function scrollToGallery(){    
    gsap.to(window, {duration: 1, scrollTo:{y: "#gallerysection"}})};

//scroll Prices

function scrollToPrices(){    
    gsap.to(window, {duration: 1, scrollTo:{y: "#hiresection"}})};
//scroll contact info
function scrollToContact(){    
    gsap.to(window, {duration: 1, scrollTo:{y: "#footersec"}})};

// GALLERY

var gallerywindow = document.querySelector('.active-img');
var images = ['spinewavecardesign-1.jpg', 'spinewavecardesign-2.jpg', 'spinewavecardesign-3.jpg','spinewavecardesign-4.jpg','spinewavecardesign-5.jpg','spinewavecardesign-6.jpg','spinewavecardesign-7.jpg','spinewavecardesign-8.jpg','spinewavecardesign-9.jpg','spinewavecardesign-10.jpg','spinewavecardesign-11.jpg','spinewavecardesign-12.jpg','spinewavecardesign-13.jpg','spinewavecardesign-14.jpg', 'spinewavecardesign-15.jpg', 'spinewavecardesign-16.jpg', 'spinewavecardesign-17.jpg'];
var i = 0;

function back(){
	if(i <= 0) i = images.length;	
	i--;
	return setImg();			 
}

function next(){
	if(i >= images.length-1) i = -1;
	i++;
	return setImg();			 
}

function setImg(){
	return gallerywindow.setAttribute('src', "gallery/"+images[i]);
	
}


// Gallery anim

gsap.from(".gallerywindow", {
    scrollTrigger: {
        trigger: ".gallerywindow",
        start: "top bottom",
        end: "top 20%",
        
        scrub: 0.8,

    },
    xPercent: 100,

});


// About us Anim

gsap.from(".arrow", {
    scrollTrigger: {
        trigger: ".arrow",
        start: "top 80%",
        end: "top 20%",
        
        scrub: 0.8,

    },
    scaleY: 0,
    transformOrigin: "right top",

});

//sticker pops


gsap.from(".fastaf", {
    scrollTrigger: {
        trigger: ".fastaf",
        start: "top 80%",
        end: "top 75%",
        
        toggleActions: "play resume reverse none"
    
    },
    scale: 0,
    rotation: -30
});

gsap.from(".star", {
    scrollTrigger: {
        trigger: ".star",
        start: "top 70%",
        end: "top 65%",
        
        toggleActions: "play resume reverse none"

    },
    scale: 0,
    rotation: 30
});

gsap.from(".spine", {
    scrollTrigger: {
        trigger: ".spine",
        start: "top 70%",
        end: "top 65%",
        
        toggleActions: "play resume reverse none"

    },
    scale: 0,
    rotation: -30
});

gsap.from(".fallingstar", {
    scrollTrigger: {
        trigger: ".fallingstar",
        start: "top 80%",
        end: "top 70%",
        
        toggleActions: "play resume reverse none"

    },
    scale: 0,
    rotation: 30

});

gsap.from(".spikey", {
    scrollTrigger: {
        trigger: ".spikey",
        start: "top 70%",
        end: "top 65%",
        
        toggleActions: "play resume reverse none"

    },
    scale: 0,
    rotation: -30,
});

gsap.from(".spinewave", {
    scrollTrigger: {
        trigger: ".spinewave",
        start: "top 80%",
        end: "top 70%",
        
        toggleActions: "play resume reverse none"

    },
    scale: 0,
    rotation: 30,
});

gsap.from(".inertia", {
    scrollTrigger: {
        trigger: ".inertia",
        start: "top 80%",
        end: "top 70%",
        
        toggleActions: "play resume reverse none"

    },
    scale: 0,
    rotation: -10,
    

});

// send chills

gsap.from(".chills", {
    scrollTrigger: {
        trigger: ".spinewave",
        start: "top 80%",
        end: "top 40%",
        
        scrub: 0.8,

    },
    xPercent: -100,

});

// BIG rx7

gsap.from(".largerx7lol", {
    scrollTrigger: {
        trigger: ".largerx7lol",
        start: "top bottom",
        end: "bottom center",
        scrub: 0.8,

    },
    xPercent: -150,

});

// BIG rx7

gsap.from(".customerwords", {
    scrollTrigger: {
        trigger: ".customerwords",
        start: "top bottom",
        end: "bottom center",
        scrub: 0.8,

    },
    xPercent: 100,

});

//review slide in

gsap.from(".review1", {
    scrollTrigger: {
        trigger: ".review1",
        start: "top bottom",
        end: "bottom center",
        scrub: 2,

    },
    xPercent: -100,

});

gsap.from(".review2", {
    scrollTrigger: {
        trigger: ".review2",
        start: "top bottom",
        end: "bottom center",
        scrub: 1.4,

    },
    xPercent: -100,

});

gsap.from(".review3", {
    scrollTrigger: {
        trigger: ".review3",
        start: "top bottom",
        end: "bottom center",
        scrub: 0.8,

    },
    xPercent: -100,

});


gsap.from(".hire-section", {
    scrollTrigger: {
        trigger: ".hire-section",
        start: "top bottom",
        end: "top center",
        scrub: 0.8,

    },
    xPercent: 100,

});