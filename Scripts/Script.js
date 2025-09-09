//mobile activate

function showmenu(){
    $('header nav#nav-esq ul#menuprincipal').css('display', 'flex');
    $('header nav#nav-esq ul#menuprincipal').addClass('animate__animated animate__fadeInRight animate__slow');
    
    $('header nav#nav-esq ul#icone-menu li#menu').css('display', 'none');
    $('header nav#nav-esq ul#icone-menu li#menuX').css('display', 'flex');

}
function hidemenu(){
    $('header nav#nav-esq ul#menuprincipal').css('display', 'none');
    
    $('header nav#nav-esq ul#icone-menu li#menu').css('display', 'flex');
    $('header nav#nav-esq ul#icone-menu li#menuX').css('display', 'none');
}

let controle = true;

$('header nav#nav-esq ul#icone-menu').click(function(){
    if (controle === true){
        showmenu();
        controle = false;
    }else{
        hidemenu();
        controle = true;
    }
})