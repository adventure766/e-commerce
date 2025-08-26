setTimeout(() => {
    
let productLink = '/public/pages/products.html'
let params = new URLSearchParams(window.location.search);
let productId = parseInt(params.get("id"));
let productName = params.get("name");
console.log(productId);


// DOM qery selector

let defaultPage = document.querySelector(".product-container")
let product_Details = document.querySelector(".product-gallery-details")
let productReview = document.querySelector(".review-list")
let productDetailes_card = document.querySelector(".product_details")
let pageLocation= document.querySelector(".page-location")
let foundProduct= document.querySelector(".found_product")



const checkLink = function(details){
    details
    let myLocation = window.location.href
    if(myLocation.toLocaleLowerCase().includes("id")){
        console.log("yes sir")
        productDetails(details)
    }else{
        console.log("no sir")
        productDefault(details)
    }
}

const getProducts = async () => {
    let request = await fetch('https://dummyjson.com/products?limit=100');
    let result = await request.json();
    let allProducts = result.products;
    
    checkLink(allProducts)
};





const productDetails = function(allProducts){
    
    
    // Find product by ID
    let productFound = allProducts.find(product => product.id === productId);
    if (productFound) {
        productDetailes_card.style.display = 'block'
        filter.style.display = 'none'
        pageLocation.innerHTML =`<h3 class="page-location">Home > Products > #${productFound.category} > ${productFound.title}</h3>`
        console.log(productFound);
        let ratingDom = function(ratingNumber){
    if(ratingNumber <= 1){
        ratingCount = `⭐ (${ratingNumber})`
    }else if(ratingNumber <= 2){
        ratingCount = `⭐⭐ (${ratingNumber})`
    }else if(ratingNumber <= 3){
        ratingCount = `⭐⭐⭐ (${ratingNumber})`
    }
    else if(ratingNumber <=4){
        ratingCount = `⭐⭐⭐⭐ (${ratingNumber})`
    }else if(ratingNumber <=5){
        ratingCount = `⭐⭐⭐⭐⭐ (${ratingNumber})`
    }else{
        console.log("there is error")
    }
}
ratingDom(productFound.rating)
let oldPrice = productFound.price / (1 - productFound.discountPercentage / 100);
        product_Details.innerHTML = `<div class="product-gallery">
                    <div class="product-main-img">
                        <img src="${productFound.thumbnail}" alt="" class="main-img">
                    </div>
                    <div class="product-img-list">
                        <img src="/image/place holder (1000x1000).jpg" alt="" class="list-img">
                        <img src="/image/place holder (1000x1000).jpg" alt="" class="list-img">
                        <img src="/image/place holder (1000x1000).jpg" alt="" class="list-img">
                        <img src="/image/place holder (1000x1000).jpg" alt="" class="list-img">
                        
                    </div>
                </div>
                <div class="product-details">
                    <h3 class="product-brand">${productFound.brand}</h3>
                    <h2 class="product-d-name">${productFound.title}</h2>
                    <h1 id="product-price">$${productFound.price} <span style="font-size: 20px; margin-left: 5px; margin-top: 10px;" >%${productFound.discountPercentage} Off</span></h1>
                    <h3 class="product-old-price">$${oldPrice.toFixed(2)}</h3>
                    <h3 class="product-category-text">Product Description</h3>
                    <h4 class="product-description">${productFound.description}</h4>
                    <h3 class="product-category-text">Category</h3>
                    <h3 id="product-category">#${productFound.category}</h3>
                    <h3 class="product-availability-text">Availability</h3>
                    <h3 id="product-availability">${productFound.availabilityStatus}</h3>
                    <h3 class="product-additional-information">Product Additional Information</h3>
                    <div class="product-additional">
                        <div class="bx">
                            <img src="/image/free-delivery-icon.svg" alt="" class="bx-icon">
                            <h4 class="bx-title">Delivery <br><span style="font-size: 15px;" >Free of cost</span></h4>
                        </div>
                        <div class="bx">
                            <img src="/image/return-icon.svg" alt="" class="bx-icon">
                            <h4 class="bx-title">Return <br><span style="font-size: 15px;" >${productFound.returnPolicy}</span></h4>
                        </div>
                        <div class="bx">
                            <img src="/image/shipping-icon.svg" alt="" class="bx-icon">
                            <h4 class="bx-title">shipping <br><span style="font-size: 15px;" >${productFound.shippingInformation}</span></h4>
                        </div>
                        <div class="bx">
                            <img src="/image/warranty-budge-icon.svg" alt="" class="bx-icon">
                            <h4 class="bx-title">warranty <br><span style="font-size: 15px;" >${productFound.warrantyInformation}</span></h4>
                        </div>
                        <div class="bx">
                            <img src="/image/Weight-icon.svg" alt="" class="bx-icon">
                            <h4 class="bx-title">Weight <br><span style="font-size: 15px;" >${productFound.weight}</span></h4>
                        </div>
                    </div>
                    <div class="quantity-btns">
                        <input type="number" name="" class="quantity">
                        <button class="add-to-cart-btn"><i style="color: white;" class="fa-solid fa-cart-plus"></i> <span style="font-weight: bold; margin-left: 10px; color: white; " >Add to cart</span></button> 
                        <button class="buy-now"><i style="color: white;"  class="fa-solid fa-credit-card"></i> <span style="font-weight: bold; margin-left: 10px; color: white; " >Buy now</span></button> 
                    </div>
                </div>`
                let quantityDom = document.querySelector(".quantity")
let quantityTotal =1
quantityDom.value = quantityTotal
                let reviewText = document.querySelector(".review-text")
                reviewText.innerHTML = `<h1 class="review-text">Product Review <br> <span style="font-size: 17px;  display: flex; " >${ratingCount}</span> </h1>`
                productFound.reviews.forEach(review =>{
                    let ratingCount;
let ratingDom = function(ratingNumber){
    if(ratingNumber <= 1){
        ratingCount = `⭐ (${ratingNumber})`
    }else if(ratingNumber <= 2){
        ratingCount = `⭐⭐ (${ratingNumber})`
    }else if(ratingNumber <= 3){
        ratingCount = `⭐⭐⭐ (${ratingNumber})`
    }
    else if(ratingNumber <=4){
        ratingCount = `⭐⭐⭐⭐ (${ratingNumber})`
    }else if(ratingNumber <=5){
        ratingCount = `⭐⭐⭐⭐⭐ (${ratingNumber})`
    }else{
        console.log("there is error")
    }
}
ratingDom(review.rating)
let postedDate = review.date.split("T")
console.log(postedDate)
                    productReview.innerHTML +=`<div class="review-card">
                        <div class="card-header">
                            <h1 class="user-icon"><i class="fa-solid fa-user"></i></h1>
                            <h4 class="user-name-rating">${review.reviewerName} <br><span style="font-size: 13px; display:flex; width:120px;  border-left: 2px solid red; padding-left: 5px; " >${ratingCount}</span></h4>
                            <h4 class="rating-date">${postedDate[0]}</h4>
                        </div>
                        <h2 class="rating-comment">${review.comment}</h2>
                    </div>`
                })
    }
    allProducts.filter((product)=>{
        if(product.category === productFound.category){
            let ratingCount;
let ratingDom = function(ratingNumber){
    if(ratingNumber <= 2){
        ratingCount = `⭐ (${ratingNumber})`
    }else if(ratingNumber <= 3){
        ratingCount = `⭐⭐ (${ratingNumber})`
    }else if(ratingNumber <= 4){
        ratingCount = `⭐⭐⭐ (${ratingNumber})`
    }
    else if(ratingNumber <=5){
        ratingCount = `⭐⭐⭐⭐ (${ratingNumber})`
    }else if(ratingNumber <=6){
        ratingCount = `⭐⭐⭐⭐⭐ (${ratingNumber})`
    }else{
        console.log("there is error")
    }
}
ratingDom(product.rating)
            console.log(product)
            defaultPage.style.display = 'none'
            foundProduct.innerHTML += `<div class="product-frame">
                <img src="${product.thumbnail}" alt="" class="product-img">
                <h3 class="product-rate" >${ratingCount}</h3>
                <a href="${productLink}?name=${product.title}&id=${product.id}" ><h2 class="product-name" >${product.title} </h2> </a>
                <h1 class="delivery-status"><i class="fa-solid fa-ship" style="color: red;" ></i> ${product.shippingInformation}</h1>
                <h3 class="product-category">#${product.category}</h3>
                <div class="bottom">
                    <div class="add-to-cart">
                    <img src="/image/cart-plus.png" alt="" class="cart-plus">
                    <h4 class="cart-text">Add to cart</h4>
                </div>
                <div class="price-tag">
                    <h1 class="product-price">$${product.price}</h1>
                    <h5 class="product-discount">%${product.discountPercentage} off</h5>
                </div>
                </div>
            </div>`
            defaultPage.style = 'margin-top : 73%; margin-left: 11%'
        }
    })
}

const productDefault = function(productsData){

    productDetailes_card.style.display= 'none'
    foundProduct.style.display = 'none'
    productsData.forEach(product =>{
        let ratingCount;
let ratingDom = function(ratingNumber){
    if(ratingNumber <= 2){
        ratingCount = `⭐ (${ratingNumber})`
    }else if(ratingNumber <= 3){
        ratingCount = `⭐⭐ (${ratingNumber})`
    }else if(ratingNumber <= 4){
        ratingCount = `⭐⭐⭐ (${ratingNumber})`
    }
    else if(ratingNumber <=5){
        ratingCount = `⭐⭐⭐⭐ (${ratingNumber})`
    }else if(ratingNumber <=6){
        ratingCount = `⭐⭐⭐⭐⭐ (${ratingNumber})`
    }else{
        console.log("there is error")
    }
}
        ratingDom(product.rating)
    defaultPage.innerHTML += `<div class="product-frame">
                <img src="${product.thumbnail}" alt="" class="product-img">
                <h3 class="product-rate" >${ratingCount}</h3>
                <a href="${productLink}?name=${product.title}&id=${product.id}" ><h2 class="product-name" >${product.title} </h2> </a>
                <h1 class="delivery-status"><i class="fa-solid fa-ship" style="color: red;" ></i> ${product.shippingInformation}</h1>
                <h3 class="product-category">#${product.category}</h3>
                <div class="bottom">
                    <div class="add-to-cart">
                    <img src="/image/cart-plus.png" alt="" class="cart-plus">
                    <h4 class="cart-text">Add to cart</h4>
                </div>
                <div class="price-tag">
                    <h1 class="product-price">$${product.price}</h1>
                    <h5 class="product-discount">%${product.discountPercentage} off</h5>
                </div>
                </div>
            </div>`
    })
}



getProducts();

// filter-logic
let filter = document.querySelector(".filter")
let filterIcon = document.querySelector(".filter-icon")
let filterCard = document.querySelector(".filter-card")
let categoryOption = document.querySelector(".category-options")
let sortOption = document.querySelector(".sort-options")
let priceOption = document.querySelector(".price-options")
let availabilityOption = document.querySelector(".availability-options")
let discountOption = document.querySelector(".discount-options")
let brandOption = document.querySelector(".brands-options")
let returnOption = document.querySelector(".return-options")
let warrantyOption = document.querySelector(".warranty-options")
let ratingOption = document.querySelector(".rating-options")
let filterclearBtn = document.querySelector(".filter-card")
let filtersubmitBt = document.querySelector(".submit")
let minPrice = document.querySelector(".min-price")
let maxPrice = document.querySelector(".max-price")
let closeBtn = document.querySelector(".close-filter-icon")


let filterChoice = [{
    "category":[],
    // "price":[{'min':minPrice.value,"max":maxPrice.value}],
    "brand":[],
    "discount":[],
    "rating":[],
    "warranty":[],
    "return":[],
    "avaialability":[],
    "sortBy":"",
}]

const getFilterChoice = () => {

    categoryOption.addEventListener("click", (e) => {
        if (e.target.classList.value !== "category-options" && e.target.classList.value !== "category-options-text") {
            let text = e.target.innerText;
            e.target.style = 'border:1px solid red; color: black;';
            if (!filterChoice[0].category.includes(text)) {
                filterChoice[0].category.push(text);
            } else {
                alert("already there");
            }
        }
    });

    brandOption.addEventListener("click", (e) => {
        if (e.target.classList.value !== "brands-options" && e.target.classList.value !== "brands-options-text") {
            let text = e.target.innerText;
            e.target.style = 'border:1px solid red; color: black;';
            if (!filterChoice[0].brand.includes(text)) {
                filterChoice[0].brand.push(text);
            } else {
                alert("already there");
            }
        }
    });

    discountOption.addEventListener("click", (e) => {
        if (e.target.classList.value !== "discount-options" && e.target.classList.value !== "discount-options-text") {
            let text = e.target.innerText;
            e.target.style = 'border:1px solid red; color: black;';
            if (!filterChoice[0].discount.includes(text)) {
                filterChoice[0].discount.push(text);
            } else {
                alert("already there");
            }
        }
    });

    availabilityOption.addEventListener("click", (e) => {
        if (e.target.classList.value !== "availability-options" && e.target.classList.value !== "availability-options-text") {
            let text = e.target.innerText;
            e.target.style = 'border:1px solid red; color: black;';
            if (!filterChoice[0].avaialability.includes(text)) {
                filterChoice[0].avaialability.push(text);
            } else {
                alert("already there");
            }
        }
    });

    ratingOption.addEventListener("click", (e) => {
        if (e.target.classList.value !== "rating-options" && e.target.classList.value !== "rating-options-text") {
            let text = e.target.innerText;
            e.target.style = 'border:1px solid red; color: black;';
            if (text === "⭐") text = 1;
            else if (text === "⭐⭐") text = 2;
            else if (text === "⭐⭐⭐") text = 3;
            else if (text === "⭐⭐⭐⭐") text = 4;
            else if (text === "⭐⭐⭐⭐⭐") text = 5;
            if (!filterChoice[0].rating.includes(text)) {
                filterChoice[0].rating.push(text);
            } else {
                alert("already there");
            }
        }
    });

    warrantyOption.addEventListener("click", (e) => {
        if (e.target.classList.value !== "warranty-options" && e.target.classList.value !== "warranty-options-text") {
            let text = e.target.innerText;
            e.target.style = 'border:1px solid red; color: black;';
            if (!filterChoice[0].warranty.includes(text)) {
                filterChoice[0].warranty.push(text);
            } else {
                alert("already there");
            }
        }
    });

    returnOption.addEventListener("click", (e) => {
        if (e.target.classList.value !== "return-options" && e.target.classList.value !== "return-options-text") {
            let text = e.target.innerText;
            e.target.style = 'border:1px solid red; color: black;';
            if (!filterChoice[0].return.includes(text)) {
                filterChoice[0].return.push(text);
            } else {
                alert("already there");
            }
        }
    });

    sortOption.addEventListener("click", (e) => {
        if (e.target.classList.value !== "sort-options" && e.target.classList.value !== "sort-options-text") {
            let text = e.target.innerText;
            e.target.style = 'border:1px solid red; color: black;';
            if (filterChoice[0].sortBy !== text) {
                filterChoice[0].sortBy = text;
            } else {
                alert("already there");
            }
        }
    });

    
};

getFilterChoice();

const updateProductPage = ()=>{
    
    let finalChoice = [{
    "category":[],
    // "price":[{'min':'',"max":''}],
    "brand":[],
    "discount":[],
    "rating":[],
    "warranty":[],
    "return":[],
    "avaialability":[],
    "sortBy":"",
}]

const callFinalchoice = (finalProducts)=>{
    let item = finalProducts
    if (filterChoice[0].category.length < 1) {
    finalChoice[0].category = [item.category];
} else {
    finalChoice[0].category = filterChoice[0].category;
}

// // Price
// if (filterChoice[0].price[0].min.length < 1) {
//     finalChoice[0].price[0].min = [item.price];
// } else {
//     finalChoice[0].price[0].min = filterChoice[0].price[0].min;
// }

// if (filterChoice[0].price[0].max.length < 1) {
//     finalChoice[0].price[0].max = [item.price];
// } else {
//     finalChoice[0].price[0].max = filterChoice[0].price[0].max;
// }

// Brand
if (filterChoice[0].brand.length < 1) {
    finalChoice[0].brand = [item.brand];
} else {
    finalChoice[0].brand = filterChoice[0].brand;
}

// Discount
if (filterChoice[0].discount.length < 1) {
    finalChoice[0].discount = [item.discountPercentage];
} else {
    finalChoice[0].discount = filterChoice[0].discount;
}

// Rating
if (filterChoice[0].rating.length < 1) {
    finalChoice[0].rating = [item.rating];
} else {
    finalChoice[0].rating = filterChoice[0].rating;
}

// Warranty
if (filterChoice[0].warranty.length < 1) {
    finalChoice[0].warranty = [item.warrantyInformation];
} else {
    finalChoice[0].warranty = filterChoice[0].warranty;

}

// Return
if (filterChoice[0].return.length < 1) {
    finalChoice[0].return = [item.returnPolicy];
} else {
    finalChoice[0].return = filterChoice[0].return;
}

// Availability
if (filterChoice[0].avaialability.length < 1) {
    finalChoice[0].avaialability = [item.availabilityStatus];
} else {
    finalChoice[0].avaialability = filterChoice[0].avaialability;
}

// // SortBy
// if (!filterChoice[0].sortBy) {
//     finalChoice[0].sortBy = "defaultSort";
// } else {
//     finalChoice[0].sortBy = filterChoice[0].sortBy;
// }
item.filter(item => {
    // Check if product category matches any category in finalChoice
    if (finalChoice[0].category.some(category => category === item.category)) {
        
        defaultPage.innerHTML += `<div class="product-frame">
            <img src="${item.thumbnail}" alt="" class="product-img">
            <h3 class="product-rate">${ratingCount}</h3>
            <a href="${productLink}?name=${item.title}&id=${item.id}">
                <h2 class="product-name">${item.title}</h2>
            </a>
            <h1 class="delivery-status">
                <i class="fa-solid fa-ship" style="color: red;"></i> ${item.shippingInformation}
            </h1>
            <h3 class="product-category">#${item.category}</h3>
            <div class="bottom">
                <div class="add-to-cart">
                    <img src="/image/cart-plus.png" alt="" class="cart-plus">
                    <h4 class="cart-text">Add to cart</h4>
                </div>
                <div class="price-tag">
                    <h1 class="product-price">$${item.price}</h1>
                    <h5 class="product-discount">%${finalChoice[0].discount} off</h5>
                </div>
            </div>
        </div>`;
    } else {
        return;
    }
});

}

const checkFilter = ()=>{
    
    // const updatePrice = function () {
    //     filterChoice[0].price[0].max = maxPrice.value;
    //     filterChoice[0].price[0].min = minPrice.value;
    //     console.log(filterChoice[0].price[0].min.length)
    // };
    // updatePrice();
    // Category

const getChoosenProducts = async()=>{
    let request =await fetch ('https://dummyjson.com/products?limit=100')
    let result = await request.json()
    let allchoosenproducts = result.products
    callFinalchoice(allchoosenproducts)

}
getChoosenProducts()
console.log(finalChoice)
}

checkFilter()

}

filterIcon.addEventListener("click", ()=>{
    filterCard.style.display = 'block'
})

closeBtn.addEventListener("click", ()=>{
    filterCard.style.display = 'none'
})

filtersubmitBt.addEventListener("click", ()=>{
    defaultPage.innerHTML = ''
//    filterChoice[0].category.forEach(category => console.log(category))
   
   updateProductPage()
})




 
 // search-bar

    const getProductsdata = async ()=>{
        let request = await fetch('https://dummyjson.com/products?limit=100')
        let result = await request.json()
        let search_result = result.products
        updateDom(search_result)
        

    }

let searchBar = document.querySelector(".search-value")
let searchInput = document.querySelector(".search-bar")
let searchBtn = document.querySelector(".search-icon")
let searchBox = document.querySelector(".search")

const updateDom = function(products){
    searchInput.addEventListener("input",()=>{
    searchBar.style.display = 'grid'
    let query = searchInput.value.toLowerCase();

    const matched = products.filter(product =>
  product.title.toLowerCase().includes(query)
)


searchBar.innerHTML = ''

console.log(matched)
if(matched.length <=0){
        console.log("not available")
        searchBar.style.display = 'grid'
        searchBar.innerHTML = `<div class="error-message">
                <img src="/image/error-gif.gif" alt="" class="error-icon">
                <h4 class="error-text">Product Not Found!</h4>
            </div>`
    }
matched.forEach((matched)=>{
    let ratingCount;
     let ratingDom = function(ratingNumber){
    if(ratingNumber <= 2){
        ratingCount = `⭐ (${ratingNumber})`
    }else if(ratingNumber <= 3){
        ratingCount = `⭐⭐ (${ratingNumber})`
    }else if(ratingNumber <= 4){
        ratingCount = `⭐⭐⭐ (${ratingNumber})`
    }
    else if(ratingNumber <=5){
        ratingCount = `⭐⭐⭐⭐ (${ratingNumber})`
    }else if(ratingNumber <=6){
        ratingCount = `⭐⭐⭐⭐⭐ (${ratingNumber})`
    }else{
        console.log("there is error")
    }
}
ratingDom(matched.rating)
    searchBar.style.display = 'grid'
    searchBar.innerHTML += `<div class="search-result">
                <img src="${matched.thumbnail}" alt="" class="product-search-img">
            <a href="${productLink}?name=${matched.title}&id=${matched.id}"><h3 class="product-search-name">${matched.title}</h3></a>
            <h3 class="product-search-rating">${ratingCount}</h3>
            <h2 class="product-search-price">﹩${matched.price}</h2>
            </div>`
})

})
}

document.addEventListener("click",(event)=>{
    if(event.target !== searchBox && event.target !==searchBtn && event.target !==searchBar && event.target !==searchInput ){
        searchBar.style.display = 'none'
        searchBar.innerHTML =''
    }
})
getProductsdata()





}, 500);