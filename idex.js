let menu = document.getElementById('menu');
let menu_toggle = document.getElementById('menu_toggle');   


menu_toggle.onclick = function(){
    if(menu_toggle.checked){
        menu.style.left = '0';
    }
    else{
        menu.style.left = '-100%';
    }
}