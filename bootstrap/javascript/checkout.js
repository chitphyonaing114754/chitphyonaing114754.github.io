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
        <td>${type}</td>

        <td>
        <button class="btn-solid theme-secondary min" data-index="${i}">-</button>
        
        ${qty}
        <button class="btn-solid theme-secondary max" data-index="${i}">+</button>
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
            
        }
    });
}
minAndmax();


});