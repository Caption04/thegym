//////////////////////////////////////////
//PAGE LOADING SCREEN               /////
/////////////////////////////////////////

window.onload = function() {
    // Once the page has loaded, hide the loading screen and show the content
    document.getElementById('loading-screen').style.display = 'none';
    document.querySelector('.hero').style.display = 'flex';
    timeUp();
  };



//////////////////////////////////////////
// HERO SECTION START               //////
//////////////////////////////////////////

window.addEventListener("DOMContentLoaded" ,() => {
    randomizeShards();
    countUpWithPlus(250, 5, 'counter1');  // Count to 1000 in 5 seconds for counter1
    countUpWithPlus(10, 3, 'counter2');   // Count to 500 in 3 seconds for counter2
    countUpWithPlus(25, 6, 'counter3');  // Count to 2000 in 6 seconds for counter3
})


// Movements for background Shards
function randomizeShards() {
    const shards = document.querySelectorAll('.shard');

    // Targeting css stylsheet for styles
    let targetSheet;
    for (let sheet of document.styleSheets) {
    if (sheet.href && sheet.href.includes("index.css")) {
        targetSheet = sheet;
        break;
    }
    }

    shards.forEach((shard, index) => {
      const animationName = `moveShard${index}`; // Unique name per shard
      const duration = `${Math.random() * 8 + 4}s`; // Random duration (4s - 8s)
      
      // Random movement points
      const x1 = Math.random() * 200 - 100; 
      const y1 = Math.random() * 200 - 100;
      const x2 = Math.random() * 100 - 50;
      const y2 = Math.random() * 100 - 50;
      const x3 = Math.random() * 300 - 150;
      const y3 = Math.random() * 300 - 150;
  
      // Generate unique keyframes for this shard
      const keyframes = `
        @keyframes ${animationName} {
          0% { transform: translate(0, 0); }
          25% { transform: translate(${x1}px, ${y1}px); }
          50% { transform: translate(${x2}px, ${y2}px); }
          75% { transform: translate(${x3}px, ${y3}px); }
          100% { transform: translate(0, 0); }
        }
      `;
      
      // Add keyframes to the stylesheet
      targetSheet.insertRule(keyframes, targetSheet.cssRules.length);
      
      // Apply the animation to the shard
      shard.style.animation = `${animationName} ${duration} infinite ease-in-out`;
    });
  }
  
// Stops the scroll bar from moving
const slider = document.querySelector('.slide-bar');

slider.addEventListener('mouseenter', () => {
  slider.style.animationPlayState = 'paused'; // Pause animation
});

slider.addEventListener('mouseleave', () => {
  slider.style.animationPlayState = 'running'; // Resume animation
});

  
// Count up stats on load
function countUpWithPlus(target, duration, elementId) {
    const counter = document.getElementById(elementId);
    let currentValue = 0;
    const step = target / (duration * 10);  // Increment per 50ms
  
    const interval = setInterval(() => {
      currentValue += step;
      if (currentValue >= target) {
        currentValue = target;
        clearInterval(interval);  // Stop when target is reached
      }
      counter.textContent = Math.floor(currentValue) + "+";  // Update the number with a "+"
    }, 50);  // Update every 50ms
  }

/////////////////////////////////////////
////Copyright section dynamic update/////
/////////////////////////////////////////
const title = document.title;


const copyright = document.querySelector(".copyright-tag");
function timeUp(){
  let time = new Date().getFullYear();
  let splitWord = "Gym";
  let gym = title.split(splitWord)[0] + splitWord;
  copyright.innerHTML = `&copy;${time} ${gym} All Rights Reserved.&nbsp <a href="#"> Designed by GX2 Agency</a>`;
}



const container = document.querySelector(".classes-scroll");
const items = document.querySelectorAll(".classes-content");
let currentIndex = 0;

function slideNext() {
    currentIndex++;

    // If we reach the last item, loop back to the first one
    if (currentIndex >= items.length) {
        currentIndex = 0;
    }

    // Use `scrollTo` instead of `translateX`
    container.scrollTo({
        left: items[currentIndex].offsetLeft, 
        behavior: "smooth"
    });
}

// Set an interval to auto-slide every 3 seconds
setInterval(slideNext, 3000);




// sidebar buttons

const closeMenu = document.querySelector(".side-btn");
const openMenu = document.querySelector(".open-menu");
const sideBar = document.querySelector(".side-bar");

openMenu.addEventListener("click", () => {
  sideBar.classList.toggle("visible");
})

closeMenu.addEventListener("click", () => {
  sideBar.classList.toggle("visible");
})