// SHOW SIDE MENU 
let sec_menu = document.querySelector('.sec_nav');
let menuBar = document.querySelector('.ri-menu-add-line');
let closeBar = document.querySelector('.close_bars');
let overlay = document.querySelector('.sec_nav_overlay');

menuBar.addEventListener('click', () => {
    sec_menu.classList.toggle('show_side_menu');
    overlay.classList.toggle('show_overlay');
});
closeBar.addEventListener('click', () => {
    sec_menu.classList.toggle('show_side_menu');
    overlay.classList.toggle('show_overlay');
});

// SHOW SELECT OPTIONS 

let selectBox1 = document.querySelector('.select_box1');
let selectBox2 = document.querySelector('.select_box2');
let option1 = document.querySelector('.option1');
let option2 = document.querySelector('.option2');

selectBox1.addEventListener('click', () => {
    option1.classList.toggle('show_options');
});

selectBox2.addEventListener('click', () => {
    option2.classList.toggle('show_options');
});

// SHOW CART MENU 

let cartBar = document.querySelector('.ri-shopping-bag-line');
let closeCart = document.querySelector('.close_cart');
let cartMenu = document.querySelector('.cart_collection');

cartBar.addEventListener('click', () => {
    cartMenu.classList.toggle('show_cart');
    overlay.classList.toggle('show_overlay');
});
closeCart.addEventListener('click', () => {
    cartMenu.classList.toggle('show_cart');
    overlay.classList.toggle('show_overlay');
});

// SHOW NAVBAR 

let navbar = document.querySelector('.bars');
let navmenu = document.querySelector('.menu');

navbar.addEventListener('click' , () =>{
    navmenu.classList.toggle('show_nav');
});


// REVIEW SLIDER 

var swiper = new Swiper('.reviewSwiper', {
    slidesPerView: 3,
    spaceBetween: 30,

    breakpoints: {
        1200: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        900: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        0: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
    },
});

// SEE PRODUCTS 

let pImg1 = document.querySelector('.Pimage1');
let pImg2 = document.querySelector('.Pimage2');
let pImg3 = document.querySelector('.Pimage3');
let pImg4 = document.querySelector('.Pimage4');
let pImg5 = document.querySelector('.Pimage5');
let pImg6 = document.querySelector('.Pimage6');
let MainImg = document.querySelector('#MainProductImg');

pImg1.addEventListener('click',() =>{
    MainImg.src = 'images/product-1.jpg';
});
pImg2.addEventListener('click',() =>{
    MainImg.src = 'images/product-2.jpg';
});
pImg3.addEventListener('click',() =>{
    MainImg.src = 'images/product-3.jpg';
});
pImg4.addEventListener('click',() =>{
    MainImg.src = 'images/product-4.jpg';
});
pImg5.addEventListener('click',() =>{
    MainImg.src = 'images/product-5.jpg';
});
pImg6.addEventListener('click',() =>{
    MainImg.src = 'images/product-6.jpg';
});

let addQuantity = document.querySelector('.plus');
let removeQuantity = document.querySelector('.min');
let ShowQuantity = document.querySelector('.show');

addQuantity.addEventListener('click' , () =>{
    var count = parseFloat(ShowQuantity.innerText);
    count++;
    ShowQuantity.innerText = count;
});
removeQuantity.addEventListener('click' , () =>{
    var count = parseFloat(ShowQuantity.innerText);
    count--;
    ShowQuantity.innerText = count;
});

// FAQ SECTION 

let questionBox = document.querySelectorAll('.question_box');
let question = document.querySelectorAll('.question');

questionBox.forEach(questionItem =>{
    questionItem.addEventListener('click' , () =>{
        questionItem.classList.toggle('show_ans');
    });
});