var imgList=Array.from(document.querySelectorAll('.item img')); 
var boxContainer=document.querySelector("#boxcontainer");
var boxInner=document.querySelector("#boxinner");
var nextBtn=document.querySelector('#next');
var previousBtn=document.querySelector('#previous');
var closeBtn=document.querySelector('#close');

// to-show BoxContainer 
var currentIndex;
for(var i=0;i<imgList.length;i++){
    imgList[i].addEventListener('click',function(e){
        boxContainer.classList.replace('d-none','d-flex');
        var imgSrc=e.target.getAttribute('src');
        currentIndex=imgList.indexOf(e.target);
        boxInner.style.backgroundImage=`url(${imgSrc})`;
        fromKeyboard();
    })

}

function nextSlide(){
    currentIndex++;
    if(currentIndex == imgList.length){
        currentIndex= 0;
    }
    var imgSrc=imgList[currentIndex].getAttribute('src');
    boxInner.style.backgroundImage=`url(${imgSrc})`;
}
nextBtn.addEventListener('click',function(){
    nextSlide();
})
function previousSlide(){
    currentIndex--;
    if(currentIndex < 0){
        currentIndex= imgList.length - 1;
    }
    var imgSrc=imgList[currentIndex].getAttribute('src');
    boxInner.style.backgroundImage=`url(${imgSrc})`;
}
previousBtn.addEventListener('click',function(){
    previousSlide();
})
function close(){
    boxContainer.classList.replace('d-flex','d-none');
}
closeBtn.addEventListener('click',function(){
    close();
})
function fromKeyboard(){
document.addEventListener('keydown',function(e){
    
    if(e.key ==='ArrowRight'){
        nextSlide();
    }if (e.key ==='ArrowLeft') {
        previousSlide();
    }if (e.key ==='Escape'){
        close();
    }
})
}

boxContainer.addEventListener('click',function(){
    close();
})
boxInner.addEventListener('click',function(e){
    e.stopPropagation();
})


