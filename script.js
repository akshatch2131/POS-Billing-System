const products = [
    {productId:"101", productName:"Samose", price:"10"},
    {productId:"102", productName:"Burger", price:"50"},
    {productId:"103", productName:"Pizza", price:"100"},
    {productId:"104", productName:"Cold drink", price:"20"},
]

const productfilterinput=document.getElementById("product-filter");
const productpriceinput=document.getElementById("product-price");
const productqtyinput=document.getElementById("product-qty");
const addtocartbtn=document.getElementById("addtocart");

function getData(val){
        const product=products.filter((data)=>data.productId===val);
        console.log(product);
        
    }

productfilterinput.addEventListener("keydown", (event)=>{
    if(event.key==="Enter" && event.target.value!==""){
        getData(event.target.value);
    }
})