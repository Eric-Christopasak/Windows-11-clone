document.getElementById('start').addEventListener('click', function() {
    const menu = document.getElementById('start-menu');
    menu.classList.toggle('show');
});

// Optional: Close menu when clicking outside
document.addEventListener('click', function(event) {
    const menu = document.getElementById('start-menu');
    const startBtn = document.getElementById('start');
    if (!menu.contains(event.target) && event.target !== startBtn) {
        menu.classList.remove('show');
    }
});

// Context Menu
const main = document.getElementById('main');
const contextMenu = document.getElementById('context-menu');

main.addEventListener('contextmenu', function(event) {
    event.preventDefault();
    contextMenu.style.display = 'block';
    let left = event.pageX;
    let top = event.pageY;
    
    // Adjust if menu goes off-screen
    const menuWidth = contextMenu.offsetWidth;
    const menuHeight = contextMenu.offsetHeight;
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    
    if (left + menuWidth > windowWidth) {
        left = event.pageX - menuWidth;
    }
    if (top + menuHeight > windowHeight) {
        top = event.pageY - menuHeight;
    }
    
    contextMenu.style.left = left + 'px';
    contextMenu.style.top = top + 'px';
});

document.addEventListener('click', function() {
    contextMenu.style.display = 'none';
});
