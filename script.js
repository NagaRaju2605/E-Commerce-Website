/* Load Cart */

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

/* Update Cart Count */

function updateCartCount(){

    let cartCount =
    document.getElementById("cartCount");

    if(cartCount){

        cartCount.innerText = cart.length;
    }
}

updateCartCount();

/* Add To Cart */

function addToCart(name, price, image){

    let product = {
        name:name,
        price:price,
        image:image
    };

    cart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    alert(name + " Added To Cart!");
}

/* Search Products */

function searchProducts(){

    let input =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

    let products =
    document.querySelectorAll(".product-item");

    products.forEach(product => {

        let title =
        product.querySelector("h5")
        .innerText
        .toLowerCase();

        if(title.includes(input)){

            product.style.display = "block";

        }
        else{

            product.style.display = "none";

        }

    });

}

/* Enter Key Search */

document.addEventListener("DOMContentLoaded",()=>{

const searchInput =
document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup",
function(event){

if(event.key === "Enter"){

searchProducts();

}

});

}

});