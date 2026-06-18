console.log("Portfolio Website Loaded");

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        console.log('Navigated');
    });
});