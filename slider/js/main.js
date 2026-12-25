var imgList=Array.from(document.querySelectorAll('.item img'));
var lightBoxContainer = document.querySelector('#boxContainer');
var lightBoxItem =document.querySelector('#boxInner');
var nextBtn= document.querySelector('#next');


var prevBtn= document.querySelector('#previous');
var closeBtn= document.querySelector('#close');


var currentSlideIndex;
for(var i=0; i<imgList.length;i++){
    imgList[i].addEventListener('click',function(e){
       lightBoxContainer.classList.replace('d-none','d-flex');
       var imgSrc=e.target.getAttribute('src');
       currentSlideIndex=imgList.indexOf(e.target);
       lightBoxItem.style.backgroundImage =`url(${imgSrc})`;
        SlideKey();
    })
}
function nextSlide(){
    currentSlideIndex++;
    if(currentSlideIndex==imgList.length){
        currentSlideIndex =0;
    }
    var imgSrc= imgList[currentSlideIndex].getAttribute('src');
    lightBoxItem.style.backgroundImage=`url(${imgSrc})`
}
nextBtn.addEventListener('click',function(){
    nextSlide();
})

function prevSlide(){
    currentSlideIndex--;
    if(currentSlideIndex < 0){
        currentSlideIndex =imgList.length-1;
    }
    var imgSrc= imgList[currentSlideIndex].getAttribute('src');
    lightBoxItem.style.backgroundImage=`url(${imgSrc})`
}
prevBtn.addEventListener('click',function(){
    prevSlide();
})

function closeSlide(){
    lightBoxContainer.classList.replace('d-flex','d-none')
}
closeBtn.addEventListener('click',function(){
    closeSlide();
})
function SlideKey(){
document.addEventListener('click',function(e){
    if(e.key ==='ArrowRight'){
        nextSlide()
    }
     if(e.key ==='ArrowLeft'){
        closeSlide()
    }
     if(e.key ==='Escape'){
        closeSlide()
    }
})
};
lightBoxContainer.addEventListener('click',function(){
    closeSlide();
})
lightBoxItem.addEventListener('click',function(e){
    e.stopPropagation();
})
