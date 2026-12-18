let muteornot = 0;
let musicornot = 0;

let toolboxCount = 0;
let closetCurseCount = 0;
let demonCurseCount = 0;

let sheetGone = false;

let key1Selection = false;
let keyCount1 = 0;
let wardrobeLocked = true;

let letter1Selection = false;
let letterCount1 = 0;

let slotCount1Puzzle2 = 0;
let slotCount2Puzzle2 = 0;
let slotCount3Puzzle2 = 0;
let slotCount4Puzzle2 = 0;


let puzzle2Unlocked = false;
let evilSofaCount = 0;

let cursedRugCount = 0;

let letter2Selection = false;
let letterCount2 = 0;

let bedCounter = 0;

let slotCount1Puzzle3 = 0;
let slotCount2Puzzle3 = 0;
let slotCount3Puzzle3 = 0;
let slotCount4Puzzle3 = 0;
let slotCount5Puzzle3 = 0;
let slotCount6Puzzle3 = 0;

let puzzle3Unlocked = false;

let key2Selection = false;
let keyCount2 = 0;
let bathroomUnlocked = false;

var elem = document.documentElement;

let letter3Selection = false;
let letterCount3 = 0;

let mirrorClick = 0;
let toiletCurseCount = 0;

let broomSelection = false;
let broomCount = 0;

let atticCount = 0;

let drawer1 = 0
let drawer2 = 0
let drawer3 = 0
let drawer4 = 0
let drawer5 = 0
let drawer6 = 0
let drawer7 = 0
let drawer8 = 0

let symbol1 = 0;
let symbol2 = 0
let symbol3 = 0;
let symbol4 = 0;
let symbol5 = 0;
let symbol6 = 0;
let symbol7 = 0;
let symbol8 = 0;
let symbol9 = 0;
let symbol10 = 0;
let symbol11 = 0;
let symbol12 =0;

let saltCount = 0;
let saltSelection = false;
let isCurtainSafe = false;

let letter4Count = 0;
let letter4Selection = false;

let wasDrawerClicked = false;
let chestUnlocked = false;

let atticMonsterCurseCount = 0;
let evilBedCurseCount = 0;

let riddleCount = 0;

let finalKeyCount = 0;
let finalKeySelection = false;

let randEndScreen = Math.floor(Math.random() * 6) + 1;
console.log("Test");




window.addEventListener('load', function() {
    document.getElementById("load").style.display = "none";
    
    var playOnHome = document.getElementById("homeMusic");
    playOnHome.volume = .5;
    console.log("Loaded!");
})

function goToSupport(){
    window.open("https://ko-fi.com/cdscoffeecake");
}

function enterHintScreen(){
    document.getElementById("goBackHomeFromHintWarning").style.display = "none"
    document.getElementById("warningHintScreen").style.display = "none"
    document.getElementById("goToHintScreen").style.display = "none"
    document.getElementById("hintScreen").style.display = "block"
    document.getElementById("goBackHomeFromInstruct").style.display = "block"
}

function enterHintWarning(){
    document.getElementById("homescreen").style.display = "none"
    document.getElementById("playButton").style.display = "none"
    document.getElementById("instructButton").style.display = "none"
    document.getElementById("hintButton").style.display = "none"
    document.getElementById("creditButton").style.display = "none"
    document.getElementById("goBackHomeFromHintWarning").style.display = "block"
    document.getElementById("goToHintScreen").style.display = "block"
    document.getElementById("warningHintScreen").style.display = "block"
    document.getElementById("support").style.display = "none"
}

function backFromInstruct(){
    document.getElementById("homescreen").style.display = "block"
    document.getElementById("hintButton").style.display = "block"
    document.getElementById("instructions").style.display = "none"
    document.getElementById("goBackHomeFromInstruct").style.display = "none"
    document.getElementById("playButton").style.display = "block"
    document.getElementById("instructButton").style.display = "block"
    document.getElementById("creditButton").style.display = "block"
    document.getElementById("creditsScreen").style.display = "none";
    document.getElementById("goBackHomeFromCredits").style.display = "none"
    document.getElementById("hintScreen").style.display = "none"
     document.getElementById("goBackHomeFromHintWarning").style.display = "none"
    document.getElementById("goToHintScreen").style.display = "none"
    document.getElementById("support").style.display = "block"
}

function enterCredits(){
    creditScreen =  document.getElementById("creditsScreen")
    checkLoading(creditScreen)
    document.getElementById("homescreen").style.display = "none"
    document.getElementById("playButton").style.display = "none"
    document.getElementById("hintButton").style.display = "none"
    document.getElementById("instructButton").style.display = "none"
    document.getElementById("creditButton").style.display = "none"
    document.getElementById("goBackHomeFromCredits").style.display = "block"
    document.getElementById("creditsScreen").style.display = "block"
    document.getElementById("support").style.display = "none"
    
}


function checkLoading(imagePassed) {
    if (imagePassed) {
        return Promise.reject('Container element not found');
    }
//f
    const img = imageEntered
        return new Promise((resolve) => {
        // 1. Check if the image is already loaded/cached
        if (img.complete && img.naturalHeight !== 0) {
            resolve();
        } else {
            // 2. Otherwise, listen for load or error events
            img.addEventListener('load', () => resolve(), { once: true });
            img.addEventListener('error', () => resolve(), { once: true }); 
        }
        });
    }
function openInstructions(){
    checkLoading(document.getElementById("instructions"))
    document.getElementById("homescreen").style.display = "none"
     document.getElementById("playButton").style.display = "none"
      document.getElementById("hintButton").style.display = "none"
    document.getElementById("instructButton").style.display = "none"
    document.getElementById("creditButton").style.display = "none"
    document.getElementById("instructions").style.display = "block"
    document.getElementById("goBackHomeFromInstruct").style.display = "block"
     document.getElementById("support").style.display = "none"
}

function playGame(){
    fadeFirstShot = document.querySelector("#shot1");
    fadeFirstShot.classList.add('fadeShot1');
    document.getElementById("home").style.display = "none"
    document.getElementById("gameEntirety").style.display = "block"
    document.getElementById("endscreen").style.display = "none"
    fullscreen();
    var pointerClick = document.getElementById("spookyBackgroundMusic");
    pointerClick.volume = .3;
    pointerClick.play();
    var stopMusic = document.getElementById("homeMusic");
    stopMusic.pause();
    setTimeout(function(){
        fadeFirstShot.classList.remove('fadeShot1');
    }, 5000)
}
function escape(){
    if (finalKeySelection == true){
        unlocking();
        setTimeout(function(){
            document.getElementById("tools").style.display = "none";
            document.getElementById("exitDoor").style.display = "none"
            document.getElementById("escaped").style.display = "block"
            document.getElementById("theExitDoor").style.display = "none"
            doorCreak()
            document.getElementById("spookyBackgroundMusic").pause();
        }, 500)
        setTimeout(function(){
            document.getElementById("winscreen").style.display = "block"
            document.getElementById("gameEntirety").style.display = "none"
            document.getElementById("winMusic").play();
        }, 3000)
    } else {
        lockedNoise();
    }
}

function selectFinalKey(){
    if (finalKeyCount == 0){
        finalKeySelection = true;
        finalKeyCount++;
        document.getElementById("finalkeyintoolbox").style.border = "1px solid red";
    } else {
        finalKeySelection = false;
        finalKeyCount = 0;
        document.getElementById("finalkeyintoolbox").style.border = "none";
    }
}

function takeFinalKey(){
    keyClanging();
    document.getElementById("finalKey").style.display = "none";
    document.getElementById("finalkeyintoolbox").style.display = "block";
}

function checkRiddle(){
    let riddleEntry = document.getElementById("textbox").value;
    if (riddleEntry == "solution"
        || riddleEntry == "the solution"
        || riddleEntry == "a solution"
        || riddleEntry == "solution "
        || riddleEntry == "Solution"
        || riddleEntry == "The solution"
        || riddleEntry == "A solution"
        || riddleEntry == "The Solution"
        || riddleEntry == "A Solution"
    ){
        document.getElementById("atticMusic").pause();
        setTimeout(function(){
            document.getElementById("riddleShot").style.display = "none";
            document.getElementById("diaShot").style.display = "none";
            document.getElementById("eyeImage").style.display = "block";
        }, 1000)
        setTimeout(function () {
            document.getElementById("eyeImage").style.display = "none";
            document.getElementById("demonKey").style.display = "block";
            metalKey();
        }, 2000)
        setTimeout(function () {
            document.getElementById("demonKey").style.display = "none";
            document.getElementById("dialymaShot").style.display = "none";
            document.getElementById("shot10").style.display = "block";
            document.getElementById("mainShot10").style.display = "none";
            document.getElementById("openCurtain").style.display = "block";
            document.getElementById("finalKey").style.display = "block";
            document.getElementById("demonCurtain").style.display = "none";
        }, 3000)

    } else {
        setTimeout(function () {
            document.getElementById("spookyOverlay").style.display = "block";
            riddleCount++;
             }, 100);
            document.getElementById("spookyOverlay").style.display = "none";
            if (riddleCount == 2){
                //User loses
                document.getElementById("atticMusic").pause();
                setTimeout(function (){
                    document.getElementById("toolbox").style.display = "none";
                    document.getElementById("settingsButton").style.display = "none";

                    document.getElementById("riddleShot").style.display = "none";
                    document.getElementById("diaShot").style.display = "block";
                    document.getElementById("dialymaLose").play();
                },2000)
                setTimeout(function (){
                    document.getElementById("smileDemon").style.display = "block";
                    document.getElementById("diaShot").style.display = "none";
                },3000)
                setTimeout(function(){
                    document.getElementById("smileDemon").style.display = "none";
                    document.getElementById("evilSmile").style.display = "block";
                },3300)
                setTimeout(function(){
                    document.getElementById("overlayDemon").style.display = "block";
                    document.getElementById("evilSmile").style.display = "none";
                },4000)
                setTimeout(function(){
                    document.getElementById("overlayDemon").style.display = "none";
                    document.getElementById("endDemon").style.display = "block";
                },4500)
                setTimeout(function(){
                    document.getElementById("endscreen").style.display = "block";
                    document.getElementById("gameEntirety").style.display ="none";
                    document.getElementById("endDemon").style.display = "none";
                    goBack();
                },5500)
                
            }
    }
}

