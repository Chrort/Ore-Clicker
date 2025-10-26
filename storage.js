const mineButton = document.getElementById("mineButton");
const shopButton = document.getElementById("shopButton");

let localores = localStorage.getItem("o");
let localcounts = localStorage.getItem("c");
let localmoney = localStorage.getItem("m");
let localworkerInterval = localStorage.getItem("wi");
let localraiseMax = localStorage.getItem("rm");
let ores = JSON.parse(localores);
let counts = JSON.parse(localcounts);
let money = JSON.parse(localmoney);
let workerInterval = JSON.parse(localworkerInterval);
let raiseMax = JSON.parse(localraiseMax);

let sellPrices = [1, 5, 25, 150, 800, 3500, 40000, 250000, 1250000, 7500000, 30000000, 500000000];
let sellPricesS = [1, 5, 25, 150, 800, 3500, 40000, 250000, 1250000, 7500000, 30000000, 500000000];
let sellPricesd = [];
let letterSellPrice = ``;
let letterMoney;
let moneyd;

setup();
addingOres();
setInterval(addingOres, workerInterval);

function setup(){
    //localStorage.clear();
    for(var i = 0; i < 12; i++){
        const div = document.getElementById(`item${i + 1}`);
        div.style.backgroundImage = `url(images/ores/ore${i + 1}.png)`
        switch(i){
            case 1:
                div.style.backgroundSize = "50%";
                break;
            case 2:
                div.style.backgroundSize = "30%";
                break;
            case 3:
                div.style.backgroundSize = "30%";
                break;
            case 10:
                div.style.backgroundSize = "45%";
                break;
            default:
                div.style.backgroundSize = "40%";
        }
    }

    if(localStorage.getItem("s")){
        let localSellPrices = localStorage.getItem("s");
        sellPrices = JSON.parse(localSellPrices);
    }
    for(var k = 0; k < 12; k++){
        calc(sellPrices[k], 0, k);
        document.getElementById(`sellPrice${k + 1}`).textContent = `${Math.round(sellPricesd[k] * 100) / 100}${letterSellPrice}`;
    }
}

setInterval(() => {
    title = document.getElementById("title");
    calc(money, 1);
    title.textContent = `Ore Clicker 💰 ${Math.round(moneyd * 100) / 100}${letterMoney}`
}, 1000);

function addingOres(){
    for(var i = 0; i < 12; i++){
        ores[i] += counts[i];
        document.getElementById(`ore${i + 1}`).textContent = ores[i];
    }
}

setInterval(() => {
    for(var j = 0; j < 12; j++){
        let maxM;
        let minM;
        let priceO = sellPrices[j];
        let priceS = sellPricesS[j];

        if(priceO / priceS > 1){
            minM = priceO / priceS;
            maxM = 1;
        }else if(priceO / priceS < 1){
            maxM = priceO / priceS;
            minM = 1;
        }else{
            minM = 1;
            maxM = 1;
        }

        let percent = Math.random() * ((raiseMax / minM) - (0.8 / maxM)) + (0.8 / maxM);
        console.log(raiseMax);
        sellPrices[j] *= percent;
        calc(sellPrices[j], 0, j);
        document.getElementById(`sellPrice${j + 1}`).textContent = `${Math.round(sellPricesd[j] * 100) / 100}${letterSellPrice}`;
        graph(percent, j + 1);       
    }
}, 1000 * 20);

function graph(percent, id){
    if(percent < 1){
        document.getElementById(`trending${id}`).textContent = "trending_down";
        document.getElementById(`trending${id}`).style.color = "red"
    } else if(percent >= 1){
        document.getElementById(`trending${id}`).textContent = `trending_up`;
        document.getElementById(`trending${id}`).style.color = "green"
    }
    
}

mineButton.onclick = function(){
    saveData();
    localStorage.setItem("s", JSON.stringify(sellPrices));
    window.location.href = "./index.html";
}

shopButton.onclick = function (){
    saveData();
    window.location.href = "./shop.html"
}

function saveData(){
    localStorage.setItem("o", JSON.stringify(ores));
    localStorage.setItem("c", JSON.stringify(counts));
    localStorage.setItem("m", JSON.stringify(money));
    localStorage.setItem("wi", JSON.stringify(workerInterval));
    localStorage.setItem("rm", JSON.stringify(raiseMax));
}

function sell(id){
    document.getElementById(`ore${id}`).textContent = 0;
    money += sellPrices[id - 1] * ores[id - 1];
    ores[id - 1] = 0;
    console.log(money);
}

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
            sellPricesd[index] = d;
            letterSellPrice = letter;   
            break;
        case 1:
            moneyd = d;
            letterMoney = letter;
            break;
    }
}
