$(document).ready(function(){

    let products =document.querySelectorAll(".card");
     let productsArray;
    

   

    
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
        let productObject={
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

     
$('#order').click(function(){ 
                let opArray;
                let opid=$(this).data('id');
                let opname=$(this).data('name');
                let opprice=$(this).data('price');
                let opimage=this.querySelector('img').src;
                let returnData = localStorage.getItem('OrderProductsData');
                if(returnData == null){
                    opArray=[];
                }else{
                    opArray = JSON.parse(returnData);
                } 

                let opObject={
                    id:opid,
                    name:opname,
                    price:opprice,
                    image:opimage,
                    qty:1
                };              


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
localStorage.setItem('OrderProductsData',changeStringProduct);
});


   
});
