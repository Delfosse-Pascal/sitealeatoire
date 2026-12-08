document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.social-menu ul li a');

    links.forEach(link => {
        link.addEventListener('mouseover', () => {
            link.style.backgroundColor = '#777';
        });

        link.addEventListener('mouseout', () => {
            link.style.backgroundColor = '';
        });
    });
});
