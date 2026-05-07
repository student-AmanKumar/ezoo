let products = JSON.parse(localStorage.getItem("products")) || [
    

{name:"Maaza 600 ML",price:60,img:"https://i.pinimg.com/736x/36/bc/37/36bc37117b5b23f540ba6083c1a25c4a.jpg"},
{name:"Frooti 125 ML",price:10,img:"https://i.pinimg.com/736x/02/9d/2a/029d2a5b46ee80b4c833642a26617ea7.jpg"},
{name:"Maaza 150 ML",price:10,img:"https://i.pinimg.com/736x/23/44/de/2344de5580d6ba7b503c8752bb8233b3.jpg"},
{name:"sprite 355 ML",price:20,img:"https://i.pinimg.com/736x/0f/3f/0c/0f3f0ca59bf74ea76d1bdd725ea2e251.jpg"},
{name:"Cola 355 ML",price:20,img:"https://i.pinimg.com/1200x/53/99/33/53993397d30ff8eb80ab614b577b2f5e.jpg"},
{name:"Fanta 355 ML",price:20,img:"https://i.pinimg.com/1200x/fc/af/27/fcaf271f01117eefebed74490359cd9d.jpg"},
{name:"Fanta Grape  350 ML",price:25,img:"https://i.pinimg.com/736x/b9/15/5c/b9155ca96a8f93963887b91d0be0d1fe.jpg"},
{name:"Pepsi 350 ML",price:20,img:"https://i.pinimg.com/736x/23/22/ef/2322efde1d0b81b9bd6938a294ad46db.jpg"},
{name:"Mrinda 350 ML",price:20,img:"https://i.pinimg.com/1200x/96/2a/63/962a630c2bf60f48cf5172fd23967f99.jpg"},
{name:"7up 350 ML",price:20,img:"https://i.pinimg.com/1200x/70/b5/9c/70b59cea2b205773444c43fba5e0f5c2.jpg"},
{name:"Pineapple 330 ML",price:20,img:"https://i.pinimg.com/736x/87/7e/6b/877e6bd7dbaa9e3778dc50da490aabbd.jpg"},
{name:"Strawberry 330 ML",price:20,img:"https://i.pinimg.com/736x/cd/d9/0f/cdd90fa98c1bab5973d355319a38f936.jpg"},
{name:"Sting 330 ML",price:20,img:"https://i.pinimg.com/1200x/33/07/77/33077799c57138265c32f27fa1822c7e.jpg"},
{name:"Redbull 250 ML",price:20,img:"https://i.pinimg.com/1200x/f9/68/e3/f968e3a1d474e1c19a91b508231a88c8.jpg"},
{name:"Sprite 750 ML",price:50,img:"https://i.pinimg.com/736x/22/12/4f/22124f3a800b39e0f3a5fe549875db55.jpg"},
{name:"Dew 750 ML",price:50,img:"https://i.pinimg.com/736x/bc/0b/c0/bc0bc0f6c974a030037f51aacdfe9417.jpg"},
{name:"Cola 750 ML",price:50,img:"https://i.pinimg.com/1200x/c5/60/3c/c5603c2073ab5af1028ea7017265ac82.jpg"},
{name:"Limka 750 ML",price:50,img:"https://i.pinimg.com/736x/1c/18/44/1c1844edf8aeaaf0e7804af733312069.jpg"},
{name:"Dew 300 ML",price:22,img:"https://i.pinimg.com/736x/67/ff/af/67ffaf8cbc654b175a1f2dc34e9d0d79.jpg"},
{name:"Pepsi 300 ML",price:22,img:"https://i.pinimg.com/736x/e1/86/58/e186580cc54176f4dc53e052bd459588.jpg"},
{name:"Fanta  300 ML",price:22,img:"https://i.pinimg.com/1200x/4a/b4/da/4ab4dac46078c9ac507b1b63cf4c3fa6.jpg"},
{name:"Coca Cola 300 ML",price:22,img:"https://i.pinimg.com/1200x/3d/5d/1c/3d5d1cb902e9bd8c2577b990968c63a8.jpg"},
{name:"Bisleri ",price:20,img:"https://i.pinimg.com/1200x/9c/98/75/9c9875ffd812ef7ed4aab9b84d98acba.jpg"},
{name:"Param Milk",price:20,img:"https://i.pinimg.com/1200x/05/b7/e3/05b7e30e6bfebb4d78c4b8cd8dafea63.jpg"},
{name:"Lassi",price:20,img:"https://i.pinimg.com/1200x/66/17/f6/6617f68430cc396bfeb8cfa4ecce1f26.jpg"},
{name:"Litchi Lassi",price:30,img:"https://i.pinimg.com/1200x/29/6f/db/296fdb211f932816f2cb9d4d9d4b732f.jpg"},
{name:"Mango Lassi",price:30,img:"https://i.pinimg.com/1200x/8e/67/51/8e6751f474c575e0ce92330fddad393c.jpg"},
{name:"Sprite 2L",price:95,img:"https://i.pinimg.com/1200x/67/70/ff/6770ffd0c88c134e86c1dc3e3e584f3c.jpg"},
{name:"Pepsi 2L",price:95,img:"https://i.pinimg.com/736x/80/01/a5/8001a5ed6473e5b59f9ff8c981ccc23e.jpg"},
{name:"Fanta 2L",price:95,img:"https://i.pinimg.com/736x/67/00/e5/6700e50d03bc22f4221420f3dd57ec1c.jpg"},
{name:"Dew 2L",price:95,img:"https://i.pinimg.com/1200x/2e/fd/c7/2efdc7b841225f1614c505545c339920.jpg"},
{name:"Thumsup 2L",price:95,img:"https://i.pinimg.com/1200x/a6/9c/df/a69cdf9732cb9f305b524695be3c3784.jpg"},
{name:"Coca Cola 2L",price:95,img:"https://i.pinimg.com/1200x/9c/d6/f7/9cd6f72abc183cbe61528703d20ad2d0.jpg"},
{name:"Mrinda 2L",price:95,img:"https://i.pinimg.com/736x/04/11/b1/0411b112c0d86317a0d98634daf617c8.jpg"},
{name:"Frooti 2L",price:100,img:"https://i.pinimg.com/736x/cb/6b/95/cb6b95585dadc5803d6a6024112583d7.jpg"},
{name:"Orange Juice",price:50,img:"https://i.pinimg.com/1200x/c9/41/19/c941196f61d17f81ffa61126e8336dfc.jpg"},
{name:"Real Juice",price:80,img:"https://i.pinimg.com/736x/17/10/07/171007fe6e222c515fd132d758f26e5f.jpg"},
{name:"Dew 400 ML",price:20,img:"https://i.pinimg.com/736x/72/98/6a/72986a712ae3625831c2a8741e59be4f.jpg"},
{name:"Sprite 400 ML ",price:20,img:"https://i.pinimg.com/1200x/ce/a1/7a/cea17ace40dca9bbb1451fcc7146048a.jpg"},
{name:"Thumpsup 400 ML",price:20,img:"https://i.pinimg.com/736x/b9/cd/13/b9cd13acd3cfba24ecb84e12ddb3347b.jpg"},







]

