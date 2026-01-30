let products = []
fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
        products = data
        categories(products)
        display(products)

    })
const select = document.getElementById('filter')

function categories(data) {
    const select = document.getElementById('filter')
    allcat = []
    data.forEach(el => {
        if (!allcat.includes(el.category)) {
            allcat.push(el.category)
        }
    })
    allcat.forEach(el => {
        select.innerHTML += `<option value="${el}">${el}</option>`
    })
}


function display(data) {

    let content = document.getElementById("product")
    content.innerHTML = ""
    data.forEach(element => {
        content.innerHTML += ` 
           <div class="card">
         <img src="${element.image}">
        <h3>${element.title}</h3>
       <p class="p1">${element.price}</p>
      <p class="p2">${element.description}</p>
      <p class="p3">${element.category}</p>
      <button>add to card</button>
        </div> 
        `
    });
}


select.addEventListener("change", filter)
function filter() {
    if (select.value === "all") {
        display(products)
    } else {
        console.log(select.value);


        let res = []
        products.forEach(el => {
            if (el.category === select.value)
                res.push(el)
        })
        display(res)

    }
}


document.getElementById("search").addEventListener("input",search)
function search(){
    const search =document.getElementById("search").value.toLowerCase()

    let res =[]
    products.forEach(el=>{
        if(el.title.toLowerCase().includes(search))
            res.push(el)
    })
    display(res)
}







