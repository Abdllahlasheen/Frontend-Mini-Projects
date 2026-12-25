
var productName=document.getElementById("productName");
var productPrice=document.getElementById("productPrice");
var productType=document.getElementById("productType");
var productdesc=document.getElementById("productdesc");
var productSearch=document.getElementById('productsearch');
var productimage=document.getElementById('productimage');
var addBtn =document.getElementById('addBtn');
var updateBtn=document.getElementById('updateBtn');



var container;
if (localStorage.getItem("StoreProduct")==null){
    container=[];
}else{
   container=JSON.parse(localStorage.getItem("StoreProduct"));
   displayProduct()
}

function products(){
    var product={
        code:productName.value,
        price:productPrice.value,
        type:productType.value,
        descripton:productdesc.value,
        image:`../images/${productimage.files[0].name}`,
    }
  
    container.push(product)
    displayProduct()
    localStorage.setItem("StoreProduct",JSON.stringify(container));
    clear()
}
function clear(){
        productName.value=null;
        productPrice.value=null;
        productType.value=null;
        productdesc.value=null;
        productimage.value=null;
        
       
}

function displayProduct(){
    var cartona='';
    for(var i=0; i<container.length;i++){
        cartona+=`<div class="col-md-2 col-sm-6 ">
                  <div class="good">
                    <img src="./images/${container[i].image}" alt="" />
                    <h3 class="fs-3">${container[i].code}</h3>
                    <h4 class="text-black-50">price:${container[i].price}</h4>
                    <h4 class="text-black-50">Type:${container[i].type}</h4>
                    <p class="text-black-50">${container[i].descripton}</p>
                    <button class="btn btn-outline-danger btn-sm w-100 my-2 " onclick="deleteProduct(${i})" type="button">Delete <i class="fa-solid fa-trash-can" style="color: rgb(0, 0, 0);"></i></button>
                    <button class="btn btn-outline-warning btn-sm w-100 " onclick="setFormUpdate(${i})" type="button">Update <i class="fa-solid fa-pen" style="color: rgb(0, 0, 0);"></i></button>
                </div>
            </div>`
    }
    document.getElementById("rowData").innerHTML=cartona;
    
}
function searchProduct(term){
    var term = productSearch.value;
    var cartona='';
    for(var i = 0;i<container.length;i++){
        if(container[i].code.toLowerCase().includes(term.toLowerCase())){
             cartona+=`<div class="col-md-2 col-sm-6 mb-3 ">
                  <div class="good">
                    <img src="./images/${container[i].image}" alt="" />
                    <h3 class="fs-3">${container[i].code}</h3>
                    <h4 class="text-black-50">price:${container[i].price}</h4>
                    <h4 class="text-black-50">Type:${container[i].type}</h4>
                    <p class="text-black-50">${container[i].descripton}</p>
                    <button class="btn btn-outline-danger btn-sm w-100 my-2 " onclick="deleteProduct(${i})" type="button">Delete <i class="fa-solid fa-trash-can" style="color: rgb(0, 0, 0);"></i></button>
                    <button class="btn btn-outline-warning btn-sm w-100 " onclick="setFormUpdate(${i})" type="button">Update <i class="fa-solid fa-pen" style="color: rgb(0, 0, 0);"></i></button>
                </div>
            </div>`
        }
        document.getElementById("rowData").innerHTML=cartona;
    
        }
}

function deleteProduct(deleteIndex){
    container.splice(deleteIndex,1);
    displayProduct();
    localStorage.setItem("StoreProduct",JSON.stringify(container));

}
var indexForUpdates;
function setFormUpdate(updateIndex){
    indexForUpdates = updateIndex;
    updateBtn.classList.remove('d-none');
    addBtn.classList.add('d-none');
    productName.value=container[updateIndex].code;
    productPrice.value=container[updateIndex].price;
    productType.value=container[updateIndex].type;
    productdesc.value=container[updateIndex].descripton;
    productimage.value=container[updateIndex].image;
}
function updateProduct(){
    updateBtn.classList.add('d-none');
    addBtn.classList.remove('d-none');

    container[indexForUpdates].code=productName.value;
    container[indexForUpdates].price=productPrice.value;
    container[indexForUpdates].type=productType.value;
    container[indexForUpdates].descripton=productdesc.value;
    container[indexForUpdates].image=productimage.files[0].name;

    displayProduct();
    localStorage.setItem("StoreProduct",JSON.stringify(container));
    clear();

}
if(productName.value == null){
  console.log("fill it ");
  
}

// name-rejex 
var userNameMessage = document.getElementById("userNameMessage");
var userNameRegex = /^[a-zA-Z0-9_-]{3,20}$/;

function validateUserName() {
    if (userNameRegex.test(productName.value)) {
        userNameMessage.innerHTML = "Valid username";
        userNameMessage.classList.replace("text-danger", "text-success");
    } else {
        userNameMessage.innerHTML =
            "Username must be 3-20 characters (letters, numbers, _ or -)";
        userNameMessage.classList.replace("text-success", "text-danger");
    }
}

productName.addEventListener("input", validateUserName);


// price-rejex 
var priceMessage = document.getElementById("priceMessage");
var productPriceRegex = /^\d+(\.\d{1,2})?$/;
function validatePrice() {
    if (productPriceRegex.test(productPrice.value)) {
        priceMessage.innerHTML = "Valid price";
        priceMessage.className = "text-success";
    } else {
        priceMessage.innerHTML = "Enter a valid price";
        priceMessage.className = "text-danger";
    }
}

productPrice.addEventListener("input", validatePrice);

// desc-rejex 
var descriptionMessage = document.getElementById("descriptionMessage");

var productDescriptionRegex = /^[\s\S]{10,500}$/;

function validateDescription() {
    if (productDescriptionRegex.test(productdesc.value.trim())) {
        descriptionMessage.innerHTML = "Valid description";
        descriptionMessage.className = "text-success";
    } else {
        descriptionMessage.innerHTML =
            "Description must be between 10 and 500 characters";
        descriptionMessage.className = "text-danger";
    }
}

productdesc.addEventListener("input", validateDescription);