$(document).ready(function(){
  

    let returnData =localStorage.getItem("WishProducts");
    if(returnData){

        

   let dataArray = JSON.parse(returnData) ;
   let orderObject={};

$.each(dataArray,function(i,v){
    

    $("#wishContainer").append(`

        <div class=" mb-4">

            <div class="card">

                <img src="${v.image}"
                     class="card-img-top"
                     alt="">

                <div class="card-body m-auto">

                    <h5 class="card-title">
                      Name:  ${v.name}
                    </h5>

                    <p class="card-text">
                        Price : ${v.price}
                    </p>

                    <p class="card-text">
                        Type : ${v.type}
                    </p>
              <button class="heart-icon-done bg-black"><i class="fa-solid fa-heart"></i></button>
                    <a href="checkout.html" data-index="${i}" class="btn-solid theme-secondary opsition order" >Order</a>
                </div>

            </div>

        </div>

    `);

});


$('.order').click(function(){
  
    let returnIndex = $(this).data('index');  
     let orderObject = dataArray[returnIndex];
       let returnData = localStorage.getItem('WishProducts')
       if(returnData){
        let orderArray;
        let getData = localStorage.getItem('OrderProductsData'); 
        if(getData == null){
            orderArray=[];
        }else{
            orderArray =JSON.parse(getData);
        }
        let status=true;
        $.each(orderArray,function(i,v){
            if(orderObject.id == v.id ){
                v.qty++;
                status=false;
            }
        })
        if(status==true){
   orderArray.push(orderObject);   
        }
                
  let changeStringData = JSON.stringify(orderArray);
  localStorage.setItem("OrderProductsData",changeStringData);

}     
})
}
count();
    function count(){
        let itemData = localStorage.getItem('WishProducts');
     
        if(itemData){
            let itemArray = JSON.parse(itemData);
            let count = 0;
            $.each(itemArray,function(i,v){
                count+=Number(v.qty);
             
                $('#favourite_item').text(count);
            })
        } else{
            $('#favouritet_item').text('0');
        }
    }


})