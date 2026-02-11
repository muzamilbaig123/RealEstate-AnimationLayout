const loco = () => {
  gsap.registerPlugin(ScrollTrigger);

  // Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true
  });
  // each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
  locoScroll.on("scroll", ScrollTrigger.update);

  // tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
    }, // we don't have to define a scrollLeft because we're only scrolling vertically.
    getBoundingClientRect() {
      return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
    // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
    pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
  });

  // each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  // after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
  ScrollTrigger.refresh();

}
loco()



// page two Start 

var clutter = ""; // varibale banaya blank

document.querySelector("#page2>h1").textContent.split(" ").forEach((dets) => {
  clutter += `<span> ${dets} </span>`

  document.querySelector("#page2>h1").innerHTML = clutter;
})

gsap.to("#page2>h1>span", {
  ScrollTrigger: {
    trigger: `#page2>h1>span`,
    start: `top bottom`,
    end: `bottom top`,
    scroller: `#main`,
    scrub: .5,
    markers: true
  },
  stagger: .2,
  color: `#fff`
})

// page two completed scroll text white color 

// page 3 canvas started

function canvas() {

  const canvas = document.querySelector("#page3>canvas");
  const context = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;


  window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
  });

  function files(index) {
    var data = `
img/frames00007.png
img/frames00010.png
img/frames00013.png
img/frames00016.png
img/frames00019.png
img/frames00022.png
img/frames00025.png
img/frames00028.png
img/frames00031.png
img/frames00034.png
img/frames00037.png
img/frames00040.png
img/frames00043.png
img/frames00046.png
img/frames00049.png
img/frames00052.png
img/frames00055.png
img/frames00058.png
img/frames00061.png
img/frames00064.png
img/frames00067.png
img/frames00070.png
img/frames00073.png
img/frames00076.png
img/frames00079.png
img/frames00082.png
img/frames00085.png
img/frames00088.png
img/frames00091.png
img/frames00094.png
img/frames00097.png
img/frames00100.png
img/frames00103.png
img/frames00106.png
img/frames00109.png
img/frames00112.png
img/frames00115.png
img/frames00118.png
img/frames00121.png
img/frames00124.png
img/frames00127.png
img/frames00130.png
img/frames00133.png
img/frames00136.png
img/frames00139.png
img/frames00142.png
img/frames00145.png
img/frames00148.png
img/frames00151.png
img/frames00154.png
img/frames00157.png
img/frames00160.png
img/frames00163.png
img/frames00166.png
img/frames00169.png
img/frames00172.png
img/frames00175.png
img/frames00178.png
img/frames00181.png
img/frames00184.png
img/frames00187.png
img/frames00190.png
img/frames00193.png
img/frames00196.png
img/frames00199.png
img/frames00202.png
`;
    return data.split("\n")[index];
  }

  const frameCount = 67;

  const images = [];
  const imageSeq = {
    frame: 1,
  };

  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = files(i);
    images.push(img);
  }

  gsap.to(imageSeq, {
    frame: frameCount - 1,
    snap: "frame",
    ease: `none`,
    scrollTrigger: {
      scrub: .5,
      trigger: `#page3`,
      start: `top top`,
      end: `250% top`,
      scroller: `#main`,
    },
    onUpdate: render,
  });

  images[1].onload = render;

  function render() {
    scaleImage(images[imageSeq.frame], context);
  }

  function scaleImage(img, ctx) {
    var canvas = ctx.canvas;
    var hRatio = canvas.width / img.width;
    var vRatio = canvas.height / img.height;
    var ratio = Math.max(hRatio, vRatio);
    var centerShift_x = (canvas.width - img.width * ratio) / 2;
    var centerShift_y = (canvas.height - img.height * ratio) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  }
  ScrollTrigger.create({

    trigger: "#page3",
    pin: true,
    scroller: `#main`,
    start: `top top`,
    end: `250% top`,
  });
}
canvas()

// page 3 canvas completed

// page 4 started

var clutter = ""; // varibale banaya blank

document.querySelector("#page4>h1").textContent.split(" ").forEach((dets) => {
  clutter += `<span> ${dets} </span>`

  document.querySelector("#page4>h1").innerHTML = clutter;
})

gsap.to("#page4>h1>span", {
  ScrollTrigger: {
    trigger: `#page4>h1>span`,
    start: `top bottom`,
    end: `bottom top`,
    scroller: `#main`,
    scrub: .5,
    markers: true
  },
  stagger: .2,
  color: `#fff`
})

