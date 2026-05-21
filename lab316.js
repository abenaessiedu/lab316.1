// Menu data structure
let menuLinks = [
  { text: 'about', href: '/about' },
  { text: 'catalog', href: '/catalog' },
  { text: 'orders', href: '/orders' },
  { text: 'account', href: '/account' },
]; 

//PART 1: GETTING STARTED 
const mainEl = document.querySelector("main");
mainEl.style.backgroundcolor = 'var(--main-bg)'; 
mainEl.innerHTML = '<h1> DOM Manipulation </h1>'; 
mainEl.classList.add('flex-ctr'); 

//PART 2: CREATING A MENU BAR 
const topMenuEl = document.querySelector('#top-menu'); 
// A 
topMenuEl.style.height = "100%"; 
// B
topMenuEl.style.backgroundcolor = 'var(--top-menu-bg)'; 
//C
topMenuEl.classList.add("flex-around")

//PART 3: ADDING MENU BUTTONS 
for(let i of menuLinks){
    let anchor = document.createElement('a'); 
    anchor.setAttribute('href', "i.href"); 
    anchor.textContent = i.text; 
    topMenuEl.appendChild(anchor); 
}

//PART 4: ADDING INTERACTIVITY 
















