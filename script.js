let flashcards = [];
let current = -1;

function addCard(){

    let question = document.getElementById("question").value;
    let answer = document.getElementById("answer").value;

    if(question=="" || answer==""){
        alert("Enter Question and Answer");
        return;
    }

    flashcards.push({
        question:question,
        answer:answer
    });

    current = flashcards.length-1;

    displayCard();

    document.getElementById("question").value="";
    document.getElementById("answer").value="";
}

function displayCard(){

    if(current==-1){
        document.getElementById("showQuestion").innerHTML="No Flashcards";
        document.getElementById("showAnswer").style.display="none";
        return;
    }

    document.getElementById("showQuestion").innerHTML=
    flashcards[current].question;

    document.getElementById("showAnswer").innerHTML=
    flashcards[current].answer;

    document.getElementById("showAnswer").style.display="none";
}

function showAnswer(){
    document.getElementById("showAnswer").style.display="block";
}

function nextCard(){

    if(current < flashcards.length-1){
        current++;
        displayCard();
    }
}

function previousCard(){

    if(current>0){
        current--;
        displayCard();
    }
}

function deleteCard(){

    if(current==-1)
        return;

    flashcards.splice(current,1);

    if(current>=flashcards.length){
        current=flashcards.length-1;
    }

    displayCard();
}

function editCard(){

    if(current==-1)
        return;

    let q = prompt("Edit Question",flashcards[current].question);
    let a = prompt("Edit Answer",flashcards[current].answer);

    if(q!=null && a!=null){

        flashcards[current].question=q;
        flashcards[current].answer=a;

        displayCard();
    }
}