// page 4 Completed

// page 5 Started

function canvas1() {

  const canvas = document.querySelector("#page5>canvas");
  const context = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;


  window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
  });

  function files(index) {
    var data = `
  img/bridges00004.png
  img/bridges00007.png
  img/bridges00010.png
  img/bridges00013.png
  img/bridges00016.png
  img/bridges00019.png
  img/bridges00022.png
  img/bridges00025.png
  img/bridges00028.png
  img/bridges00031.png
  img/bridges00034.png
  img/bridges00037.png
  img/bridges00040.png
  img/bridges00043.png
  img/bridges00046.png
  img/bridges00049.png
  img/bridges00052.png
  img/bridges00055.png
  img/bridges00058.png
  img/bridges00061.png
  img/bridges00064.png
  img/bridges00067.png
  img/bridges00070.png
  img/bridges00073.png
  img/bridges00076.png
  img/bridges00079.png
  img/bridges00082.png
  img/bridges00085.png
  img/bridges00088.png
  img/bridges00091.png
  img/bridges00094.png
  img/bridges00097.png
  img/bridges00100.png
  img/bridges00103.png
  img/bridges00106.png
  img/bridges00109.png
  img/bridges00112.png
  img/bridges00115.png
  img/bridges00118.png
  img/bridges00121.png
  img/bridges00124.png
  img/bridges00127.png
  img/bridges00130.png
  img/bridges00133.png
  img/bridges00136.png
  img/bridges00139.png
  img/bridges00142.png
  img/bridges00145.png
  img/bridges00148.png
  img/bridges00151.png
  img/bridges00154.png
  img/bridges00157.png
  img/bridges00160.png
  img/bridges00163.png
  img/bridges00166.png
  img/bridges00169.png
  img/bridges00172.png
  img/bridges00175.png
  img/bridges00178.png
  img/bridges00181.png
  img/bridges00184.png
  img/bridges00187.png
  img/bridges00190.png
  img/bridges00193.png
  img/bridges00196.png
  img/bridges00199.png
  img/bridges00202.png
  `;
    return data.split("\n")[index];
  }

  const frameCount = 67;

  const images = [];
  const imageSeq = {
    frame: 1,
  };

  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = files(i);
    images.push(img);
  }

  gsap.to(imageSeq, {
    frame: frameCount - 1,
    snap: "frame",
    ease: `none`,
    scrollTrigger: {
      scrub: .5,
      trigger: `#page5`,
      start: `top top`,
      end: `250% top`,
      scroller: `#main`,
    },
    onUpdate: render,
  });

  images[1].onload = render;

  function render() {
    scaleImage(images[imageSeq.frame], context);
  }

  function scaleImage(img, ctx) {
    var canvas = ctx.canvas;
    var hRatio = canvas.width / img.width;
    var vRatio = canvas.height / img.height;
    var ratio = Math.max(hRatio, vRatio);
    var centerShift_x = (canvas.width - img.width * ratio) / 2;
    var centerShift_y = (canvas.height - img.height * ratio) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  }
  ScrollTrigger.create({

    trigger: "#page5",
    pin: true,
    scroller: `#main`,
    start: `top top`,
    end: `250% top`,
  });
}
canvas1()

// page 5 Completed
// page 6 Started
var clutter = ""; // varibale banaya blank

document.querySelector("#page6>h1").textContent.split(" ").forEach((dets) => {
  clutter += `<span> ${dets} </span>`

  document.querySelector("#page6>h1").innerHTML = clutter;
})

gsap.to("#page6>h1>span", {
  ScrollTrigger: {
    trigger: `#page6>h1>span`,
    start: `top bottom`,
    end: `bottom top`,
    scroller: `#main`,
    scrub: .5,
    markers: true
  },
  stagger: .2,
  color: `#fff`
})
// page 6 Completed

// page 7 started


