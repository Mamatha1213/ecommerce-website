
window.addEventListener("load", () => {

    document.getElementById("loader").style.display = "none";

});

document.getElementById("dark-btn").addEventListener("click", () => {

    document.body.classList.toggle("dark");

});

const text = "Biggest Sale Of The Year 🔥";

let index = 0;

function typeEffect(){

    if(index < text.length){

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect,100);

    }

}

typeEffect();

let cartCount = 0;
let wishCount = 0;
let totalPrice = 0;

document.getElementById("cart-count").innerText = cartCount;
document.getElementById("wish-count").innerText = wishCount;

const cartItems = document.getElementById("cart-items");

document.querySelectorAll(".cart-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        cartCount++;

        document.getElementById("cart-count").innerText = cartCount;

        const card = btn.parentElement.parentElement;

        const name = card.querySelector("h3").innerText;

        const price = Number(
            card.querySelector("p").innerText.replace("₹","")
        );

        totalPrice += price;

        document.getElementById("total-price").innerText = totalPrice;

    
        const li = document.createElement("li");

        li.innerText = `${name} - ₹${price}`;

        cartItems.appendChild(li);


        showToast("✅ Added To Cart");

    });

});

document.querySelectorAll(".wish-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        wishCount++;

        document.getElementById("wish-count").innerText = wishCount;

        showToast("❤️ Added To Wishlist");

    });

});

document.getElementById("search").addEventListener("keyup", (e) => {

    const value = e.target.value.toLowerCase();

    document.querySelectorAll(".product-card").forEach(card => {

        const name = card.querySelector("h3")
            .innerText.toLowerCase();

        if(name.includes(value)){

            card.style.display = "block";

        }

        else{

            card.style.display = "none";

        }

    });

});

function filterProducts(category){

    document.querySelectorAll(".product-card").forEach(card => {

        if(category === "all"){

            card.style.display = "block";

        }

        else if(card.classList.contains(category)){

            card.style.display = "block";

        }

        else{

            card.style.display = "none";

        }

    });

}
function showToast(message){

    const toast = document.getElementById("toast");

    toast.innerText = message;

    toast.style.display = "block";

    setTimeout(() => {

        toast.style.display = "none";

    },2000);

}
function scrollToProducts(){

    document.getElementById("products")
        .scrollIntoView({
            behavior:"smooth"
        });

}

document.querySelector(".cart").addEventListener("click", () => {

    document.getElementById("cart-sidebar")
        .classList.toggle("active");

});

const modal = document.getElementById("product-modal");

const modalImg = document.getElementById("modal-img");

const modalTitle = document.getElementById("modal-title");

const modalPrice = document.getElementById("modal-price");

document.querySelectorAll(".product-card img").forEach(img => {

    img.addEventListener("click", () => {

        const card = img.parentElement;

        modal.style.display = "flex";

        modalImg.src = img.src;

        modalTitle.innerText = card.querySelector("h3").innerText;

        modalPrice.innerText = card.querySelector("p").innerText;

    });

});

document.getElementById("close-modal").onclick = () => {

    modal.style.display = "none";

};