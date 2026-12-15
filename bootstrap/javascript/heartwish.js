$(document).ready(function(){
   
    


    let returnProductData = localStorage.getItem('ProductsData');
    
    if(returnProductData){
        let dataArray = JSON.parse(returnProductData);
        $.each(dataArray,function(i,v) {
            let name = v.name;
            let price = v.price;
            let type = v.type;
            let id = v.id;
            let image=v.image;
            let qty =v.qty;
            console.log(name,price,type,id,image)

            let productImage= document.createElement("img");
            productImage.classList.add("detial-img-width");
            productImage.src=image;



            let productTitle = document.createElement("p")
            productTitle.textContent = " "+ name;

            let productPrice = document.createElement("p")
            productPrice.textContent =" "+ price +" MMK";

            let productType = document.createElement("p")
            productType.textContent =" "+ type;




             $('#wish').html(productImage);
            $('#wish').append(productTitle,productPrice,productType);

       
        });

       
    };

});