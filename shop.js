const mineButton = document.getElementById("mineButton");
const storageButton = document.getElementById("storageButton");
const treeContainer = document.getElementById("treeContainer");

let localores = localStorage.getItem("o");
let localcounts = localStorage.getItem("c");
let localmoney = localStorage.getItem("m");
let localcrystals = localStorage.getItem("cr");
let localcrystalsMax = localStorage.getItem("cm");
let localworkerInterval = localStorage.getItem("wi");
let localclickingOreNumber = localStorage.getItem("lc");
let localextraMoneyBoolean = localStorage.getItem("em");
let localdupeWorker = localStorage.getItem("dw");
let localraiseMax = localStorage.getItem("rm");
let ores = JSON.parse(localores);
let counts = JSON.parse(localcounts);
let money = JSON.parse(localmoney);
let crystals = JSON.parse(localcrystals);
let crystalsMax = JSON.parse(localcrystalsMax);
let workerInterval = JSON.parse(localworkerInterval);
let clickingOreNumber = JSON.parse(localclickingOreNumber);
let extraMoneyBoolean = JSON.parse(localextraMoneyBoolean);
let dupeWorker = JSON.parse(localdupeWorker);
let raiseMax = JSON.parse(localraiseMax);
let moneyd;
let newX = 0;
let newY = 0;
let startX = 0;
let startY = 0;
let treeContainerI;
let treeContainerDivs = [];
let bought = [false, false, false, true, false, false, false];

treeBuild();
setup();

mineButton.onclick = function(){
    saveData();
    window.location.href = "index.html"
}

storageButton.onclick = function(){
    saveData();
    window.location.href = "storage.html"
}

function saveData(){
    localStorage.setItem("o", JSON.stringify(ores));
    localStorage.setItem("c", JSON.stringify(counts));
    localStorage.setItem("m", JSON.stringify(money));
    localStorage.setItem("cr", JSON.stringify(crystals));
    localStorage.setItem("cm", JSON.stringify(crystalsMax));
    localStorage.setItem("b", JSON.stringify(bought));
    localStorage.setItem("wi", JSON.stringify(workerInterval));
    localStorage.setItem("lc", JSON.stringify(clickingOreNumber));
    localStorage.setItem("em", JSON.stringify(extraMoneyBoolean));
    localStorage.setItem("dw", JSON.stringify(dupeWorker));
    localStorage.setItem("rm", JSON.stringify(raiseMax));
}

setInterval(() => {
    title = document.getElementById("title");
    calc(money, 1);
    title.textContent = `Ore Clicker 💰 ${Math.round(moneyd * 100) / 100}${letterMoney}`
}, 1000);

setInterval(() => {
    for(var i = 0; i < 12; i++){
        ores[i] += counts[i];
    }
}, workerInterval);

setInterval(() => {
    document.getElementById("treeDiv4").textContent = crystals;
}, 500);

function setup(){
    if(localStorage.getItem("b")){
        let localbought = localStorage.getItem("b");
        bought = JSON.parse(localbought);
    }
    for(var i = 0; i < bought.length; i++){
        if(bought[i] == true){
            let id = `treeDiv${i + 1}`
            console.log(id)
            document.getElementById(id).style.boxShadow = "0 0 50px 45px white";
        }
    }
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
            //empty
            break;
        case 1:
            moneyd = d;
            letterMoney = letter;
            break;
    }
}

treeContainer.addEventListener('mousedown', mouseDown);

function mouseDown(e){
    startX = e.clientX;
    startY = e.clientY;

    document.addEventListener('mousemove', mouseMove);
    document.addEventListener('mouseup', mouseUp);
}

function mouseMove(e){
    newX = startX - e.clientX;
    newY = startY - e.clientY;
  
    startX = e.clientX;
    startY = e.clientY;

    if(treeContainer.offsetLeft  + (treeContainer.clientWidth / 2) < 0){
        treeContainer.style.left = -(treeContainer.clientWidth / 2) + "px";
    }
    if(treeContainer.offsetLeft > document.body.clientWidth - treeContainer.clientWidth / 2){
        treeContainer.style.left = document.body.clientWidth - treeContainer.clientWidth / 2 + "px";
    }
    if(treeContainer.offsetTop + (treeContainer.clientHeight / 2) < 0){
        treeContainer.style.top = -(treeContainer.clientHeight / 2) + "px";
    }
    if(treeContainer.offsetTop > document.body.clientHeight - treeContainer.clientHeight / 2){
        treeContainer.style.top = document.body.clientHeight - treeContainer.clientHeight / 2 + "px";
    }

    treeContainer.style.top = (treeContainer.offsetTop - newY) + 'px';
    treeContainer.style.left = (treeContainer.offsetLeft - newX) + 'px';
}

