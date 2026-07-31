// ===============================
// LOVE.EXE START
// ===============================

function startLove() {

    document.getElementById("page1").classList.add("hidden");

    document.getElementById("loading").classList.remove("hidden");

    setTimeout(() => {

        document.getElementById("progress").style.width = "100%";

    }, 100);

    setTimeout(() => {

        document.getElementById("loading").classList.add("hidden");

        document.getElementById("page2").classList.remove("hidden");

    }, 3500);

}



// ===============================
// NO BUTTON RUNS AWAY 😭
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const noBtn = document.getElementById("noBtn");

    noBtn.addEventListener("mouseover", () => {

        let x = Math.random() * 70;
        let y = Math.random() * 70;

        noBtn.style.position = "absolute";
        noBtn.style.left = x + "vw";
        noBtn.style.top = y + "vh";

    });

});




// ===============================
// YES BUTTON
// ===============================

function achievement() {

    document.getElementById("page2").classList.add("hidden");

    document.getElementById("achievement").classList.remove("hidden");

}



// ===============================
// CONTINUE
// ===============================

function nextPage() {

    document.getElementById("achievement").classList.add("hidden");

    document.getElementById("amazing").classList.remove("hidden");

}




// ===============================
// AMAZING PAGE ANSWERS
// ===============================

function answer(choice) {

    document.getElementById("amazing").classList.add("hidden");

    document.getElementById("result").classList.remove("hidden");

    const text = document.getElementById("resultText");

    if (choice === "not") {

        text.innerHTML =
            "Well babe,<br><br>I gotta remind you every single day then. ❤️🥹";

    }

    else if (choice === "maybe") {

        text.innerHTML =
            "Well babe,<br><br>You're the best girl I could ever find in this whole world. ❤️";

    }

    else {

        text.innerHTML =
            "Of course babe! ❤️<br><br>YOU ARE THE MOST AMAZING PERSON EVER. 🥹✨";

    }

}




// ===============================
// FINAL BUTTON
// ===============================

function finalPage() {

    document.getElementById("result").classList.add("hidden");

    document.getElementById("gifts").classList.remove("hidden");

}
// ===============================
// GIFT MENU
// ===============================

function showHug() {

    document.getElementById("gifts").classList.add("hidden");

    document.getElementById("hugPage").classList.remove("hidden");

}



function showFlowers() {

    document.getElementById("gifts").classList.add("hidden");

    document.getElementById("flowersPage").classList.remove("hidden");

}



function showLetterIntro() {

    document.getElementById("gifts").classList.add("hidden");

    document.getElementById("letterIntro").classList.remove("hidden");

}



function openLetter() {

    document.getElementById("letterIntro").classList.add("hidden");

    document.getElementById("letterPage").classList.remove("hidden");

}



// ===============================
// BACK BUTTON
// ===============================

function backToGifts() {

    document.getElementById("hugPage").classList.add("hidden");

    document.getElementById("flowersPage").classList.add("hidden");

    document.getElementById("letterIntro").classList.add("hidden");

    document.getElementById("letterPage").classList.add("hidden");

    document.getElementById("gifts").classList.remove("hidden");

}// BUTTON CLICK SOUND

document.addEventListener("click", function(e){

    if(e.target.tagName === "BUTTON"){

        let sound = document.getElementById("clickSound");

        sound.currentTime = 0;

        sound.play();

    }

});