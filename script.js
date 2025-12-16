const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});      



function videoconAnimation()
{
var videocon= document.querySelector("#video-container");
var playbtn=document.querySelector("#play");
videocon.addEventListener("mouseenter",function(){
   gsap.to(playbtn,{
    scale:1,
    opacity:1
   })
   })
videocon.addEventListener("mouseleave",function(){
   gsap.to(playbtn,{
    scale:0,
    opacity:0
   })
})
videocon.addEventListener("mousemove",function(dets){
   gsap.to(playbtn,{
    left:dets.x-40,
    top:dets.y-30
   })
})

}
videoconAnimation()



function loadinganimation()
{
    gsap.from("#page1 h1",{
    y:100,
    opacity:0,
    delay:0.5,
    duration:0.9,
    stagger:0.3
})
    gsap.from("#page1 #video-container",{
    scale:0.9,
    opacity:0,
    delay:1.3,
    duration:0.5,
})
}
loadinganimation()


document.addEventListener("mousemove",function(dets){
    gsap.to(".cursor",{
        left:dets.x-150,
        top:dets.y-140,
    })
})
document.querySelectorAll("#book").forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        gsap.to(".cursor",{
           scale:1,
           opacity:0.3
        })
    })
    elem.addEventListener("mouseleave",function(){
        gsap.to(".cursor",{
            scale:0,
            opacity:0
        })
    })
})



function loading()
{
        gsap.from(".card img",{
        y:100,
        opacity:0,
        delay:0.5,
        duration:0.9,
        stagger:1.5
})
}
loading()