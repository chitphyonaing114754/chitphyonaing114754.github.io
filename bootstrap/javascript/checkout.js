$(document).ready(function(){
function checkTable() {
let returnProductData=localStorage.getItem('OrderProductsData');
if(returnProductData){
    let checkTable='';
    let n=1;
    let dataArray = JSON.parse(returnProductData);
    let totalPrice;
    $.each(dataArray,function(i,v){
        let name=v.name;
        let image = document.createElement('img');
        image.style.width = "45px";
        image.style.height = "50px";
        image.src=v.image;
        let price=v.price;
        let type=v.type;
        let qty=v.qty;
        checkTable +=`<tr>
        <td>${n++}</td>
        <td>${image.outerHTML}</td>

        <td>${name}</td>
        <td>${price}</td>

        <td>
        <a class="button min" data-index="${i}">-</a>
        
        ${qty}
        <a class="button max" data-index="${i}">+</a>
        </td>
        <td>${qty*price}</td>
        </tr>`;


        $('#tbody').html(checkTable);
         let changeStringProduct=JSON.stringify(dataArray);
        localStorage.setItem('OrderProductsData',changeStringProduct);
    });


}
};

checkTable();

function minAndmax(){
    $('#tbody').on('click','.min',function(){

        let index = $(this).data('index');

        let returnProductData=localStorage.getItem('OrderProductsData');
        if(returnProductData){
            let dataArray=JSON.parse(returnProductData);
            $.each(dataArray,function(i,v){
                if(index==i){
                    v.qty--;
                    if(v.qty == 0){
                        let ans = confirm('Are you sure remove');
                        if(ans){
                            dataArray.splice[index,1];
                        }else{
                            v.qty=1;
                        }
                    }
                let changeStringProduct =JSON.stringify(dataArray);
                localStorage.setItem('OrderProductsData',changeStringProduct);
                }
                
            
            })
            checkTable();
            count();
            
        }
    });


    $('#tbody').on('click','.max',function(){

        let index = $(this).data('index');

        let returnProductData=localStorage.getItem('OrderProductsData');
        if(returnProductData){
            let dataArray=JSON.parse(returnProductData);
            $.each(dataArray,function(i,v){
                if(index==i){
                    v.qty++;    
                let changeStringProduct =JSON.stringify(dataArray);
                localStorage.setItem('OrderProductsData',changeStringProduct);
                } 
            })
            checkTable();
            count();
            
        }
    });
}
minAndmax();

  count();
    function count(){
        let itemData = localStorage.getItem('OrderProductsData');
     
        if(itemData){
            let itemArray = JSON.parse(itemData);
            let count = 0;
            $.each(itemArray,function(i,v){
                count+=Number(v.qty);
             
                $('#count_item').text(count);
            })
        } else{
            $('#count_item').text('0');
        }

    }

});