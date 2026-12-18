$(document).ready(function(){

    let products =document.querySelectorAll(".card");
     let productsArray=[];
    let productObject={};

        $('#product-container').on('click','.card', function(){
            window.location.href='detail.html';
            let id = this.querySelector("button").dataset.id;
            let name = this.querySelector("button").dataset.name;
            let price = this.querySelector("button").dataset.price;
            let type =this.querySelector("button").dataset.type;
            let image =this.querySelector("img").src;
            let showDetail = document.createElement("div");

            let detialImage = document.createElement("img");

            detialImage.src=image;

            let returnProductData = localStorage.getItem('ProductsData')
            if(returnProductData ){
            productsArray = JSON.parse(returnProductData);
            }
        productObject={
                id:id,      
                name:name,
                price:price,
                type:type,
                image:detialImage.src,
                qty:1

            };


            let status = true;

            $.each(productsArray,function(i,v){
                if(id == v.id){
                v.qty++;
                    status=false;
                }
            
            
            });
            if(status==true){
                productsArray.push(productObject);
                }
            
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

  let returnData = localStorage.getItem('ProductsData');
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

       

              

              
 
  
 });
});

