
const canvas = document.getElementById("canvas");
const dmoneyd = document.getElementById("hmoney");
const dmpsd = document.getElementById("hmps");
const cursorPowerBtn = document.getElementById("cursorPower");
const ore1= document.getElementById("ore1");
const storageButton = document.getElementById("storageButton");
const shopButton = document.getElementById("shopButton");
const rebirthBtn = document.getElementById("rebirthBtn");

let counts;
let ores = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
let oresd = [];
let prices = [100, 250, 1000, 5000, 25000, 100000, 1000000, 5000000, 30000000, 250000000, 10 ** 9, 10 ** 10];
let names = ["Coal", "Iron", "Tin", "Zinc", "Gold", "Ruby", "Emerald", "Topaz", "Amber", "Garnet", "Pearl", "Diamond"];
let money = 0;
let moneyd;
let crystals = 0;
let workerInterval = 1000;
let extraMoneyBoolean = false;
let letterPrice = "";
let letterProfit = "";
let letterMoney = "";
let letterOres = "";
let priced;
let profitd;
let crystalsMax;
let clickingOreNumber = 0;
let dupeWorker = false;
let raiseMax = 1.2;

//localStorage.clear();

setup();
fmoney();
setInterval(fmoney, 500)
dropdown();
setInterval(dropdown, 1000)

function setup(){
    defineValues();

    if(clickingOreNumber == 1){
        document.getElementById("canvaspic").src = "images/ores/ore2.png"
    }
}

canvas.onclick = function (){
    ores[clickingOreNumber] += 1;
}

storageButton.onclick = function (){
    saveData();
    window.location.href = "storage.html";
}

shopButton.onclick = function (){
    saveData();
    window.location.href = "shop.html"
}

function saveData(){
    localStorage.setItem("o", JSON.stringify(ores));
    localStorage.setItem("c", JSON.stringify(counts));
    localStorage.setItem("m", JSON.stringify(money));
    localStorage.setItem("wi", JSON.stringify(workerInterval));
    localStorage.setItem("lc", JSON.stringify(clickingOreNumber));
    localStorage.setItem("cr", JSON.stringify(crystals));
    localStorage.setItem("cm", JSON.stringify(crystalsMax));
    localStorage.setItem("em", JSON.stringify(extraMoneyBoolean));
    localStorage.setItem("p", JSON.stringify(prices));
    localStorage.setItem("rm", JSON.stringify(raiseMax));
}

//adds ores
setInterval(() => {
    for(var i = 0; i < 12; i++){
        ores[i] += counts[i];
    }
}, workerInterval);


//changes head
setInterval(() => {
    title = document.getElementById("title");
    title.textContent = `Ore Clicker 💰 ${Math.round(moneyd * 100) / 100}${letterMoney}`
}, 1000);

//changes crystal display
setInterval(() => {
    const crystalsText = document.getElementById("crystals");
    crystalsText.textContent = crystals;
})

function defineValues(){
    //localStorage.clear();
    if(!localStorage.getItem("o")){
        ores = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    }else{
        localores = localStorage.getItem("o");
        ores = JSON.parse(localores);
    }

    if(!localStorage.getItem("p")){
        prices = [100, 250, 1000, 5000, 25000, 100000, 1000000, 5000000, 30000000, 250000000, 10 ** 9, 10 ** 10];
    }else{
        let localprices = localStorage.getItem("p");
        prices = JSON.parse(localprices);
    }

    if(!localStorage.getItem("c")){
        counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    }else{
        localcounts = localStorage.getItem("c");
        counts = JSON.parse(localcounts);
        for(var j = 0; j < 12; j++){
            calc(prices[j], 0);
            document.getElementById(`w${j + 1}`).innerHTML = `${names[j]} Worker <br> 💰 ${priced}${letterPrice} 📌 ${counts[j]}`;
    }}

    if(!localStorage.getItem("cm")){
        crystalsMax = 5;
    }else{
        let localcrystalsMax = localStorage.getItem("cm");
        crystalsMax = JSON.parse(localcrystalsMax);
    }

    if(!localStorage.getItem("lc")){
        clickingOreNumber = 0;
    }else{
        let localclickingOreNumber = localStorage.getItem("lc");
        clickingOreNumber = JSON.parse(localclickingOreNumber);
    }

    if(!localStorage.getItem("em")){
        extraMoneyBoolean = false;
    }else{
        let localextraMoneyBoolean = localStorage.getItem("em");
        extraMoneyBoolean = JSON.parse(localextraMoneyBoolean);
    }

    if(!localStorage.getItem("wi")){
        workerInterval = 1000;
    }else{
        let localworkerInterval = localStorage.getItem("wi");
        workerInterval = JSON.parse(localworkerInterval);
    }

    if(!localStorage.getItem("m")){
        money = 0;
    }else{
        let localmoney = localStorage.getItem("m");
        money = JSON.parse(localmoney);
    }
    
    if(!localStorage.getItem("cr")){
        crystals = 0;
    }else{
        let localcrystals = localStorage.getItem("cr");
        crystals = JSON.parse(localcrystals);
    }

    if(!localStorage.getItem("dw")){
        dupeWorker = false;
    }else{
        let localdupeWorker = localStorage.getItem("dw");
        dupeWorker = JSON.parse(localdupeWorker);
    }
    
}

