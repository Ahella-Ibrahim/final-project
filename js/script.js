// thump img
// onst carousel = new bootstrap.Carousel(document.getElementById('carouselExampleControls'));
// const thumbs = document.querySelectorAll(".thumb");

// thumbs.forEach((thumb, index) => {
//     thumb.addEventListener("click", () => {
//         carousel.to(index);
//     });
// });

// time calculation
const endTime1 = new Date("Dec 31, 2025 23:59:59");
setInterval(function () {
    const now = new Date().getTime();
    let diff = endTime1 - now;
    if(diff < 0) diff = 0;
    const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60)); 
    const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((diff % (1000*60)) / 1000);
    document.getElementById("hours1").innerHTML = hours.toString().padStart(2,'0');
    document.getElementById("minutes1").innerHTML = minutes.toString().padStart(2,'0');
    document.getElementById("seconds1").innerHTML = seconds.toString().padStart(2,'0');
}, 1000);

// Counting the days
const endTime2 = new Date("Dec 31, 2025 23:59:59");
setInterval(function () {
    const now = new Date().getTime();
    let diff = endTime2 - now;
    if(diff < 0) diff = 0;
    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((diff % (1000*60)) / 1000);
    document.getElementById("days2").innerHTML = days.toString().padStart(2,'0');
    document.getElementById("hours2").innerHTML = hours.toString().padStart(2,'0');
    document.getElementById("minutes2").innerHTML = minutes.toString().padStart(2,'0');
    document.getElementById("seconds2").innerHTML = seconds.toString().padStart(2,'0');
}, 1000);