function revealDialyma(){
if (isCurtainSafe == true){
    pullCurtain();
    document.getElementById("tools").style.display = "none";
    setTimeout(function(){
        document.getElementById("dialymaShot").style.display = "block";
        document.getElementById("shot10").style.display = "none";
    },100)
    setTimeout(function(){
        document.getElementById("diaShot").style.display = "block";
        document.getElementById("dialymaReveal").style.display = "none";
    },2100);
    setTimeout(function(){
        document.getElementById("riddleShot").style.display = "block";
    },4100);
} else{
    rustleCurtain()
}
}

function evilBedCurse(){
    setTimeout(function () {
        document.getElementById("spookyOverlay").style.display = "block";
        evilBedCurseCount++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
       
        if (evilBedCurseCount==2){
            setTimeout(function(){
                swoosh();
                document.getElementById("evilBed").style.display = "none";
               }, 1000);
           setTimeout(function(){
            goBack();
           },3000);
      }
    
}

function atticCurse(){
    setTimeout(function () {
        document.getElementById("spookyOverlay").style.display = "block";
        atticMonsterCurseCount++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
       
        if (atticMonsterCurseCount==2){
           document.getElementById("atticMonster").style.display = "none";
        setTimeout(function(){
            document.getElementById("monsterShot").style.display = "block";
            document.getElementById("mainShot10").style.display ="none";
            scaryAtticSound()
           }, 1000);

           setTimeout(function(){
            goBack()
           },3000);
      }
    
}

function selectLetter4(){
    if (letter4Count == 0){
        letter4Selection = true;
        letter4Count++;
        document.getElementById("let4intoolbox").style.border = "1px solid red";
        document.getElementById("let4ReadMode").style.display = "block";
        document.getElementById("letterMode").style.display = "block";
        paperSound();
    } else {
        letter4Selection = false;
        letter4Count = 0;
        document.getElementById("let4intoolbox").style.border = "none";
        document.getElementById("let4ReadMode").style.display = "none";
        document.getElementById("letterMode").style.display = "none";
    }
}

function selectSalt(){
if (saltCount == 0){
    saltSelection = true;
    isCurtainSafe = true;
    saltCount++;
    document.getElementById("saltintoolbox").style.border = "1px solid red";
} else {
    saltCount = 0;
    saltSelection = false;
    isCurtainSafe = false;
    broomCount = 0;
    document.getElementById("saltintoolbox").style.border = "none";
}
}

function takeSalt(){
    document.getElementById("salt").style.display = "none";
    document.getElementById("saltintoolbox").style.display = "block";
}

function takeLetter4(){
    document.getElementById("letter4").style.display = "none";
    document.getElementById("let4intoolbox").style.display = "block";
    paperSound();
}

function checkPuzzle7(){
    if (symbol1 == 5
        && symbol2 == 3
        && symbol3 == 8
        && symbol4 == 2
        && symbol5 == 6
        && symbol6 == 7
        && symbol7 == 11
        && symbol8 == 9
        && symbol9 == 10
        && symbol10 == 1
        && symbol11 == 0
        && symbol12 == 4
    ){
//This is the only correct answer - this will open the box!
unlocking();
setTimeout(function () {
    document.getElementById("puzzle7Shot").style.display = "none";
    document.getElementById("insideChestShot").style.display = "block";
    chestUnlocked = true;
     }, 500);
    } else {
        lockedNoise()
        
    }
}


function changeSymbol12(){
    let symbol = document.getElementById("symPlace12");
    clickNoise();
    switch(symbol12){
        case 0:
            symbol12++;
            symbol.src = "Symbols-12.png";
            break;
        case 1:
            symbol12++;
            symbol.src = "Symbols-1.png";
            break;
        case 2:
            symbol12++;
            symbol.src = "Symbols-2.png";
            break;
        case 3:
            symbol12++;
            symbol.src = "Symbols-3.png";
            break;
        case 4:
            symbol12++;
            symbol.src = "Symbols-4.png";
            break;
        case 5:
            symbol12++;
            symbol.src = "Symbols-5.png";
            break;
        case 6:
            symbol12++;
            symbol.src = "Symbols-6.png";
            break;
        case 7:
            symbol12++;
            symbol.src = "Symbols-7.png";
            break;    
        case 8:
            symbol12++;
            symbol.src = "Symbols-8.png";
            break;  
        case 9:
            symbol12++;
            symbol.src = "Symbols-9.png";
            break;  
        case 10:
            symbol12++;
            symbol.src = "Symbols-10.png";
            break; 
        case 11:
            symbol12 = 0;
            symbol.src = "Symbols-11.png";
            break; 
    }
}

function changeSymbol11(){
    let symbol = document.getElementById("symPlace11");
    clickNoise();
    switch(symbol11){
        case 0:
            symbol11++;
            symbol.src = "Symbols-12.png";
            break;
        case 1:
            symbol11++;
            symbol.src = "Symbols-1.png";
            break;
        case 2:
            symbol11++;
            symbol.src = "Symbols-2.png";
            break;
        case 3:
            symbol11++;
            symbol.src = "Symbols-3.png";
            break;
        case 4:
            symbol11++;
            symbol.src = "Symbols-4.png";
            break;
        case 5:
            symbol11++;
            symbol.src = "Symbols-5.png";
            break;
        case 6:
            symbol11++;
            symbol.src = "Symbols-6.png";
            break;
        case 7:
            symbol11++;
            symbol.src = "Symbols-7.png";
            break;    
        case 8:
            symbol11++;
            symbol.src = "Symbols-8.png";
            break;  
        case 9:
            symbol11++;
            symbol.src = "Symbols-9.png";
            break;  
        case 10:
            symbol11++;
            symbol.src = "Symbols-10.png";
            break; 
        case 11:
            symbol11 = 0;
            symbol.src = "Symbols-11.png";
            break; 
    }
}


function changeSymbol10(){
    let symbol = document.getElementById("symPlace10");
    clickNoise();
    switch(symbol10){
        case 0:
            symbol10++;
            symbol.src = "Symbols-12.png";
            break;
        case 1:
            symbol10++;
            symbol.src = "Symbols-1.png";
            break;
        case 2:
            symbol10++;
            symbol.src = "Symbols-2.png";
            break;
        case 3:
            symbol10++;
            symbol.src = "Symbols-3.png";
            break;
        case 4:
            symbol10++;
            symbol.src = "Symbols-4.png";
            break;
        case 5:
            symbol10++;
            symbol.src = "Symbols-5.png";
            break;
        case 6:
            symbol10++;
            symbol.src = "Symbols-6.png";
            break;
        case 7:
            symbol10++;
            symbol.src = "Symbols-7.png";
            break;    
        case 8:
            symbol10++;
            symbol.src = "Symbols-8.png";
            break;  
        case 9:
            symbol10++;
            symbol.src = "Symbols-9.png";
            break;  
        case 10:
            symbol10++;
            symbol.src = "Symbols-10.png";
            break; 
        case 11:
            symbol10 = 0;
            symbol.src = "Symbols-11.png";
            break; 
    }
}

function changeSymbol9(){
    let symbol = document.getElementById("symPlace9");
    clickNoise();
    switch(symbol9){
        case 0:
            symbol9++;
            symbol.src = "Symbols-12.png";
            break;
        case 1:
            symbol9++;
            symbol.src = "Symbols-1.png";
            break;
        case 2:
            symbol9++;
            symbol.src = "Symbols-2.png";
            break;
        case 3:
            symbol9++;
            symbol.src = "Symbols-3.png";
            break;
        case 4:
            symbol9++;
            symbol.src = "Symbols-4.png";
            break;
        case 5:
            symbol9++;
            symbol.src = "Symbols-5.png";
            break;
        case 6:
            symbol9++;
            symbol.src = "Symbols-6.png";
            break;
        case 7:
            symbol9++;
            symbol.src = "Symbols-7.png";
            break;    
        case 8:
            symbol9++;
            symbol.src = "Symbols-8.png";
            break;  
        case 9:
            symbol9++;
            symbol.src = "Symbols-9.png";
            break;  
        case 10:
            symbol9++;
            symbol.src = "Symbols-10.png";
            break; 
        case 11:
            symbol9 = 0;
            symbol.src = "Symbols-11.png";
            break; 
    }
}


function changeSymbol8(){
    let symbol = document.getElementById("symPlace8");
    clickNoise();
    switch(symbol8){
        case 0:
            symbol8++;
            symbol.src = "Symbols-12.png";
            break;
        case 1:
            symbol8++;
            symbol.src = "Symbols-1.png";
            break;
        case 2:
            symbol8++;
            symbol.src = "Symbols-2.png";
            break;
        case 3:
            symbol8++;
            symbol.src = "Symbols-3.png";
            break;
        case 4:
            symbol8++;
            symbol.src = "Symbols-4.png";
            break;
        case 5:
            symbol8++;
            symbol.src = "Symbols-5.png";
            break;
        case 6:
            symbol8++;
            symbol.src = "Symbols-6.png";
            break;
        case 7:
            symbol8++;
            symbol.src = "Symbols-7.png";
            break;    
        case 8:
            symbol8++;
            symbol.src = "Symbols-8.png";
            break;  
        case 9:
            symbol8++;
            symbol.src = "Symbols-9.png";
            break;  
        case 10:
            symbol8++;
            symbol.src = "Symbols-10.png";
            break; 
        case 11:
            symbol8 = 0;
            symbol.src = "Symbols-11.png";
            break; 
    }
}


function changeSymbol7(){
    let symbol = document.getElementById("symPlace7");
    clickNoise();
    switch(symbol7){
        case 0:
            symbol7++;
            symbol.src = "Symbols-12.png";
            break;
        case 1:
            symbol7++;
            symbol.src = "Symbols-1.png";
            break;
        case 2:
            symbol7++;
            symbol.src = "Symbols-2.png";
            break;
        case 3:
            symbol7++;
            symbol.src = "Symbols-3.png";
            break;
        case 4:
            symbol7++;
            symbol.src = "Symbols-4.png";
            break;
        case 5:
            symbol7++;
            symbol.src = "Symbols-5.png";
            break;
        case 6:
            symbol7++;
            symbol.src = "Symbols-6.png";
            break;
        case 7:
            symbol7++;
            symbol.src = "Symbols-7.png";
            break;    
        case 8:
            symbol7++;
            symbol.src = "Symbols-8.png";
            break;  
        case 9:
            symbol7++;
            symbol.src = "Symbols-9.png";
            break;  
        case 10:
            symbol7++;
            symbol.src = "Symbols-10.png";
            break; 
        case 11:
            symbol7 = 0;
            symbol.src = "Symbols-11.png";
            break; 
    }
}



function changeSymbol6(){
    let symbol = document.getElementById("symPlace6");
    clickNoise();
    switch(symbol6){
        case 0:
            symbol6++;
            symbol.src = "Symbols-12.png";
            break;
        case 1:
            symbol6++;
            symbol.src = "Symbols-1.png";
            break;
        case 2:
            symbol6++;
            symbol.src = "Symbols-2.png";
            break;
        case 3:
            symbol6++;
            symbol.src = "Symbols-3.png";
            break;
        case 4:
            symbol6++;
            symbol.src = "Symbols-4.png";
            break;
        case 5:
            symbol6++;
            symbol.src = "Symbols-5.png";
            break;
        case 6:
            symbol6++;
            symbol.src = "Symbols-6.png";
            break;
        case 7:
            symbol6++;
            symbol.src = "Symbols-7.png";
            break;    
        case 8:
            symbol6++;
            symbol.src = "Symbols-8.png";
            break;  
        case 9:
            symbol6++;
            symbol.src = "Symbols-9.png";
            break;  
        case 10:
            symbol6++;
            symbol.src = "Symbols-10.png";
            break; 
        case 11:
            symbol6 = 0;
            symbol.src = "Symbols-11.png";
            break; 
    }
}


function changeSymbol5(){
    let symbol = document.getElementById("symPlace5");
    clickNoise();
    switch(symbol5){
        case 0:
            symbol5++;
            symbol.src = "Symbols-12.png";
            break;
        case 1:
            symbol5++;
            symbol.src = "Symbols-1.png";
            break;
        case 2:
            symbol5++;
            symbol.src = "Symbols-2.png";
            break;
        case 3:
            symbol5++;
            symbol.src = "Symbols-3.png";
            break;
        case 4:
            symbol5++;
            symbol.src = "Symbols-4.png";
            break;
        case 5:
            symbol5++;
            symbol.src = "Symbols-5.png";
            break;
        case 6:
            symbol5++;
            symbol.src = "Symbols-6.png";
            break;
        case 7:
            symbol5++;
            symbol.src = "Symbols-7.png";
            break;    
        case 8:
            symbol5++;
            symbol.src = "Symbols-8.png";
            break;  
        case 9:
            symbol5++;
            symbol.src = "Symbols-9.png";
            break;  
        case 10:
            symbol5++;
            symbol.src = "Symbols-10.png";
            break; 
        case 11:
            symbol5 = 0;
            symbol.src = "Symbols-11.png";
            break; 
    }
}


function changeSymbol4(){
    let symbol = document.getElementById("symPlace4");
    clickNoise();
    switch(symbol4){
        case 0:
            symbol4++;
            symbol.src = "Symbols-12.png";
            break;
        case 1:
            symbol4++;
            symbol.src = "Symbols-1.png";
            break;
        case 2:
            symbol4++;
            symbol.src = "Symbols-2.png";
            break;
        case 3:
            symbol4++;
            symbol.src = "Symbols-3.png";
            break;
        case 4:
            symbol4++;
            symbol.src = "Symbols-4.png";
            break;
        case 5:
            symbol4++;
            symbol.src = "Symbols-5.png";
            break;
        case 6:
            symbol4++;
            symbol.src = "Symbols-6.png";
            break;
        case 7:
            symbol4++;
            symbol.src = "Symbols-7.png";
            break;    
        case 8:
            symbol4++;
            symbol.src = "Symbols-8.png";
            break;  
        case 9:
            symbol4++;
            symbol.src = "Symbols-9.png";
            break;  
        case 10:
            symbol4++;
            symbol.src = "Symbols-10.png";
            break; 
        case 11:
            symbol4 = 0;
            symbol.src = "Symbols-11.png";
            break; 
    }
}

function changeSymbol3(){
    let symbol = document.getElementById("symPlace3");
    clickNoise();
    switch(symbol3){
        case 0:
            symbol3++;
            symbol.src = "Symbols-12.png";
            break;
        case 1:
            symbol3++;
            symbol.src = "Symbols-1.png";
            break;
        case 2:
            symbol3++;
            symbol.src = "Symbols-2.png";
            break;
        case 3:
            symbol3++;
            symbol.src = "Symbols-3.png";
            break;
        case 4:
            symbol3++;
            symbol.src = "Symbols-4.png";
            break;
        case 5:
            symbol3++;
            symbol.src = "Symbols-5.png";
            break;
        case 6:
            symbol3++;
            symbol.src = "Symbols-6.png";
            break;
        case 7:
            symbol3++;
            symbol.src = "Symbols-7.png";
            break;    
        case 8:
            symbol3++;
            symbol.src = "Symbols-8.png";
            break;  
        case 9:
            symbol3++;
            symbol.src = "Symbols-9.png";
            break;  
        case 10:
            symbol3++;
            symbol.src = "Symbols-10.png";
            break; 
        case 11:
            symbol3 = 0;
            symbol.src = "Symbols-11.png";
            break; 
    }
}

function changeSymbol2(){
    let symbol = document.getElementById("symPlace2");
    clickNoise();
    switch(symbol2){
        case 0:
            symbol2++;
            symbol.src = "Symbols-12.png";
            break;
        case 1:
            symbol2++;
            symbol.src = "Symbols-1.png";
            break;
        case 2:
            symbol2++;
            symbol.src = "Symbols-2.png";
            break;
        case 3:
            symbol2++;
            symbol.src = "Symbols-3.png";
            break;
        case 4:
            symbol2++;
            symbol.src = "Symbols-4.png";
            break;
        case 5:
            symbol2++;
            symbol.src = "Symbols-5.png";
            break;
        case 6:
            symbol2++;
            symbol.src = "Symbols-6.png";
            break;
        case 7:
            symbol2++;
            symbol.src = "Symbols-7.png";
            break;    
        case 8:
            symbol2++;
            symbol.src = "Symbols-8.png";
            break;  
        case 9:
            symbol2++;
            symbol.src = "Symbols-9.png";
            break;  
        case 10:
            symbol2++;
            symbol.src = "Symbols-10.png";
            break; 
        case 11:
            symbol2 = 0;
            symbol.src = "Symbols-11.png";
            break; 
    }
}


function changeSymbol1(){
    let symbol = document.getElementById("symPlace1");
    clickNoise();
    switch(symbol1){
        case 0:
            symbol1++;
            symbol.src = "Symbols-12.png";
            break;
        case 1:
            symbol1++;
            symbol.src = "Symbols-1.png";
            break;
        case 2:
            symbol1++;
            symbol.src = "Symbols-2.png";
            break;
        case 3:
            symbol1++;
            symbol.src = "Symbols-3.png";
            break;
        case 4:
            symbol1++;
            symbol.src = "Symbols-4.png";
            break;
        case 5:
            symbol1++;
            symbol.src = "Symbols-5.png";
            break;
        case 6:
            symbol1++;
            symbol.src = "Symbols-6.png";
            break;
        case 7:
            symbol1++;
            symbol.src = "Symbols-7.png";
            break;    
        case 8:
            symbol1++;
            symbol.src = "Symbols-8.png";
            break;  
        case 9:
            symbol1++;
            symbol.src = "Symbols-9.png";
            break;  
        case 10:
            symbol1++;
            symbol.src = "Symbols-10.png";
            break; 
        case 11:
            symbol1 = 0;
            symbol.src = "Symbols-11.png";
            break; 
    }
}


function rightDrawer(){
    document.getElementById("drawerOpen").play();
    setTimeout(function (){
        document.getElementById("dresserDefault").style.display = "none";
        document.getElementById("dresserOpen").style.display = "block";
        wasDrawerClicked = true;
    },500)
    setTimeout(function () {
        document.getElementById("puzzle7Shot").style.display = "block";
        document.getElementById("dresserShot").style.display = "none";
         }, 1000);
}

//Add more later:

function cursedDrawer8(){
    setTimeout(function () {
    
        document.getElementById("spookyOverlay").style.display = "block";
        drawer1++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
       if (drawer1==2){
        setTimeout(function(){
            swoosh();
        },1000)
        setTimeout(function(){
            goBack();
        },3000)

      }
} 


function cursedDrawer7(){
    setTimeout(function () {
        //let spookyOverlay = document.getElementById("spookyOverlay");
    
        document.getElementById("spookyOverlay").style.display = "block";
        drawer1++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
       if (drawer1==2){
        setTimeout(function(){
            swoosh();
        },1000)
        setTimeout(function(){
            goBack();
        },3000)
      }
} 


function cursedDrawer6(){
    setTimeout(function () {
        //let spookyOverlay = document.getElementById("spookyOverlay");
    
        document.getElementById("spookyOverlay").style.display = "block";
        drawer1++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
       if (drawer1==2){
        setTimeout(function(){
            swoosh();
        },1000)
        setTimeout(function(){
            goBack();
        },3000)
      }
} 

function cursedDrawer5(){
    setTimeout(function () {
        //let spookyOverlay = document.getElementById("spookyOverlay");
    
        document.getElementById("spookyOverlay").style.display = "block";
        drawer1++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
       if (drawer1==2){
        setTimeout(function(){
            swoosh();
        },1000)
        setTimeout(function(){
            goBack();
        },3000)
      }
} 

function cursedDrawer4(){
    setTimeout(function () {
        //let spookyOverlay = document.getElementById("spookyOverlay");
    
        document.getElementById("spookyOverlay").style.display = "block";
        drawer1++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
       if (drawer1==2){
        setTimeout(function(){
            swoosh();
        },1000)
        setTimeout(function(){
            goBack();
        },3000)
      }
} 

function cursedDrawer3(){
    setTimeout(function () {
        //let spookyOverlay = document.getElementById("spookyOverlay");
    
        document.getElementById("spookyOverlay").style.display = "block";
        drawer1++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
       if (drawer1==2){
        setTimeout(function(){
            swoosh();
        },1000)
        setTimeout(function(){
            goBack();
        },3000)
      }
}

function cursedDrawer2(){
    setTimeout(function () {
        //let spookyOverlay = document.getElementById("spookyOverlay");
    
        document.getElementById("spookyOverlay").style.display = "block";
        drawer1++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
       if (drawer1==2){
        setTimeout(function(){
            swoosh();
        },1000)
        setTimeout(function(){
            goBack();
        },3000)
      }
}


function cursedDrawer1(){
    setTimeout(function () {
        //let spookyOverlay = document.getElementById("spookyOverlay");
    
        document.getElementById("spookyOverlay").style.display = "block";
        drawer1++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
       if (drawer1==2){
        setTimeout(function(){
            swoosh();
        },1000)
        setTimeout(function(){
            goBack();
        },3000)
      }
}

function dresserZoom(){
    if (chestUnlocked == true){
        document.getElementById("shot9").style.display = "none";
        document.getElementById("insideChestShot").style.display = "block";
    } else {
        if (wasDrawerClicked == false){
            document.getElementById("shot9").style.display = "none";
            document.getElementById("dresserShot").style.display = "block";
            } else {
            document.getElementById("puzzle7Shot").style.display = "block";
            document.getElementById("shot9").style.display = "none";
        }
    }
   
}

function returnShot8(){
    document.getElementById("shot9").style.display = "none";
    document.getElementById("shot8").style.display = "block";
    document.getElementById("shot10").style.display = "none";
}

function enterShot10(){
    document.getElementById("shot10").style.display = "block";
    document.getElementById("shot8").style.display = "none";
}

function enterShot9(){
    document.getElementById("shot9").style.display = "block";
    document.getElementById("shot8").style.display = "none";
    document.getElementById("dresserShot").style.display = "none";
    document.getElementById("puzzle7Shot").style.display = "none";
    document.getElementById("insideChestShot").style.display = "none";
}

function enterAttic(){
    var fadeShot = document.querySelector('#shot5');
    var atticFade = document.querySelector('#shot8')
  // We will add a little flair here. The first time the user goes up the stairs, 
  // The scene will fade to black.
  // The new scene, the attic entrance, will fade in. 
  // Maybe have music change, too. 
  if(atticCount == 0){
        document.getElementById("hallStairs").style.display = "block";
        document.getElementById("hallNoWebs").style.display = "none";
        document.getElementById("atticDoor").style.display = "none";
        document.getElementById("evilRug").style.display = "none";
        document.getElementById("atticCreaking").play();
        setTimeout(function () {
            fadeShot.classList.add('atticTransition');
            document.getElementById("tools").style.display = "none";
            document.getElementById("spookyBackgroundMusic").pause();
            document.getElementById("homeMusic").pause();
          }, 3000);
          setTimeout(function () {
        document.getElementById("shot8").style.display = "block";
        document.getElementById("atticDoor").style.display = "block";
        document.getElementById("shot5").style.display = "none";
        document.getElementById("shot5").style.opacity = "1";
        document.getElementById("shot5").style.filter = "alpha(opacity=100)";
        fadeShot.classList.remove('atticTransition');
        playAtticMusic();
         }, 5000);
         atticCount++;    
         setTimeout(function(){
            atticFade.classList.remove('transitionToAttic'); 
         }, 8000)   
  }else{
    document.getElementById("shot8").style.display = "block";
    document.getElementById("shot5").style.display = "none";
  }
}

function clearWebs(){
    if (broomSelection == true){
        sweeping();
        document.getElementById("hallWithWebs").style.display = "none";
        document.getElementById("hallNoWebs").style.display = "block";
        document.getElementById("webs").style.display = "none";
        document.getElementById("atticDoor").style.display = "block";
        //use broom sfx
    }
}

function selectBroom(){
    if (broomCount == 0){
        broomSelection = true;
        broomCount++;
        document.getElementById("broomintoolbox").style.border = "1px solid red";
    } else {
        broomSelection = false;
        broomCount = 0;
        document.getElementById("broomintoolbox").style.border = "none";
    }
}

function takeBroom(){
    document.getElementById("broom").style.display = "none";
    document.getElementById("broomintoolbox").style.display = "block";
}

function openbroomcurtain(){
    document.getElementById("bathroomCornerImage").style.display = "none";
    document.getElementById("broomcurtain").style.display = "none";
    document.getElementById("bathroomCornerOpen").style.display = "block";
    document.getElementById("broom").style.display = "block"
    pullCurtain();
}

function selectLetter3(){
    if (letterCount3 == 0){
        letter3Selection = true;
        letterCount3++;
        document.getElementById("let3intoolbox").style.border = "1px solid red";
        document.getElementById("let3ReadMode").style.display = "block";
        document.getElementById("letterMode").style.display = "block";
        paperSound()
    } else {
        letter3Selection = false;
        letterCount3 = 0;
        document.getElementById("let3intoolbox").style.border = "none";
        document.getElementById("let3ReadMode").style.display = "none";
        document.getElementById("letterMode").style.display = "none";
    }
}

function takeLetter3(){
    document.getElementById("letter3").style.display = "none";
    document.getElementById("let3intoolbox").style.display = "block";
    paperSound();
}

function cursedToilet(){
    setTimeout(function () {
        document.getElementById("spookyOverlay").style.display = "block";
        toiletCurseCount++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
        if (toiletCurseCount == 2){
            setTimeout(function(){
            cursedObjectNoise();
            document.getElementById("evilToiletBowl").style.display = "none";
        },1000)
        setTimeout(function(){
            goBack()
        },3000)
        }
}


function openMirror(){
if (mirrorClick == 0){
    document.getElementById("bathroomBackground").src = "newBathroomMirror.png";
    setTimeout(function () {
        document.getElementById("letter3").style.display = "block";
         }, 150);
         mirrorClick++;
        } else {
            document.getElementById("bathroomCorner").style.display = "block";
            document.getElementById("shot7").style.display = "none";
        }
}

function painting3Zoom(){
    document.getElementById("shot7").style.display = "none";
    document.getElementById("paintingShot3").style.display = "block";
}


function returnShot7(){
    document.getElementById("shot7").style.display = "block";
    document.getElementById("paintingShot3").style.display = "none";
    document.getElementById("bathroomCorner").style.display = "none";
}

function enterBathroom(){
    if ( (key2Selection == true || bathroomUnlocked == true) && bathroomUnlocked == false){
    unlocking();
    document.getElementById("shot5").style.display = "none";
    document.getElementById("shot7").style.display = "block";
    bathroomUnlocked = true;
    } else if (bathroomUnlocked == true){
        document.getElementById("shot5").style.display = "none";
        document.getElementById("shot7").style.display = "block";
    } else {
        lockedNoise();
    }
}

function selectKey2(){
    if (keyCount2 == 0){
        key2Selection = true;
        keyCount2++;
        document.getElementById("key2intoolbox").style.border = "1px solid red";
    } else {
        key2Selection = false;
        keyCount2 = 0;
        document.getElementById("key2intoolbox").style.border = "none";
    }
}

function takeKey2(){
    keyClanging();
    document.getElementById("key2").style.display = "none";
    document.getElementById("key2intoolbox").style.display = "block";
}

function enterPuzzle3(){
    if ((slotCount1Puzzle3 == 5 
        && slotCount2Puzzle3 == 2 
        && slotCount3Puzzle3 == 3 
        && slotCount4Puzzle3 == 4
        && slotCount5Puzzle3 == 7
        && slotCount6Puzzle3 == 8) && (puzzle3Unlocked == false)){
            unlocking();
        document.getElementById("zoomedInChest").src = "zoomedInChestOpen.png";
        document.getElementById("key2").style.display = "block";
        puzzle3Unlocked = true;
       } else if (puzzle3Unlocked ==true){

       } else {
        lockedNoise();
       }
}

function zoomShelf(){
    document.getElementById("shot6").style.display = "none";
    document.getElementById("bookShelfShot").style.display = "block";
}

function incPuzzle3Slot6(){
    let slot6Number = document.getElementById("slot6NumsPuz3");
    clickNoise();
    switch(slotCount6Puzzle3){
        case 0:
            slotCount6Puzzle3++;
            slot6Number.src = "Number_Only_Not_Button! 2.png";
            break;
        case 1:
            slotCount6Puzzle3++;
            slot6Number.src = "Number_Only_Not_Button! 3.png";
            break;
        case 2:
            slotCount6Puzzle3++;
            slot6Number.src = "Number_Only_Not_Button! 4.png";
            break;
        case 3:
            slotCount6Puzzle3++;
            slot6Number.src = "Number_Only_Not_Button! 5.png";
            break;
        case 4:
            slotCount6Puzzle3++;
            slot6Number.src = "Number_Only_Not_Button! 6.png";
            break;
        case 5:
            slotCount6Puzzle3++;
            slot6Number.src = "Number_Only_Not_Button! 7.png";
            break;
        case 6:
            slotCount6Puzzle3++;
            slot6Number.src = "Number_Only_Not_Button! 8.png";
            break;
        case 7:
            slotCount6Puzzle3++;
            slot6Number.src = "Number_Only_Not_Button! 9.png";
            break;    
        case 8:
            slotCount6Puzzle3++;
            slot6Number.src = "Number_Only_Not_Button! 10.png";
            break;  
        case 9:
            slotCount6Puzzle3 = 0;
            slot6Number.src = "Number_Only_Not_Button!.png";
            break;  
    }
}


function incPuzzle3Slot5(){
    let slot5Number = document.getElementById("slot5NumsPuz3");
    clickNoise();
    switch(slotCount5Puzzle3){
        case 0:
            slotCount5Puzzle3++;
            slot5Number.src = "Number_Only_Not_Button! 2.png";
            break;
        case 1:
            slotCount5Puzzle3++;
            slot5Number.src = "Number_Only_Not_Button! 3.png";
            break;
        case 2:
            slotCount5Puzzle3++;
            slot5Number.src = "Number_Only_Not_Button! 4.png";
            break;
        case 3:
            slotCount5Puzzle3++;
            slot5Number.src = "Number_Only_Not_Button! 5.png";
            break;
        case 4:
            slotCount5Puzzle3++;
            slot5Number.src = "Number_Only_Not_Button! 6.png";
            break;
        case 5:
            slotCount5Puzzle3++;
            slot5Number.src = "Number_Only_Not_Button! 7.png";
            break;
        case 6:
            slotCount5Puzzle3++;
            slot5Number.src = "Number_Only_Not_Button! 8.png";
            break;
        case 7:
            slotCount5Puzzle3++;
            slot5Number.src = "Number_Only_Not_Button! 9.png";
            break;    
        case 8:
            slotCount5Puzzle3++;
            slot5Number.src = "Number_Only_Not_Button! 10.png";
            break;  
        case 9:
            slotCount5Puzzle3 = 0;
            slot5Number.src = "Number_Only_Not_Button!.png";
            break;  
    }
}


function incPuzzle3Slot4(){
    let slot4Number = document.getElementById("slot4NumsPuz3");
    clickNoise();
    switch(slotCount4Puzzle3){
        case 0:
            slotCount4Puzzle3++;
            slot4Number.src = "Number_Only_Not_Button! 2.png";
            break;
        case 1:
            slotCount4Puzzle3++;
            slot4Number.src = "Number_Only_Not_Button! 3.png";
            break;
        case 2:
            slotCount4Puzzle3++;
            slot4Number.src = "Number_Only_Not_Button! 4.png";
            break;
        case 3:
            slotCount4Puzzle3++;
            slot4Number.src = "Number_Only_Not_Button! 5.png";
            break;
        case 4:
            slotCount4Puzzle3++;
            slot4Number.src = "Number_Only_Not_Button! 6.png";
            break;
        case 5:
            slotCount4Puzzle3++;
            slot4Number.src = "Number_Only_Not_Button! 7.png";
            break;
        case 6:
            slotCount4Puzzle3++;
            slot4Number.src = "Number_Only_Not_Button! 8.png";
            break;
        case 7:
            slotCount4Puzzle3++;
            slot4Number.src = "Number_Only_Not_Button! 9.png";
            break;    
        case 8:
            slotCount4Puzzle3++;
            slot4Number.src = "Number_Only_Not_Button! 10.png";
            break;  
        case 9:
            slotCount4Puzzle3 = 0;
            slot4Number.src = "Number_Only_Not_Button!.png";
            break;  
    }
}


function incPuzzle3Slot3(){
    let slot3Number = document.getElementById("slot3NumsPuz3");
    clickNoise();
    switch(slotCount3Puzzle3){
        case 0:
            slotCount3Puzzle3++;
            slot3Number.src = "Number_Only_Not_Button! 2.png";
            break;
        case 1:
            slotCount3Puzzle3++;
            slot3Number.src = "Number_Only_Not_Button! 3.png";
            break;
        case 2:
            slotCount3Puzzle3++;
            slot3Number.src = "Number_Only_Not_Button! 4.png";
            break;
        case 3:
            slotCount3Puzzle3++;
            slot3Number.src = "Number_Only_Not_Button! 5.png";
            break;
        case 4:
            slotCount3Puzzle3++;
            slot3Number.src = "Number_Only_Not_Button! 6.png";
            break;
        case 5:
            slotCount3Puzzle3++;
            slot3Number.src = "Number_Only_Not_Button! 7.png";
            break;
        case 6:
            slotCount3Puzzle3++;
            slot3Number.src = "Number_Only_Not_Button! 8.png";
            break;
        case 7:
            slotCount3Puzzle3++;
            slot3Number.src = "Number_Only_Not_Button! 9.png";
            break;    
        case 8:
            slotCount3Puzzle3++;
            slot3Number.src = "Number_Only_Not_Button! 10.png";
            break;  
        case 9:
            slotCount3Puzzle3 = 0;
            slot3Number.src = "Number_Only_Not_Button!.png";
            break;  
    }
}

function incPuzzle3Slot2(){
    let slot2Number = document.getElementById("slot2NumsPuz3");
    clickNoise();
    switch(slotCount2Puzzle3){
        case 0:
            slotCount2Puzzle3++;
            slot2Number.src = "Number_Only_Not_Button! 2.png";
            break;
        case 1:
            slotCount2Puzzle3++;
            slot2Number.src = "Number_Only_Not_Button! 3.png";
            break;
        case 2:
            slotCount2Puzzle3++;
            slot2Number.src = "Number_Only_Not_Button! 4.png";
            break;
        case 3:
            slotCount2Puzzle3++;
            slot2Number.src = "Number_Only_Not_Button! 5.png";
            break;
        case 4:
            slotCount2Puzzle3++;
            slot2Number.src = "Number_Only_Not_Button! 6.png";
            break;
        case 5:
            slotCount2Puzzle3++;
            slot2Number.src = "Number_Only_Not_Button! 7.png";
            break;
        case 6:
            slotCount2Puzzle3++;
            slot2Number.src = "Number_Only_Not_Button! 8.png";
            break;
        case 7:
            slotCount2Puzzle3++;
            slot2Number.src = "Number_Only_Not_Button! 9.png";
            break;    
        case 8:
            slotCount2Puzzle3++;
            slot2Number.src = "Number_Only_Not_Button! 10.png";
            break;  
        case 9:
            slotCount2Puzzle3 = 0;
            slot2Number.src = "Number_Only_Not_Button!.png";
            break;  
    }
}

function incPuzzle3Slot1(){
    let slot1Number = document.getElementById("slot1NumsPuz3");
    clickNoise();
    switch(slotCount1Puzzle3){
        case 0:
            slotCount1Puzzle3++;
            slot1Number.src = "Number_Only_Not_Button! 2.png";
            break;
        case 1:
            slotCount1Puzzle3++;
            slot1Number.src = "Number_Only_Not_Button! 3.png";
            break;
        case 2:
            slotCount1Puzzle3++;
            slot1Number.src = "Number_Only_Not_Button! 4.png";
            break;
        case 3:
            slotCount1Puzzle3++;
            slot1Number.src = "Number_Only_Not_Button! 5.png";
            break;
        case 4:
            slotCount1Puzzle3++;
            slot1Number.src = "Number_Only_Not_Button! 6.png";
            break;
        case 5:
            slotCount1Puzzle3++;
            slot1Number.src = "Number_Only_Not_Button! 7.png";
            break;
        case 6:
            slotCount1Puzzle3++;
            slot1Number.src = "Number_Only_Not_Button! 8.png";
            break;
        case 7:
            slotCount1Puzzle3++;
            slot1Number.src = "Number_Only_Not_Button! 9.png";
            break;    
        case 8:
            slotCount1Puzzle3++;
            slot1Number.src = "Number_Only_Not_Button! 10.png";
            break;  
        case 9:
            slotCount1Puzzle3 = 0;
            slot1Number.src = "Number_Only_Not_Button!.png";
            break;  
    }
}

function selectLetter2(){
    if (letterCount2 == 0){
        letter2Selection = true;
        letterCount2++;
        document.getElementById("let2intoolbox").style.border = "1px solid red";
        document.getElementById("let2ReadMode").style.display = "block";
        document.getElementById("letterMode").style.display = "block";
        paperSound()
    } else {
        letter2Selection = false;
        letterCount2 = 0;
        document.getElementById("let2intoolbox").style.border = "none";
        document.getElementById("let2ReadMode").style.display = "none";
    }
    
}

function takeLetter2(){
    document.getElementById("letter2").style.display = "none";
    document.getElementById("let2intoolbox").style.display = "block";
    paperSound();
}

function zoomChest(){
    document.getElementById("bedZoom2").style.display = "none";
    document.getElementById("chestUpClose").style.display = "block";
}


function demonDeath2(){
    setTimeout(function () {
       
    document.getElementById("spookyOverlay").style.display = "block";
    demonCurseCount++;
     }, 100);
    document.getElementById("spookyOverlay").style.display = "none";
   
    if (demonCurseCount==2){
       document.getElementById("dollButton").style.display = "none";
    setTimeout(function(){
        document.getElementById("bedWithDemon").src = "bed2DemonScene2.png";
       }, 1000);

       setTimeout(function(){
        document.getElementById("endNoise").play();
       }, 1700);
       setTimeout(function(){
        document.getElementById("bedWithDemon").src = "bed2DemonScene2Scary.png";
       },2000);
       
       setTimeout(function(){
        document.getElementById("endscreen").style.display = "block";
        switch(randEndScreen){
            case 1:
                document.getElementById("endscreen1").style.display = "block";
                break;
            case 2:
                document.getElementById("endscreen2").style.display = "block";
                break;
            case 3:
                document.getElementById("endscreen3").style.display = "block";
                break;
            case 4:
                document.getElementById("endscreen4").style.display = "block";
            case 5:
                document.getElementById("giftDemon").style.display = "block";
            default:
                document.getElementById("endscreen1").style.display = "block";
                break;
        }
        document.getElementById("gameEntirety").style.display ="none";
        document.getElementById("spookyBackgroundMusic").pause();
        document.getElementById("atticMusic").pause();
       },3000);
  }

} 

function demonDeath(){
    setTimeout(function () {
    document.getElementById("spookyOverlay").style.display = "block";
    demonCurseCount++;
     }, 100);
    document.getElementById("spookyOverlay").style.display = "none";
   
    if (demonCurseCount==2){
       document.getElementById("dollButton").style.display = "none";
    setTimeout(function(){
        document.getElementById("cornerShotBed").src = "creepydemoncloseup.png";
       }, 1000);

       setTimeout(function(){
       document.getElementById("endNoise").play();
       }, 1700);
       setTimeout(function(){
        document.getElementById("cornerShotBed").src = "creepydemonopenmouthcloseup.png";
       },2000);
       
       setTimeout(function(){
        document.getElementById("endscreen").style.display = "block";
        document.getElementById("giftDemon").style.display ="block";
        document.getElementById("gameEntirety").style.display ="none";
        document.getElementById("spookyBackgroundMusic").pause();
        document.getElementById("atticMusic").pause();
       },3000);
  }

}

function enterCornerShotBed2(){
    bedCounter++;
    document.getElementById("shot6").style.display = "none";
    document.getElementById("cornerShot").style.display = "block";
    if (bedCounter > 10){
        document.getElementById("cornerShotBed").style.display = "none";
        document.getElementById("cornerShotNoDem").style.display = "block";
        document.getElementById("dollButton2").style.display = "block";
        document.getElementById("dollButton").style.display = "none";
    }
}

function returnShot6(){
    document.getElementById("bedZoom2").style.display = "none";
    document.getElementById("cornerShot").style.display = "none";
    document.getElementById("shot6").style.display = "block";
    document.getElementById("chestUpClose").style.display = "none";
    document.getElementById("bookShelfShot").style.display = "none";
    if (bedCounter > 10){
        document.getElementById("bedNoDemon").style.display = "none";
        document.getElementById("bedWithDemon").style.display = "block";
        document.getElementById("dollButton2").style.display = "block";
        document.getElementById("demondoll").style.display = "none";
    }
}

function bed2Closeup(){
    document.getElementById("shot6").style.display = "none";
    document.getElementById("bedZoom2").style.display = "block";
    bedCounter++;
}

function enterBedroom2(){
    document.getElementById("shot5").style.display = "none";
    document.getElementById("shot6").style.display = "block";
}

function returnShot5(){
    document.getElementById("cornerShot").style.display = "none";
    document.getElementById("shot7").style.display = "none";
    document.getElementById("shot5").style.display = "block";
    document.getElementById("shot8").style.display = "none";
}

function cursedRug(){
    setTimeout(function () {
        document.getElementById("spookyOverlay").style.display = "block";
        cursedRugCount++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
       
        if (cursedRugCount==2){
            setTimeout(function(){
                document.getElementById("evilRug").style.display = "none";
                swoosh();
            }, 1000);
           setTimeout(function(){
            goBack()
           },3000);
      }
}

function enterShot5(){
    document.getElementById("shot4").style.display = "none";
    document.getElementById("shot5").style.display = "block";
}


function returnToShot4(){
    document.getElementById("shot4").style.display = "block";
    document.getElementById("paintingShot2Landing").style.display = "none";
    document.getElementById("shot5").style.display = "none";
}


function painting2Zoom(){
    document.getElementById("paintingShot2Landing").style.display = "block";
    document.getElementById("shot4").style.display = "none";
}

function returnToShot3(){
    upstairs()
    setTimeout(function(){ 
        document.getElementById("shot3").style.display = "block";
        document.getElementById("shot4").style.display = "none";
    },500)
}

function enterShot4(){
    upstairs()
    setTimeout(function(){ 
        document.getElementById("shot3").style.display = "none";
        document.getElementById("shot4").style.display = "block";
    },500)

}

function cursedCouch(){
    setTimeout(function () {
        document.getElementById("spookyOverlay").style.display = "block";
        evilSofaCount++;
         }, 100);
        document.getElementById("spookyOverlay").style.display = "none";
       
        if (evilSofaCount==2){
            setTimeout(function(){
                document.getElementById("evilSofa").style.display = "none";
                cursedObjectNoise();
            }, 1000);
           setTimeout(function(){
            goBack()
           },3000);
      }
}


function checkPuz2(){
   if (slotCount1Puzzle2 == 4 && slotCount2Puzzle2 == 5 && slotCount3Puzzle2 == 1 && slotCount4Puzzle2 == 2){
    unlocking();
    setTimeout(function () {
        document.getElementById("shot3").style.display = "block";
        document.getElementById("closeUpLock").style.display = "none";
         }, 500);
puzzle2Unlocked = true;
   } else {
    lockedNoise();
   }
}



function incLock4(){
    let slot4Number = document.getElementById("slot4Nums");
    clickNoise();
    switch(slotCount4Puzzle2){
        case 0:
            slotCount4Puzzle2++;
            slot4Number.src = "Slot_4-2.png";
            break;
        case 1:
            slotCount4Puzzle2++;
            slot4Number.src = "Slot_4-3.png";
            break;
        case 2:
            slotCount4Puzzle2++;
            slot4Number.src = "Slot_4-4.png";
            break;
        case 3:
            slotCount4Puzzle2++;
            slot4Number.src = "Slot_4-5.png";
            break;
        case 4:
            slotCount4Puzzle2++;
            slot4Number.src = "Slot_4-6.png";
            break;
        case 5:
            slotCount4Puzzle2++;
            slot4Number.src = "Slot_4-7.png";
            break;
        case 6:
            slotCount4Puzzle2++;
            slot4Number.src = "Slot_4-8.png";
            break;
        case 7:
            slotCount4Puzzle2++;
            slot4Number.src = "Slot_4-9.png";
            break;    
        case 8:
            slotCount4Puzzle2++;
            slot4Number.src = "Slot_4-10.png";
            break;  
        case 9:
            slotCount4Puzzle2 = 0;
            slot4Number.src = "Slot_4-1.png";
            break;  
    }
    
}


function incLock3(){
    let slot3Number = document.getElementById("slot3Nums");
    clickNoise();
    switch(slotCount3Puzzle2){
        case 0:
            slotCount3Puzzle2++;
            slot3Number.src = "Slot_3-2.png";
            break;
        case 1:
            slotCount3Puzzle2++;
            slot3Number.src = "Slot_3-3.png";
            break;
        case 2:
            slotCount3Puzzle2++;
            slot3Number.src = "Slot_3-4.png";
            break;
        case 3:
            slotCount3Puzzle2++;
            slot3Number.src = "Slot_3-5.png";
            break;
        case 4:
            slotCount3Puzzle2++;
            slot3Number.src = "Slot_3-6.png";
            break;
        case 5:
            slotCount3Puzzle2++;
            slot3Number.src = "Slot_3-7.png";
            break;
        case 6:
            slotCount3Puzzle2++;
            slot3Number.src = "Slot_3-8.png";
            break;
        case 7:
            slotCount3Puzzle2++;
            slot3Number.src = "Slot_3-9.png";
            break;    
        case 8:
            slotCount3Puzzle2++;
            slot3Number.src = "Slot_3-10.png";
            break;  
        case 9:
            slotCount3Puzzle2 = 0;
            slot3Number.src = "Slot_3-1.png";
            break;  
    }
    
}


function incLock2(){
    let slot2Number = document.getElementById("slot2Nums");
    clickNoise();
    switch(slotCount2Puzzle2){
        case 0:
            slotCount2Puzzle2++;
            slot2Number.src = "Slot_2-2.png";
            break;
        case 1:
            slotCount2Puzzle2++;
            slot2Number.src = "Slot_2-3.png";
            break;
        case 2:
            slotCount2Puzzle2++;
            slot2Number.src = "Slot_2-4.png";
            break;
        case 3:
            slotCount2Puzzle2++;
            slot2Number.src = "Slot_2-5.png";
            break;
        case 4:
            slotCount2Puzzle2++;
            slot2Number.src = "Slot_2-6.png";
            break;
        case 5:
            slotCount2Puzzle2++;
            slot2Number.src = "Slot_2-7.png";
            break;
        case 6:
            slotCount2Puzzle2++;
            slot2Number.src = "Slot_2-8.png";
            break;
        case 7:
            slotCount2Puzzle2++;
            slot2Number.src = "Slot_2-9.png";
            break;    
        case 8:
            slotCount2Puzzle2++;
            slot2Number.src = "Slot_2-10.png";
            break;  
        case 9:
            slotCount2Puzzle2 = 0;
            slot2Number.src = "Slot_2-1.png";
            break;  
    }
    
}


function incLock(){
    let slot1Number = document.getElementById("slot1Nums");
    clickNoise();
    switch(slotCount1Puzzle2){
        case 0:
            slotCount1Puzzle2++;
            slot1Number.src = "Slot_1-2.png";
            break;
        case 1:
            slotCount1Puzzle2++;
            slot1Number.src = "Slot_1-3.png";
            break;
        case 2:
            slotCount1Puzzle2++;
            slot1Number.src = "Slot_1-4.png";
            break;
        case 3:
            slotCount1Puzzle2++;
            slot1Number.src = "Slot_1-5.png";
            break;
        case 4:
            slotCount1Puzzle2++;
            slot1Number.src = "Slot_1-6.png";
            break;
        case 5:
            slotCount1Puzzle2++;
            slot1Number.src = "Slot_1-7.png";
            break;
        case 6:
            slotCount1Puzzle2++;
            slot1Number.src = "Slot_1-8.png";
            break;
        case 7:
            slotCount1Puzzle2++;
            slot1Number.src = "Slot_1-9.png";
            break;    
        case 8:
            slotCount1Puzzle2++;
            slot1Number.src = "Slot_1-10.png";
            break;  
        case 9:
            slotCount1Puzzle2 = 0;
            slot1Number.src = "Slot_1-1.png";
            break;  
    }
    
}


function showLock1(){
     document.getElementById("shot2").style.display = "none"
    if (puzzle2Unlocked == true){
        document.getElementById("shot3").style.display = "block";
    } else {
        document.getElementById("closeUpLock").style.display = "block";
    }
}

function returnShot2(){
    document.getElementById("shot2").style.display = "block"
    document.getElementById("exitShot").style.display = "none";
    document.getElementById("shot3").style.display = "none";
    document.getElementById("closeUpLock").style.display = "none";
}

function showExitShot(){
    document.getElementById("shot2").style.display = "none"
    document.getElementById("exitShot").style.display = "block";
}

function returnToShot1(){
    document.getElementById("shot2").style.display = "none";
    document.getElementById("shot1").style.display = "block";
   // document.getElementById("shot2").style.visibility = "hidden";
    //document.getElementById("shot1").style.visibility = "visible";

}

function enterShot2(){
    doorCreak();
    setTimeout(function(){
        document.getElementById("shot1").style.display = "none";
        document.getElementById("shot2").style.display = "block";
    },600)   
}

function openWardrobe(){
    if (key1Selection == true || wardrobeLocked == false){
        document.getElementById("innerWardrobeShot").style.display = "block";
        document.getElementById("shot1").style.display = "none";
        wardrobeLocked = false;
    } else {
        lockedNoise();
    }
}

function selectLetter1(){
    if (letterCount1 == 0){
        letter1Selection = true;
        paperSound()
        letterCount1++;
        document.getElementById("let1intoolbox").style.border = "1px solid red";
        document.getElementById("let1ReadMode").style.display = "block";
        document.getElementById("letterMode").style.display = "block";
    } else {
        letter1Selection = false;
        letterCount1 = 0;
        document.getElementById("let1intoolbox").style.border = "none";
        document.getElementById("let1ReadMode").style.display = "none";
    }
    
}

function selectKey(){
    if (keyCount1 == 0){
        key1Selection = true;
        keyCount1++;
        document.getElementById("keyintoolbox").style.border = "1px solid red";
    } else {
        key1Selection = false;
        keyCount1 = 0;
        document.getElementById("keyintoolbox").style.border = "none";
    }
    
}

function takeKey1(){
    keyClanging();
    document.getElementById("key1onbed").style.display = "none";
    document.getElementById("keyintoolbox").style.display = "block";
}

function takeLetter1(){
    paperSound()
    document.getElementById("letter1").style.display = "none";
    document.getElementById("let1intoolbox").style.display = "block";
}

function removeSheets(){
    document.getElementById("removeBlanket").volume = .1;
    document.getElementById("removeBlanket").play();
    setTimeout(function(){
        document.getElementById("bed1ShotUncovered").style.display = "block";
        document.getElementById("bed1Shot").style.display = "none";
        document.getElementById("shot1").style.display = "none";
        sheetGone = true;
    },500)  
}
function bedShot1(){
    if (sheetGone == false){
        document.getElementById("bed1Shot").style.display = "block";
        document.getElementById("shot1").style.display = "none";
    } else {
        document.getElementById("bed1ShotUncovered").style.display = "block";
        document.getElementById("bed1Shot").style.display = "none";
        document.getElementById("shot1").style.display = "none";
    }
   
 }


function cursedObject(){
   setTimeout(function () {
    document.getElementById("spookyOverlay").style.display = "block";
    closetCurseCount++;
     }, 100);
    document.getElementById("spookyOverlay").style.display = "none";
   if (closetCurseCount==2){
    setTimeout(function(){
    swoosh();
    },)
    setTimeout(function(){
        document.getElementById("gameEntirety").style.display = "none";
        document.getElementById("endscreen").style.display = "block";
        switch(randEndScreen){
            case 1:
                document.getElementById("endscreen1").style.display = "block";
                break;
            case 2:
                document.getElementById("endscreen2").style.display = "block";
                break;
            case 3:
                document.getElementById("endscreen3").style.display = "block";
                break;
            case 4:
                document.getElementById("endscreen4").style.display = "block";
                break;
            case 5:
                document.getElementById("endscreendontopen").style.display = "block";
                break;
            case 6:
                document.getElementById("endscreendontopen").style.display = "block";
                break;
            default:
                document.getElementById("endscreendontopen").style.display = "block";
                break;
        }
        document.getElementById("spookyBackgroundMusic").pause();
    }, 3000)
   
  }

}

function goBack(){
    document.getElementById("gameEntirety").style.display ="none";
    document.getElementById("endscreen").style.display = "block";
    document.getElementById("spookyBackgroundMusic").pause();
    document.getElementById("atticMusic").pause();
    switch(randEndScreen){
        case 1:
            document.getElementById("endscreen1").style.display = "block";
            break;
        case 2:
            document.getElementById("endscreen2").style.display = "block";
            break;
        case 3:
            document.getElementById("endscreen3").style.display = "block";
            break;
        case 4:
            document.getElementById("endscreen4").style.display = "block";
        default:
            document.getElementById("endscreen1").style.display = "block";
            break;
    }
   
   /* setTimeout(function(){
    document.getElementById("gameEntirety").style.display ="none";
   }, 1000);
   document.getElementById("endscreen").style.display = "block";
    */
}


//SFX

function cursedObjectNoise(){
    var curse = document.getElementById("cursedNoise");
    curse.play();
    curse.volume = .2;
}

function keyClanging(){
    var key = document.getElementById("keyClanging");
    key.play(); 
    key.volume = .3;
}

function playAtticMusic(){
    var bgmusic = document.getElementById("atticMusic");
    bgmusic.play();
    bgmusic.volume = .5;
}

function pullCurtain(){
    var curtain = document.getElementById("pullCurtain");
    curtain.play();

}

function rustleCurtain(){
   var rustle = document.getElementById("rustleDialyma");
   rustle.volume = .2;
   rustle.play();

}

function swoosh(){
    document.getElementById("swoosh").play();
    setTimeout(function (){
        document.getElementById("swoosh").pause();
    }, 2000)
}

function scaryAtticSound(){
    document.getElementById("scaryAttic").play();
}

function metalKey(){
    document.getElementById("metalClang").play();
}

function sweeping(){
    document.getElementById("sweeping").play();
}

function upstairs(){
    document.getElementById("stairsUp").play();
    setTimeout(function(){
        document.getElementById("stairsUp").pause();
    }, 500)
}

function unlocking(){
    document.getElementById("unlock").play();
}

function paperSound(){
    document.getElementById("paperSound").play();
}

function doorCreak(){
    var pointerClick = document.getElementById("doorCreakingOpen");
    pointerClick.volume = 0.5;
    pointerClick.play();
}

function clickNoise(){
    var pointerClick = document.getElementById("click");
    pointerClick.volume = 1;
        pointerClick.play();
}

function lockedNoise(){
    var pointerClick = document.getElementById("lockedSound");
        pointerClick.play();
}

///
function showtools(){
    //The code belows toggles selection on an off
    if (toolboxCount == 0){
    clickNoise();
    //document.getElementById("toolbox").style.border = "1px solid green";
    //Tools are shownn on click. Tools will only show if set to block display when clicked. 
    document.getElementById("tools").style.display = "block";
    //Determines toggle state
    toolboxCount++;
    } else {
    document.getElementById("toolbox").style.border = "none";
    document.getElementById("tools").style.display = "none";
    toolboxCount = 0;
}
   
}

function returnShot1(){
    fadeFirstShot.classList.remove('fadeShot1');
    document.getElementById("paintingShot").style.display = "none";
    document.getElementById("bed1ShotUncovered").style.display = "none";
    document.getElementById("shot1").style.display = "block";
    document.getElementById("spookyOverlay").style.display = "none";
}

function imageAppear(){
    document.getElementById("paintingShot").style.display = "block";
    document.getElementById("shot1").style.display = "none";
 }

 function muteorunmuteSFX(){
    if (muteornot == 0){
        document.getElementById("click").muted = true;
        document.getElementById("lockedSound").muted = true;
        document.getElementById("doorCreakingOpen").muted = true;
        document.getElementById("paperSound").muted = true;
        document.getElementById("unlock").muted = true;
        document.getElementById("stairsUp").muted = true;
        document.getElementById("removeBlanket").muted = true;
        document.getElementById("endNoise").muted = true;
        document.getElementById("sweeping").muted = true;
        document.getElementById("metalClang").muted = true;
        document.getElementById("scaryAttic").muted = true;
        document.getElementById("swoosh").muted = true;
        document.getElementById("drawerOpen").muted = true;
        document.getElementById("rustleDialyma").muted = true;
        document.getElementById("pullCurtain").muted = true;
        document.getElementById("atticCreaking").muted = true;
        document.getElementById("keyClanging").muted = true;
        document.getElementById("dialymaLose").muted = true;
        document.getElementById("cursedNoise").muted = true;
        document.getElementById("sfxVolButton").src = "sfx off button.png";
        muteornot++
    } else {
        muteornot = 0;
        document.getElementById("click").muted = false;
        document.getElementById("lockedSound").muted = false;
        document.getElementById("doorCreakingOpen").muted = false;
        document.getElementById("paperSound").muted = false;
        document.getElementById("unlock").muted = false;
        document.getElementById("stairsUp").muted = false;
        document.getElementById("removeBlanket").muted = false;
        document.getElementById("endNoise").muted = false;
        document.getElementById("sweeping").muted = false;
        document.getElementById("metalClang").muted = false;
        document.getElementById("scaryAttic").muted = false;
        document.getElementById("swoosh").muted = false;
        document.getElementById("drawerOpen").muted = false;
        document.getElementById("rustleDialyma").muted = false;
        document.getElementById("pullCurtain").muted = false;
        document.getElementById("atticCreaking").muted = false;
        document.getElementById("keyClanging").muted = false;
        document.getElementById("dialymaLose").muted = false;
        document.getElementById("cursedNoise").muted = false;
        document.getElementById("sfxVolButton").src = "sfx button.png";
    }

    
 }

 function muteorunmutemusic(){
    if (musicornot == 0){
        document.getElementById("spookyBackgroundMusic").muted = true;
        document.getElementById("atticMusic").muted = true;
        document.getElementById("musicVolButton").src = "music button crossed out.png";
        musicornot++
    } else {
        musicornot = 0;
        document.getElementById("spookyBackgroundMusic").muted = false;
        document.getElementById("atticMusic").muted = false;
        var pointerClick = document.getElementById("spookyBackgroundMusic");
        pointerClick.volume = .3;
        document.getElementById("musicVolButton").src = "music button.png";
    }

    
 }
 
 function openSettings(){
    document.getElementById("settings").style.display = "block";
    document.getElementById("specialQuitScreen").style.display = "none";
    document.getElementById("specialRestartScreen").style.display = "none";
 }

 function returnToGame(){
    document.getElementById("settings").style.display = "none";
    document.getElementById("settingsButton").style.display = "block";
 }

 function hardQuitScreen(){
    document.getElementById("settings").style.display = "none";
    document.getElementById("specialRestartScreen").style.display = "block";
 }

 function quitScreen(){
    document.getElementById("settings").style.display = "none";
    document.getElementById("specialQuitScreen").style.display = "block";
 }

 function quitGame(){
    document.getElementById("gameEntirety").style.display = "none";
    document.getElementById("home").style.display = "block";
    document.getElementById("specialQuitScreen").style.display = "none";
    document.getElementById("settings").style.display = "none";
     document.getElementById("endscreen").style.display = "none"
    var playMusic = document.getElementById("homeMusic");
    playMusic.play();
    var stopMusic = document.getElementById("spookyBackgroundMusic");
    stopMusic.pause();
 }

 function quitAfterLosingorWinning(){
    location.reload();
//No need. Simply reload to erase s and bring back to home screen. 
    /*document.getElementById("gameEntirety").style.display = "none";
    document.getElementById("home").style.display = "block";
    document.getElementById("specialQuitScreen").style.display = "none";
    document.getElementById("winscreen").style.display = "none";
    document.getElementById("settings").style.display = "none";
     document.getElementById("endscreen").style.display = "none"
    var playMusic = document.getElementById("homeMusic");
    playMusic.play();
    var stopMusic = document.getElementById("spookyBackgroundMusic");
    stopMusic.pause();
    document.getElementById("winMusic").pause();
    location.reload();*/
 }

 window.ondragstart = function() {return false} //prevents dragging ghost images

 /* View in fullscreen */
function fullscreen() {
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) { /* Safari */
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) { /* IE11 */
      elem.msRequestFullscreen();
    }
  }

  window.onbeforeunload = function () {
    return 'Changes may be lost';
 }

