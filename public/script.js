
gsap.to(".head", {
    x: -100,
    duration: 1.2,
    opacity: 0,
     scrollTrigger: {
        trigger: ".page2",
        start: "top 80%",
        scrub :2
        // end: "bottom bottom"
    }
})
gsap.to(".title", {
  x: 100,
  opacity: 0,
  duration: 1.2,
  scrollTrigger: {
    trigger: ".page2",
    start: "top 80%",
    scrub :2
  }
});
gsap.to(".pannel" ,{
    scrollTrigger: {
        trigger: ".content",
        start: "top top",
        end: "bottom bottom",
        scrub: 2
    },
    xPercent: -200,
})
// gsap.from(".box1" ,{
//     y: 70,
//     opacity: 0,
//     duration: 0.8,
//     backgroundColor: "#000",
//     scrollTrigger: {
//         trigger: ".page2",
//         start: "top 30%",
//         scrub:2
//     }
// })
// gsap.from(".page3 .box", {
//     x: 100,
//     opacity: 0,
//     duration: 0.8,
//     scrollTrigger: {
//         trigger: ".page3",
//         start: "top 20%",
//         scrub:2 
//     }
// })

// gsap.to(idhaar vo rhega jisko animate krna h,{jo jo likhna h vo scrolltrigger: {trigger: mtlb maanlo mujhe page2 pe jaane pr trigger chahiye element to .page2} })