let cart={}

let total=0

let billNumber = localStorage.getItem("billNumber") || 100

document.getElementById("billNo").innerText=billNumber



function loadProducts(){

let container=document.getElementById("products")


container.innerHTML=""

products.forEach((p,i)=>{

let div=document.createElement("div")

div.className="product"


div.innerHTML=`

<img src="${p.img}">
<p>${p.name}</p>
₹${p.price}

`

div.onclick=()=>addItem(i)

container.appendChild(div)

})

}





let billingStarted = false; // Flag for single billing per customer

function startBilling() {
    let name = document.getElementById("cname").value.trim();
    let mobile = document.getElementById("cmobile").value.trim();
    let address = document.getElementById("caddress").value.trim();

    if(name === "" || mobile === "" || address === ""){
        alert("⚠️ Fill customer details first!");
        return;
    }

    if(billingStarted){
        alert("ℹ️ Customer details already filled!");
        return;
    }

    billingStarted = true; // mark billing as started

    // 🔊 Play start sound
    let sound = document.getElementById("startSound");
    sound.pause();
    sound.currentTime = 0;
    sound.play().catch(err=>console.log("Audio play failed", err));

    // Enable products
    let productsDiv = document.getElementById("products");
    productsDiv.style.pointerEvents = "auto";
    productsDiv.style.opacity = "1";

    // Fill bill customer details
    document.getElementById("billCustomer").innerText = name;
    document.getElementById("billMobile").innerText = mobile;
    document.getElementById("billAddress").innerText = address;

    // ✅ Show welcome popup
    let popup = document.getElementById("welcomePopup");
    document.getElementById("welcomeName").innerText = name;
    popup.style.display = "block";

    setTimeout(() => {
        popup.style.display = "none";
    }, 2500);
}
function startBilling(){

let name=document.getElementById("cname").value
let mobile=document.getElementById("cmobile").value
let address=document.getElementById("caddress").value

if(name==""||mobile==""||address==""){

alert("Fill all customer details first")

return


}
    // 🔊 Play sound (user click, allowed)
    let sound = document.getElementById("startSound");
    sound.pause();       // stop if playing
    sound.currentTime = 0; 
    sound.play().catch(err=>{
        console.log("Audio play failed:", err);
    });

    // Enable products
document.getElementById("products").style.pointerEvents="auto"
document.getElementById("products").style.opacity="1"
//  Fill bill details

document.getElementById("billCustomer").innerText=name
document.getElementById("billMobile").innerText=mobile
document.getElementById("billAddress").innerText=address
 // ✅ Show welcome popup
    let popup = document.getElementById("welcomePopup");
    document.getElementById("welcomeName").innerText = name;

    popup.style.display = "block";

    // Hide popup after 2.5 seconds
    setTimeout(() => {
        popup.style.display = "none";
    }, 2500);

}