//displays money
function fmoney(){
    moneyd = money;
    calc(money, 3);
    dmoneyd.textContent = `${Math.round(moneyd * 100) / 100}${letterMoney} 💰`
}


//creates worker
function worker(name, id, price, count, arrayNumber){
    const rename = document.getElementById(id);
    switch(true){
        case money >= price:
            count = counts[arrayNumber];
            console.log(dupeWorker);
            if(dupeWorker){
                let chance = Math.round(Math.random() * (10 - 1) + 1);
                console.log(chance);
                switch(chance){
                    case 1:
                        counts[arrayNumber] += 2;
                        break;
                    default:
                        counts[arrayNumber] += 1;
                }
            }else{
                counts[arrayNumber] += 1
            }
            money -= price;
            price = prices[arrayNumber];
            prices[arrayNumber] *= 1.05;
            calc(price, 0);
            rename.innerHTML = `${name} <br> 💰 ${priced}${letterPrice} 📌 ${counts[arrayNumber]}` 
            break;
        case money < price: 
            console.log("Not Enough Money");
    }   
}


//money counting system
function calc(value, c, index){
    let d;
    let letter = "";
    switch(true){
        case value < Math.pow(10, 3):
            d = value;
            letter = "";
            break;
        case value >= Math.pow(10, 3) && value < Math.pow(10, 6):
            d = value / Math.pow(10, 3);
            letter = "k";
            break;
        case value >= Math.pow(10, 6) && value < Math.pow(10, 9):
            d = value / Math.pow(10, 6);
            letter = "m";
            break;
        case value >= Math.pow(10, 9) && value < Math.pow(10, 12):
            d = value / Math.pow(10, 9);
            letter = "b";
            break;
        case value >= Math.pow(10, 12) && value < Math.pow(10, 15):
            d = value / Math.pow(10, 12);
            letter = "t";
            break;
        default:
            value = value / Math.pow(10, 15);
            letter = "q"; 
            break;           
    }

    switch(c){
        case 0:
            priced = Math.round(d);
            letterPrice = letter;   
            break;
        case 1:
            profitd = Math.round(d);
            letterProfit = letter;
            break;
        case 2:
            oresd[index] = Math.round(d);
            letterOres = letter;
            break;
        case 3:
            moneyd = d;
            letterMoney = letter;
            break;
    }
}

//storage shortcut menu
function dropdown(){
    for(var i = 0; i < 12; i++){
        const dropdown = document.getElementsByClassName("dropdown");
        dropdown[i].style.backgroundImage = `url(images/ores/ore${i + 1}.png)`
        calc(ores[i], 2, i);
        dropdown[i].textContent = `${oresd[i]}${letterOres}`;
    }
}

// rebirth system
function rebirth(){
    if(money > 100000000000){
        let newcrystals = (Math.random() * (crystalsMax - 3) + 3) + 1;
        crystals += Math.floor(newcrystals);
        console.log({crystalsMax, newcrystals});
        document.getElementById("rebirthAnimation").style.display = "flex";
        h2 = document.getElementById("rebirthText");
        h2.innerHTML = `You got <br> ${Math.floor(newcrystals)} Crystals`;
        localStorage.removeItem("c");
        localStorage.removeItem("m");
        localStorage.removeItem("o");

        if(extraMoneyBoolean){
            let extraMoney = Math.floor(Math.random() * (2500 - 500) + 500);
            console.log(extraMoney);
            money = 0 + extraMoney;
        }else{
            money = 0;
        }

        prices = [100, 250, 1000, 5000, 25000, 100000, 1000000, 5000000, 30000000, 250000000, 10 ** 9, 10 ** 10];
        ores = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    }else{
        console.log("Not enough money");
    }
}

//rebirth button
rebirthBtn.onclick = function(){
    document.getElementById("rebirthAnimation").style.display = "none";
}