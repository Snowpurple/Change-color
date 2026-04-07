var btn = document.querySelector('button');
var box = document.querySelector('.box');
var galaxy = ["Andromeda", "Whirlpool", " Black Eye", "Cartwheel", "Cigar", "Pinwheel", "Sunflower", "Messier 87", "Tadpole", "Sombrero"]

btn.addEventListener('click', function() {
    var c1 = Math.floor(Math.random() * 256);
    var c2 = Math.floor(Math.random() * 256);
    var c3 = Math.floor(Math.random() * 256);
    var text = Math.floor(Math.random() * galaxy.length);

    box.style.backgroundColor = `rgb(${c1},${c2},${c3})`;
    box.innerText = galaxy[text];
})