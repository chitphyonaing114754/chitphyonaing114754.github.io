$(document).ready(function(){
    let n = 0;
    if(n==0){
        $('#detail').hide();
    }
    let showProductImage =document.querySelector(".for-show-item");
    let showProductInfomation=document.querySelector(".for-product-infomation");
    
let opObject={};
    let returnProductData = localStorage.getItem('ProductsData');   
    if(returnProductData){
        n=1
        if(n==1){
            $('#detail').show();
        }
        let dataArray = JSON.parse(returnProductData);
        $.each(dataArray,function(i,v) {
            let name = v.name;
            let price = v.price;
            let type = v.type;
            let id = v.id;
            let image=v.image;
            let qty =v.qty;
       console.log(name,id,price,type)
            let productImage= document.createElement("img");
            productImage.classList.add("detial-img-width");
            productImage.src=v.image;
            let productTitle = document.createElement("p")
            productTitle.textContent = " "+ name;

            let productPrice = document.createElement("p")
            productPrice.textContent =" "+ price +" MMK";

            let productType = document.createElement("p")
            productType.textContent =" "+ type;

            let producQty = $('.product-qty').html(qty);
            $(showProductImage).html(productImage);
            
            $('.infomation').empty().append(productTitle,productPrice,productType);      
              opObject = {
                    name:v.name,
                    price:v.price,
                    id:v.id,
                    type:v.type,
                    image:v.image,
                    qty:v.qty
                }
        });

      };
        
        
        $('#order').click(function(){               
                let opArray;
                let returnData = localStorage.getItem('OrderProductsData');
                if(returnData == null){
                    opArray=[];
                }else{
                    opArray = JSON.parse(returnData);
                }       
  let status = true;
        $.each(opArray,function(i,v){
            if(opObject.id == v.id){
              
                status=false;
            }
         
          
        });
           if(status==true){
            opArray.push(opObject);
            }   
            
 let changeStringProduct = JSON.stringify(opArray);
localStorage.setItem('OrderProductsData',changeStringProduct);
        });


       
  

});