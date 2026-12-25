 let menuIcon = document.querySelector('#menu-icon');
        let navbar = document.querySelector('.navbar');

          menuIcon.addEventListener('click', function () {
            navbar.classList.toggle('active');
              
            if (navbar.classList.contains('active')) {
              menuIcon.innerHTML = '<i class="fa-solid fa-x" style="color: white;"></i>';
            }else{
                  menuIcon.innerHTML = '<i class="fa-solid fa-bars" style="color: white;"></i>';
                }
          });
                
          const header = document.querySelector(".header");

          window.addEventListener("scroll", function () {
            header.classList.toggle("sticky", window.scrollY > 100);

          });

var pizza=document.getElementById('pizza')
var chili=document.getElementById('chili')
var potato=document.getElementById('potato')
var radish=document.getElementById('radish')
var leek=document.getElementById('leek')


var allReciepes=[]
async function getReciepe(recipe){
var data= await fetch(`https://forkify-api.jonas.io/api/v2/recipes?search=${recipe}`);
var finalData=await data.json();
allReciepes=finalData.data.recipes;
display()
// console.log(finalData);

}
function display(){
    var cartona='';
    for(var i=0;i<allReciepes.length;i++){
        cartona+=`<div class="col-md-2">
                <div class="reciepe">
                    <img src="${allReciepes[i].image_url}" class="w-100"alt="">
                    <h2>${allReciepes[i].title.split(' ').slice(0,2).join(' ')}</h2>
                </div>
            </div>`
    }
    document.getElementById('rowdata').innerHTML=cartona;
}
pizza.addEventListener('click',function(){
    getReciepe('pizza');
})
chili.addEventListener('click',function(){
    getReciepe('chili');
})
leek.addEventListener('click',function(){
    getReciepe('leek');
})
radish.addEventListener('click',function(){
    getReciepe('radish');
})
potato.addEventListener('click',function(){
    getReciepe('potato');
})