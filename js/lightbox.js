document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('.img-galeria');
    const light = document.querySelector('.imagen-light');
    const bigImg = document.querySelector('.agregar-imagen');
    const closeBtn = document.querySelector('.close');

    if (!light || !bigImg) return;

    images.forEach((img) => {
        img.addEventListener('click', () => {
            bigImg.src = img.src;
            light.classList.add('show');
            // force visible scale
            bigImg.style.transform = 'scale(1)';
        });
    });

    const closeLight = () => {
        light.classList.remove('show');
        bigImg.style.transform = 'scale(0)';
    };

    closeBtn && closeBtn.addEventListener('click', closeLight);

    // click outside image closes lightbox
    light.addEventListener('click', (e) => {
        if (e.target === light) closeLight();
    });

    // ESC to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLight();
    });
});

const imagenes = document.querySelectorAll('.img-galeria');
const imagenesLight = document.querySelector('.agregar-imagen');
const contenedorLight = document.querySelector('.imagen-light');
const hamburguer1 = document.querySelector('.hamburger');

imagenes.forEach(imagen =>{
    imagen.addEventListener('click', () =>{
        aparecerImagen(imagen.getAttribute('src'));
    })
})

contenedorLight.addEventListener('click', (e) =>{
    if(e.target != imagenesLight){
    
        contenedorLight.classList.toggle('show');
        imagenesLight.classList.toggle('showImage');
        hamburguer1.computedStyleMap.opacity = '1';
    }
});

const aparecerImagen = (imagen) =>{
      imagenesLight.src = imagen;
      contenedorLight.classList.toggle('show');
      imagenesLight.classList.toggle('showImage');
      hamburguer1.computedStyleMap.opacity = '1';
}