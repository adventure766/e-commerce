
        let menuOpen = document.querySelector(".menu-open")
        let menuClose = document.querySelector(".menu-close")
        let home = document.querySelector(".home")
        let category = document.querySelector(".category")
        let latest = document.querySelector(".latest")
        let trending = document.querySelector(".trending")
        let orders = document.querySelector(".orders")
        let search = document.querySelector(".search")
        let offer = document.querySelector(".offer")
        let dashboard = document.querySelector(".dashboard")

        menuOpen.addEventListener("click", ()=>{

            dashboard.style.display = 'flex'
            home.style.display = 'flex'
            latest.style.display = 'flex'
            category.style.display = 'flex'
            trending.style.display = 'flex'
            orders.style.display = 'flex'
            offer.style.display = 'flex'
            search.style.display = 'flex'
            menuClose.style.display = 'flex'
            menuOpen.style.display = 'none'

        })

        menuClose.addEventListener("click", ()=>{

            dashboard.style.display = 'none'
            home.style.display = 'none'
            latest.style.display = 'none'
            category.style.display = 'none'
            trending.style.display = 'none'
            orders.style.display = 'none'
            offer.style.display = 'none'
            search.style.display = 'none'
            menuClose.style.display = 'none'
            menuOpen.style.display = 'flex'
            window.location.href =""

        })


       

 // search-bar
 let productLink = '/public/pages/products.html'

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