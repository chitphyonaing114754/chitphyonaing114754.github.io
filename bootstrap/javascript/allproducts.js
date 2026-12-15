$(document).ready(function(){

    let products =document.querySelectorAll(".card");
     let productsArray;
     let opObject={};

   

    
    $('.card').click(function(){
      window.location.href='pages/detail.html';
       

        let id = this.querySelector("a").dataset.id;
        let name = this.querySelector("a").dataset.name;
        let price = this.querySelector("a").dataset.price;
        let type =this.querySelector("a").dataset.type;
        let image =this.querySelector("img").src;

        let showDetail = document.createElement("div");

        let detialImage = document.createElement("img");

        detialImage.src=image;

        let returnProductData = localStorage.getItem('ProductsData')
        if(returnProductData == null){
           productsArray = [];
        }else{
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

        opObject={
            id:productObject.id,
            name:productObject.name,
            price:productObject.price,
            type:productObject.type,
            image:productObject.image,
            qty:productObject.qty,


        }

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
                v.qty++;
                status=false;
            }
         
          
        });
           if(status==true){
            opArray.push(opObject);
            }             
           

 let changeStringProduct = JSON.stringify(opArray);
 console.log(changeStringProduct)
 console.log( typeof changeStringProduct)

localStorage.setItem('OrderProductsData',changeStringProduct);
});


   
});
