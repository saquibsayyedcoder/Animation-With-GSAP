// gsap.to(".box1", {
//     x:1000,
//     duration:2,
//     delay:1,
//     rotate:360,
//     backgroundColor:"blue",
//     borderRadius:"50%",

// })
// gsap.from(".box2", {
//     x:1000,
//     duration:2,
//     delay:1,
//     rotate:360,
//     backgroundColor:"blue",
//     borderRadius:"50%",

// })

// gsap.from('h1', {
//     opacity:0,
//     duration:2,
//     delay:1,
//     y:30,
//     stagger:0.3,
//     color:"cyan"
// })
// gsap.to(".box1", {
//     x:1200,
//     duration:1,
//     delay:1,
//     rotate:360,
   
// })
// gsap.to(".box2", {
//     x:1500,
//     duration:1.5,
//     delay:2.5,
//     backgroundColor:"orange",

// })
// gsap.to(".box3", {
//     x:1500,
//     duration:1.5,
//     delay:4,
//     borderRadius:"50%",


// })

// var tl = gsap.timeline()
// tl.to(".box1", {x:1200, duration:1, rotate:360,})
// tl.to(".box2", {x:1500, duration:1.5, backgroundColor:"orange",})
// tl.to(".box3", {x:1500, duration:1.5,  borderRadius:"50%",})

var tl = gsap.timeline()

tl.from("h2", {
    y:-20,
    opacity:0,
    duration:1,
    delay:0.5,
})
tl.from("h4", {
    y:-20,
    opacity:0,
    duration:1,
   stagger:0.3
})
tl.from("h1", {
  y:20,
  opacity:0,
  duration:0.5,
  scale:0.2
})