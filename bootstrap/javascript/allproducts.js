$(document).ready(function(){

    let products =document.querySelectorAll(".card");
     let productsArray;
    let productObject={};
  

        $('.card').click( function(){
            window.location.href="detail.html"
            let id = this.querySelector('a').dataset.id;
            let name = this.querySelector('a').dataset.name;
            let price = this.querySelector('a').dataset.price;
            let type =this.querySelector('a').dataset.type;
            let image =this.querySelector('img').src;
           

            let returnProductData = localStorage.getItem('ProductsData')
            if(returnProductData == null){
                productsArray=[];
            }else{
            productsArray = JSON.parse(returnProductData);
            }
        productObject={
                id:id,      
                name:name,
                price:price,
                type:type,
                image:image,
                qty:1

            };
            console.log(id,price,name,type,image)
                productsArray.push(productObject);                        
    let changeStringProduct = JSON.stringify(productsArray);
    localStorage.setItem('ProductsData',changeStringProduct);
    }) 
 $('.addtocard').click(function (){    
                let opArray;
                let id = $(this).data('id');
                let name = $(this).data('name');
                let price = $(this).data('price');
                let image = $(this).data('image');
    let opObject={
        id:id,
        name:name,
         price:price,
        image:image,
        qty:1
     }
  let returnData = localStorage.getItem('OrderProductsData');
  if(returnData == null){
     opArray=[];
 }else{
      opArray = JSON.parse(returnData);
      }
     let status =true;

     $.each(opArray,function(i,v){
            if(id==v.id){
        v.qty++;
         status=false;
         }
        });

        if(status==true){
        opArray.push(opObject);
        }

    let changeStringData = JSON.stringify(opArray);
    localStorage.setItem('OrderProductsData',changeStringData);          
 })

$('.heart-icon').click(function(){
let favouriteProductCard = $(this).closest('.card');
let addtocardButton = favouriteProductCard.find(".addtocard");
 let id=addtocardButton.attr('data-id');
 let name=addtocardButton.attr('data-name');
 let price=addtocardButton.attr('data-price');
 let type=addtocardButton.attr('data-type');
 


 let image = favouriteProductCard.find('img').attr('src');

 let wishProductsObject={
    id:id,
    name:name,
    price:price,
    image:image,
    type:type,
    qty:1
 }
 let wishProductsArray;

 let returnData=localStorage.getItem('WishProducts');
 if(returnData ==null){
    wishProductsArray=[];
 }else{
    wishProductsArray=JSON.parse(returnData);
 }

 let status=true;
 
 $.each(wishProductsArray,function(i,v){
    if(id == v.id){
        status = false;
    }
 })
if(status==true){
    wishProductsArray.push(wishProductsObject);
}

let changeStringData = JSON.stringify(wishProductsArray);
localStorage.setItem('WishProducts',changeStringData);

})

});

