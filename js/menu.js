const btnMobile = document.getElementById('btn-mobile');
// const você utiliza para valores que não serão alterados

function toggleMenu(event) { // fução para alternar o menu hamburguer utilizandoo evento trigger
    // event dispara a função, seja click ou start
    if(event.type === 'touchstart') event.preventDefault(); 

    const nav = document.getElementById('nav'); 
    
    nav.classList.toggle('active');

    const active = nav.classList.contains('active');

    event.currentTarget.setAttribute('aria-expanded', 'active'); // Define o atributo 'area-expanded'
    //  do botao com o valor da variável

        if (active) {
            event.currentTarget.setAttribute('aria-label',  'Fechar Menu');
        } else {
            event.currentTarget.setAttribute('aria-label',  'Abrir Menu');
        }

}

btnMobile.addEventListener('click', toggleMenu)

btnMobile.addEventListener('touchstart', toggleMenu)