function addItem(i){

    let name = document.getElementById("cname").value.trim();
    let mobile = document.getElementById("cmobile").value.trim();
    let address = document.getElementById("caddress").value.trim();

    // 🚫 BLOCK if customer not filled
    if(name === "" || mobile === "" || address === ""){
        alert("⚠️ Please fill customer details first !");
        return;
    }

    let p = products[i];

    if(cart[p.name]){
        cart[p.name].qty++;
    } else {
        cart[p.name] = {price:p.price, qty:1};
    }

    renderBill();
    // sound 

    let sound = document.getElementById("addSound");
sound.currentTime = 0;
sound.play();
}


function renderBill(){

let table=document.getElementById("billTable")

table.innerHTML=`

<tr>
<th>Item</th>
<th>Qty</th>
<th>Rate</th>
<th>Total</th>
</tr>

`

total=0

let items=0
let qty=0

for(let item in cart){

let q=cart[item].qty
let price=cart[item].price

let t=q*price

items++

qty+=q

total+=t

table.innerHTML+=`

<tr>

<td>${item}</td>

<td>${q}</td>

<td>${price}</td>

<td>${t}</td>

</tr>

`

}

document.getElementById("grandTotal").innerText=total
document.getElementById("totalItems").innerText=items
document.getElementById("totalQty").innerText=qty

}


function printBill(){

if(total==0){

alert("No items added")

return

}

window.print()

billNumber++

localStorage.setItem("billNumber",billNumber)

}



