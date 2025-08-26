setTimeout(() => {
    let images = [
    "/image/1.png",
    "/image/2.png",
    "/image/3.png",
    "/image/4.png"
]

let currentIndex = 0;
const slider = document.querySelector(".slider");

setInterval(() => {
  slider.style.opacity = 0;

  setTimeout(() => {
    currentIndex = (currentIndex + 1) % images.length;
    slider.src = images[currentIndex];
    slider.style.opacity = 1;
  }, 500); 
}, 5000);


// fetch products

let products = document.querySelector(".product-card")
let hotDeals = document.querySelector(".hot-deals")
let productLink = '/public/pages/products.html'
let hotdealschild = hotDeals.getElementsByClassName('product-card')
let newList = document.querySelector(".latest-products")
let loader = document.querySelector(".loader")
loader.style.display='block'
let ratingCount ;
let newlistschild = newList.getElementsByClassName('product-card')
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

// console.log(hotdealschild[0].innerHTML)

const hotdealsDOM = async ()=>{
    
    const loadingTimer = setTimeout(() => {
        loader.style.display = 'none'
    }, 3000);
    let request = await fetch('https://dummyjson.com/products?limit=100')
    let result = await request.json()
    let gethotDeals = result.products
    console.log(gethotDeals)
    gethotDeals.forEach(deals =>{
        if(deals.discountPercentage>15){
            
            ratingDom(deals.rating)
            hotdealschild[0].innerHTML += `<div class="product-frame">
                <img src="${deals.thumbnail}" alt="" class="product-img">
                <h3 class="product-rate" >${ratingCount}</h3>
                <a href="${productLink}?name=${deals.title}&id=${deals.id}" ><h2 class="product-name" >${deals.title} </h2> </a>
                <h1 class="delivery-status"><i class="fa-solid fa-ship" style="color: red;" ></i> ${deals.shippingInformation}</h1>
                <h3 class="product-category">#${deals.category}</h3>
                <div class="bottom">
                    <div class="add-to-cart">
                    <img src="/image/cart-plus.png" alt="" class="cart-plus">
                    <h4 class="cart-text">Add to cart</h4>
                </div>
                <div class="price-tag">
                    <h1 class="product-price">$${deals.price}</h1>
                    <h5 class="product-discount">%${deals.discountPercentage} off</h5>
                </div>
                </div>
            </div>`
        }else if(deals.id > 80){
            
            newlistschild[0].innerHTML += `<div class="product-frame">
                <img src="${deals.thumbnail}" alt="" class="product-img">
                <h3 class="product-rate" >${ratingCount}</h3>
                <a href="${productLink}?name=${deals.title}&id=${deals.id}"><h2 class="product-name" >${deals.title} </h2> </a>
                <h1 class="delivery-status"><i class="fa-solid fa-ship" style="color: red;" ></i> ${deals.shippingInformation}</h1>
                <h3 class="product-category">#${deals.category}</h3>
                <div class="bottom">
                    <div class="add-to-cart">
                    <img src="/image/cart-plus.png" alt="" class="cart-plus">
                    <h4 class="cart-text">Add to cart</h4>
                </div>
                <div class="price-tag">
                    <h1 class="product-price">$${deals.price}</h1>
                    <h5 class="product-discount">%${deals.discountPercentage} off</h5>
                </div>
                </div>
            </div>`
         
        }

    })
}

hotdealsDOM()
console.log(document.querySelectorAll('.category-img'));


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




}, 1000);