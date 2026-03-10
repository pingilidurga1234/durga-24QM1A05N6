
function showPage(page){

    document.querySelectorAll(".page").forEach(p=>{
    p.classList.remove("active")
    })
    
    document.getElementById(page).classList.add("active")
    
    if(page==="marketplace"){
    loadMarketplace()
    }
    
    if(page==="purchases"){
    loadPurchases()
    }
    
    if(page==="developer"){
    loadRequests()
    }
    
    }
    
    function showOptions(){
    document.getElementById("options").style.display="block"
    }
    
    
    
    let websites = JSON.parse(localStorage.getItem("websites")) || []
    let purchases = JSON.parse(localStorage.getItem("purchases")) || []
    let requests = JSON.parse(localStorage.getItem("requests")) || []
    
    
    document.getElementById("uploadForm").addEventListener("submit",function(e){
    
    e.preventDefault()
    
    let website={
    
    image:document.getElementById("image").value,
    name:document.getElementById("name").value,
    developer:document.getElementById("developerName").value,
    price:document.getElementById("price").value,
    demo:document.getElementById("demo").value
    
    }
    
    websites.push(website)
    
    localStorage.setItem("websites",JSON.stringify(websites))
    
    alert("Website uploaded!")
    
    this.reset()
    
    })
    
    
    
    document.getElementById("requestForm").addEventListener("submit",function(e){
    
    e.preventDefault()
    
    let req={
    
    name:document.getElementById("customerName").value,
    requirement:document.getElementById("requirements").value
    
    }
    
    requests.push(req)
    
    localStorage.setItem("requests",JSON.stringify(requests))
    
    alert("Request submitted!")
    
    this.reset()
    
    })
    
    
    
    function loadRequests(){
    
    let container=document.getElementById("requests")
    
    container.innerHTML=""
    
    requests.forEach(r=>{
    
    let div=document.createElement("div")
    
    div.innerHTML=`<p><b>${r.name}</b>: ${r.requirement}</p>`
    
    container.appendChild(div)
    
    })
    
    }
    
    
    
    function loadMarketplace(){
    
    let container=document.getElementById("marketCards")
    
    container.innerHTML=""
    
    websites.forEach((w,i)=>{
    
    let card=document.createElement("div")
    
    card.className="card"
    
    card.innerHTML=`
    
    <img src="${w.image}">
    
    <h3>${w.name}</h3>
    
    <p>Developer: ${w.developer}</p>
    
    <p>Price: ₹${w.price}</p>
    
    <a href="${w.demo}" target="_blank">View Demo</a>
    
    <br><br>
    
    <button onclick="buyWebsite(${i})">Buy</button>
    
    `
    
    container.appendChild(card)
    
    })
    
    }
    
    
    
    function buyWebsite(index){
    
    purchases.push(websites[index])
    
    localStorage.setItem("purchases",JSON.stringify(purchases))
    
    alert("Purchase request sent successfully.")
    
    }
    
    
    
    function loadPurchases(){
    
    let container=document.getElementById("purchaseList")
    
    container.innerHTML=""
    
    purchases.forEach(p=>{
    
    let div=document.createElement("div")
    
    div.className="card"
    
    div.innerHTML=`
    
    <h3>${p.name}</h3>
    
    <p>Developer: ${p.developer}</p>
    
    <p>Price: ₹${p.price}</p>
    
    <a href="${p.demo}" target="_blank">View Demo</a>
    
    `
    
    container.appendChild(div)
    
    })
    
    }