function canvas2() {

  const canvas = document.querySelector("#page7>canvas");
  const context = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;


  window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
  });

  function files(index) {
    var data = `
  img/image-001.webp
  img/image-002.webp
  img/image-003.webp
  img/image-004.webp
  img/image-005.webp
  img/image-006.webp
  img/image-007.webp
  img/image-008.webp
  img/image-009.webp
  img/image-010.webp
  img/image-011.webp
  img/image-012.webp
  img/image-013.webp
  img/image-014.webp
  img/image-015.webp
  img/image-016.webp
  img/image-017.webp
  img/image-018.webp
  img/image-019.webp
  img/image-020.webp
  img/image-021.webp
  img/image-022.webp
  img/image-023.webp
  img/image-024.webp
  img/image-025.webp
  img/image-026.webp
  img/image-027.webp
  img/image-028.webp
  img/image-029.webp
  img/image-030.webp
  img/image-031.webp
  img/image-032.webp
  img/image-033.webp
  img/image-034.webp
  img/image-035.webp
  img/image-036.webp
  img/image-037.webp
  img/image-038.webp
  img/image-039.webp
  img/image-040.webp
  img/image-041.webp
  img/image-042.webp
  img/image-043.webp
  img/image-044.webp
  img/image-045.webp
  img/image-046.webp
  img/image-047.webp
  img/image-048.webp
  img/image-049.webp
  img/image-050.webp
  img/image-051.webp
  img/image-052.webp
  img/image-053.webp
  img/image-054.webp
  img/image-055.webp
  img/image-056.webp
  img/image-057.webp
  img/image-058.webp
  img/image-059.webp
  img/image-060.webp
  img/image-061.webp
  img/image-062.webp
  img/image-063.webp
  img/image-064.webp
  img/image-065.webp
  img/image-066.webp
  img/image-067.webp
  img/image-068.webp
  img/image-069.webp
  img/image-070.webp
  img/image-071.webp
  img/image-072.webp
  img/image-073.webp
  img/image-074.webp
  img/image-075.webp
  img/image-076.webp
  img/image-077.webp
  img/image-078.webp
  img/image-079.webp
  img/image-080.webp
  img/image-081.webp
  img/image-082.webp
  img/image-083.webp
  img/image-084.webp
  img/image-085.webp
  img/image-086.webp
  img/image-087.webp
  img/image-088.webp
  img/image-089.webp
  img/image-090.webp
  img/image-091.webp
  img/image-092.webp
  img/image-093.webp
  img/image-094.webp
  img/image-095.webp
  img/image-096.webp
  img/image-097.webp
  img/image-098.webp
  img/image-099.webp
  img/image-100.webp
  img/image-101.webp
  img/image-102.webp
  img/image-103.webp
  img/image-104.webp
  img/image-105.webp
  img/image-106.webp
  img/image-107.webp
  img/image-108.webp
  img/image-109.webp
  img/image-110.webp
  img/image-111.webp
  img/image-112.webp
  img/image-113.webp  
  img/image-114.webp  
  img/image-115.webp  
  img/image-116.webp  
  img/image-117.webp  
  img/image-118.webp  
  img/image-119.webp  
  img/image-120.webp  
  img/image-121.webp  
  img/image-122.webp  
  img/image-123.webp  
  img/image-124.webp  
  img/image-125.webp  
  img/image-126.webp  
  img/image-127.webp  
  img/image-128.webp  
  img/image-129.webp  
  img/image-130.webp  
  img/image-131.webp  
  img/image-132.webp  
  img/image-133.webp  
  img/image-134.webp  
  img/image-135.webp  
  img/image-136.webp  
  `;
    return data.split("\n")[index];
  }

  const frameCount = 136;

  const images = [];
  const imageSeq = {
    frame: 1,
  };

  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = files(i);
    images.push(img);
  }

  gsap.to(imageSeq, {
    frame: frameCount - 1,
    snap: "frame",
    ease: `none`,
    scrollTrigger: {
      scrub: .5,
      trigger: `#page7`,
      start: `top top`,
      end: `250% top`,
      scroller: `#main`,
    },
    onUpdate: render,
  });

  images[1].onload = render;

  function render() {
    scaleImage(images[imageSeq.frame], context);
  }

  function scaleImage(img, ctx) {
    var canvas = ctx.canvas;
    var hRatio = canvas.width / img.width;
    var vRatio = canvas.height / img.height;
    var ratio = Math.max(hRatio, vRatio);
    var centerShift_x = (canvas.width - img.width * ratio) / 2;
    var centerShift_y = (canvas.height - img.height * ratio) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  }
  ScrollTrigger.create({

    trigger: "#page7",
    pin: true,
    scroller: `#main`,
    start: `top top`,
    end: `250% top`,
  });
}
canvas2()


// page 7 Completed


