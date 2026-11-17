const products_container= document.querySelector(".products_img_all");
const products =document.querySelector(".products_img_tag");
products.classList.add("products_display")
const allTag= document.querySelector(".all");
const r6Tag= document.querySelector(".r6");
const r2mTag= document.querySelector(".r2m1");
const r15Tag= document.querySelector(".r15");
const rs200Tag= document.querySelector(".rs200");





/*r6 section */
const productsR6 =document.createElement("div");
const r6_1 =document.createElement("img");
r6_1.src = "images/R6-1.jpg";
r6_1.classList.add("images");
r6_1.classList.add("img_container");

const r6_2 =document.createElement("img");
r6_2.src = "images/R6-2.jpg";
r6_2.classList.add("images");

const r6_3 =document.createElement("img");
r6_3.src = "images/R6-3.jpg";
r6_3.classList.add("images");

const r6_4 =document.createElement("img");
r6_4.src = "images/r6-background-img.avif";
r6_4.classList.add("images");

const r6_5 =document.createElement("img");
r6_5.src = "images/R6.jpg";
r6_5.classList.add("images");

productsR6.append(r6_1,r6_2,r6_3,r6_4,r6_5);
/*r6 section */



/*r2m Section */
const productsR2m =document.createElement("div");
const r2m_1 = document.createElement("img");
r2m_1.classList.add("images");
r2m_1.src="images/R2M-1.jpeg";


const r2m_2 = document.createElement("img");
r2m_2.classList.add("images");
r2m_2.src="images/R2M.avif";


const r2m_3 = document.createElement("img");
r2m_3.classList.add("images");
r2m_3.src="images/R2M-4.jpeg";

productsR2m.append(r2m_1,r2m_2,r2m_3)
/*r2m Section */

/*R15 Section */
const productsR15 =document.createElement("div");
const r15_1=document.createElement("img");
r15_1.classList.add("images");
r15_1.src = "images/R15-background.webp";

const r15_2=document.createElement("img");
r15_2.classList.add("images");
r15_2.src = "images/r15-right-1.avif";

const r15_3=document.createElement("img");
r15_3.classList.add("images");
r15_3.src = "images/R15.avif";

productsR15.append(r15_1,r15_2,r15_3);
/*r15 Section End */


/*rs200 section*/
const productsRs200 =document.createElement("div");
    const rs200_1 =document.createElement("img");
    rs200_1.classList.add("images");
    rs200_1.src="images/RS200-1.jpeg";

    const rs200_2 =document.createElement("img");
    rs200_2.classList.add("images");
  
    rs200_2.src="images/RS200-2.avif";

    const rs200_3 =document.createElement("img");
    rs200_3.classList.add("images");
    rs200_3.src="images/RS200-3.jpg";

    productsRs200.append(rs200_1,rs200_2,rs200_3);
/*rs-200 Section */

let showProductsBox=document.createElement("div");
r6Tag.addEventListener("click",()=>{
showProductsBox.append(productsR6);
productsR2m.remove();
productsR15.remove();
productsRs200.remove();
products.replaceChildren(showProductsBox);

});

r2mTag.addEventListener("click",()=>{

showProductsBox.append(productsR2m);
productsR6.remove();
productsR15.remove();
productsRs200.remove();
products.replaceChildren(showProductsBox);

});

r15Tag.addEventListener("click",()=>{
showProductsBox.append(productsR15);
productsR6.remove();
productsR2m.remove();
productsRs200.remove();
products.replaceChildren(showProductsBox);
});

rs200Tag.addEventListener("click",()=>{
showProductsBox.append(productsRs200);
productsR6.remove();
productsR2m.remove();
productsR15.remove();
products.replaceChildren(showProductsBox);
});

allTag.addEventListener("click",()=>{

productsR6.remove();
productsR2m.remove();
productsR15.remove();
productsRs200.remove();
products.replaceChildren(products_container);


});