function mouseUp(e){
    document.removeEventListener('mousemove', mouseMove);
}

function treeBuild(){
    for(var i = 0; i < 7; i++){
        div = document.createElement("div");
        div.style.gridArea = `t${i + 1}`;
        div.id = `treeDiv${i + 1}`
        textContent(i + 1, div);
        document.getElementById("treeContainer").appendChild(div);
        treeContainerDivs[i] = div;

        let tooltip = document.createElement("div");
        div.appendChild(tooltip);
        tooltip.id = `treeDiv${i + 1}child`
    }
}

function textContent(id, div){
    switch(id){
        case 1:
            div.innerHTML = `<p>Crystal Mine<p/><p>Cost: 5</p> <img src="images/crystal.png">`
            break;
        case 2:
            div.innerHTML = `<p>Supervisor<p/><p>Cost: 10</p> <img src="images/crystal.png">`
            break;
        case 3:
            div.innerHTML = `<p>Iron Clicker<p/><p>Cost: 15</p> <img src="images/crystal.png">`
            break;
        case 5:
            div.innerHTML = `<p>Investor<p/><p>Cost: 5</p> <img src="images/crystal.png">`
        case 6:
            div.innerHTML = `<p>Dupe GLITCH?!<p/><p>Cost: 10</p> <img src="images/crystal.png">`
            break;
        case 7:
            div.innerHTML = `<p>Oracle<p/><p>Cost: 15</p> <img src="images/crystal.png">`
    }
}

treeContainerDivs.forEach(element => element.addEventListener("click", function(){
    buy(element.getAttribute("id"));
}));

treeContainerDivs.forEach(element => element.addEventListener("mouseover",function(){
    id = element.getAttribute("id");
    childid = `${id}child`;
    document.getElementById(`${childid}`).style.visibility = "visible";
    document.getElementById(`${childid}`).style.opacity = "1";
    tooltips(childid);
}))

treeContainerDivs.forEach(element => element.addEventListener("mouseout",function(){
    id = element.getAttribute("id");
    childid = `${id}child`;
    document.getElementById(`${childid}`).style.visibility = "hidden";
    document.getElementById(`${childid}`).style.opacity = "0";
}))

function tooltips(id){
    switch(id){
        case "treeDiv1child":
            document.getElementById(id).textContent = `Get more crystals when rebirthing`
            break;
        case "treeDiv2child":
            document.getElementById(id).textContent = `Workers are 10% faster`
            break;
        case "treeDiv3child":
            document.getElementById(id).textContent = `Get iron instead of coal when clicking`
            break;
        case "treeDiv5child":
            document.getElementById(id).textContent = `Get a start capital after rebirthing`
            break;
        case "treeDiv6child":
            document.getElementById(id).textContent = `When buying a worker: Tiny chance to get a second one for free`
            break;
        case "treeDiv7child":
            document.getElementById(id).textContent = `Higher chance for the prices to raise`
            break;
    }

}

function buy(id){
    switch(id){
        case "treeDiv1":
            if(crystals >= 5 && !bought[0]){
                crystals -= 5;
                crystalsMax = 7;
                document.getElementById(id).style.boxShadow = "0 0 50px 30px white";
                bought[0] = true;
            }
            break;
        case "treeDiv2":
            if(crystals >= 10 && !bought[1]){
                crystals -= 10;
                workerInterval = 900;
                document.getElementById(id).style.boxShadow = "0 0 50px 30px white";
                bought[1] = true;
            }
            break;
        case "treeDiv3":
            if(crystals >= 15 && !bought[2]){
                crystals -= 15;
                clickingOreNumber = 1;
                document.getElementById(id).style.boxShadow = "0 0 50px 30px white";
                bought[2] = true;
            }
            break;
        case "treeDiv5":
            if(crystals >= 5 && !bought[4]){
                crystals -= 5;
                extraMoneyBoolean = true;
                document.getElementById(id).style.boxShadow = "0 0 50px 30px white";
                bought[4] = true;
            }
            break;
        case "treeDiv6":
            if(crystals >= 10 && !bought[5]){
                crystals -= 10;
                dupeWorker = true;
                document.getElementById(id).style.boxShadow = "0 0 50px 30px white";
                bought[5] = true;
            }
            break;
        case "treeDiv7":
            if(crystals >= 15 && !bought[6]){
                crystals -= 15;
                raiseMax = 1.3;
                document.getElementById(id).style.boxShadow = "0 0 50px 30px white";
                bought[6] = true;
            }
            break;
    }
}