// whatsapp bill  share  
function shareWhatsApp(){

if(total == 0){
    alert("No items in bill");
    return;
}

let name = document.getElementById("cname").value || "Customer";
let mobile = document.getElementById("cmobile").value;
let address = document.getElementById("caddress").value || "N/A";

if(!mobile){
    alert("Enter mobile number");
    return;
}

let billNo = document.getElementById("billNo").innerText;
let date = document.getElementById("date").innerText;
let time = new Date().toLocaleTimeString();

// ===== MESSAGE START =====
let message = "";

// HEADER (center feel)
message += "        🏪 *BHOLA COLD DRINKS* %0A";
message += "     Bhamori Khurd %0A";
message += "   Phone: 7247835971 %0A";

message += "================================%0A";

// BILL INFO
message += "Bill No : " + billNo + "%0A";
message += "Date    : " + date + "%0A";
message += "Time    : " + time + "%0A";

message += "================================%0A";

// CUSTOMER INFO
message += "Customer: " + name + "%0A";
// message += "Mobile  : " + mobile + "%0A";
// message += "Address : Bhamori %0A";
message += "Mobile  : " + mobile + "%0A";
message += "Address : " + address + "%0A";
message += "================================%0A";
if(!name) name = "Customer";
if(!address) address = "Not Provided";

// TABLE HEADER
message += "*Item         Qty   Rate   Total*%0A";
message += "--------------------------------%0A";

let totalItems = 0;
let totalQty = 0;

// ITEMS LOOP
for(let item in cart){

let qty = cart[item].qty;
let price = cart[item].price;
let t = qty * price;

totalItems++;
totalQty += qty;

// perfect spacing
let itemName = item.padEnd(12, " ");
let qtyStr = String(qty).padEnd(5, " ");
let priceStr = String(price).padEnd(7, " ");

message += itemName + qtyStr + priceStr + t + "%0A";
}

message += "--------------------------------%0A";

// SUMMARY
message += "Total Items: " + totalItems + "%0A";
message += "Total Qty  : " + totalQty + "%0A";

message += "================================%0A";

// TOTAL
message += " *Total = ₹" + total + "* %0A";

message += "================================%0A";

// PAYMENT + FOOTER
message += "Mode of Payment: Cash %0A";
message += "%0A";
message += " *Thank You! Visit Again!*";

// ===== WHATSAPP OPEN =====
let url = "https://wa.me/91" + mobile + "?text=" + message;

window.open(url, "_blank");

//  ✅ BILL NUMBER INCREASE AFTER SHARE
billNumber++
localStorage.setItem("billNumber", billNumber)
document.getElementById("billNo").innerText = billNumber

}

function shareEmail(){

if(total==0){

alert("Customer has not bought anything")

return
}
}



function searchProduct(){

let input=document.getElementById("search").value.toLowerCase()

let cards=document.querySelectorAll(".product")

cards.forEach(card=>{

let name=card.innerText.toLowerCase()

card.style.display=name.includes(input)?"block":"none"

})

}


function loadDate(){

let d=new Date()

document.getElementById("date").innerText=d.toLocaleDateString()
document.getElementById("time").innerText=d.toLocaleTimeString()

}


loadProducts()

loadDate() 
// 👇
function checkCustomerDetails(){

    let name = document.getElementById("cname").value.trim();
    let mobile = document.getElementById("cmobile").value.trim();
    let address = document.getElementById("caddress").value.trim();

    let productsDiv = document.getElementById("products");

    if(name !== "" && mobile !== "" && address !== ""){
        productsDiv.classList.remove("disabled");
        productsDiv.classList.add("active");
    } else {
        productsDiv.classList.add("disabled");
        productsDiv.classList.remove("active");
    }
}
loadProducts()
function loadDate(){

    setInterval(()=>{

        let d = new Date();

        // Date
        document.getElementById("date").innerText = d.toLocaleDateString();
                document.getElementById("billdate").innerText = d.toLocaleDateString();


        // Time (HH:MM:SS format)
        let time = d.toLocaleTimeString();
        document.getElementById("time").innerText = time;

    },1000); //  1 sec update

}
function startClock(){

    setInterval(()=>{

        let d = new Date();

        // TIME (Indian format)
        let hours = d.getHours();
        let minutes = String(d.getMinutes()).padStart(2,'0');
        let seconds = String(d.getSeconds()).padStart(2,'0');

        let ampm = hours >= 12 ? "PM" : "AM";

        hours = hours % 12;
        hours = hours ? hours : 12; // 0 ko 12 karo
        hours = String(hours).padStart(2,'0');

        document.getElementById("hours").innerText = hours;
        document.getElementById("minutes").innerText = minutes;
        document.getElementById("seconds").innerText = seconds;
        document.getElementById("ampm").innerText = ampm;

        // DATE (Indian format)
        let date = d.toLocaleDateString('en-IN',{
             weekday:'long',
    day:'numeric',
    month:'short',
    year:'numeric'
        }).replace(',', '');

        document.getElementById("date").innerText = date;

    },1000);

}
startClock();


// 🔍 SEARCH FUNCTION (yahi add karo)
function searchProduct(value){

    // agar value pass nahi hui to niche wale input se le lo
    if(!value){
        value = document.getElementById("search").value;
    }

    let input = value.toLowerCase();

    let cards = document.querySelectorAll(".product");

    cards.forEach(card=>{
        let name = card.innerText.toLowerCase();
        card.style.display = name.includes(input) ? "block" : "none";
    });

}
// light mode

function toggleTheme(){
    document.body.classList.toggle("light-mode");
}