let heading = document.querySelector('h1')

function getRandomRGB() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}



heading.addEventListener('mouseenter', () => {
    heading.style.color = getRandomRGB()
})


if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}







let form_cont = document.querySelector('.box');

form_cont.addEventListener('click', () => {
    // 1. Immediate feedback (The "Smooth" part starts)
    form_cont.style.cursor = 'wait'; 
    
    // 2. Start the fade-out animation
    document.querySelector('.box').classList.add('fade-away');
    document.querySelector('.box1').classList.add('fade-away');

    // 3. The Delay
    // I reduced this to 600ms for a "small and smooth" feel. 
    // 3000ms (3 seconds) usually feels like the site has crashed!
    setTimeout(() => {
        // Hide the old stuff
        document.querySelector('.box').hidden = true;
        document.querySelector('.box1').hidden = true;

        // Show the form
        let form = document.querySelector('form');
        form.hidden = false;
        
        // Optional: Fade the form IN
        form.style.opacity = '0';
        setTimeout(() => {
            form.style.transition = 'opacity 0.5s ease';
            form.style.opacity = '1';
        }, 10);

    }, 600); // 600ms is the sweet spot for "smooth"
});




