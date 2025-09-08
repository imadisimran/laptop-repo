const makeLevelBtn=()=>{
    const url="https://openapi.programming-hero.com/api/levels/all";
    fetch(url)
    .then(response=>response.json())
    .then(json=>displayBtn(json.data))
}

makeLevelBtn()

const displayBtn=(lessonInfoArr)=>{
    const lessonBtnContainer=document.getElementById("lesson-btn-container");
    lessonBtnContainer.innerHTML="";
    lessonInfoArr.forEach(obj=>{
        // console.log(obj.level_no);
        const newDiv=document.createElement("div");
        newDiv.innerHTML=`
            <button id="lesson-${obj.level_no}" onclick='addLevelWords(${obj.level_no})' class="btn btn-outline btn-primary lesson-btn">Lesson - ${obj.level_no}</button>
        `
        lessonBtnContainer.appendChild(newDiv);

    })
}

const addLevelWords=level=>{
    // console.log(level)
    const url=`https://openapi.programming-hero.com/api/level/${level}`;
    // console.log(url)
    fetch(url)
    .then(response=>response.json())
    .then(json=>{
        displayLevelWordCards(json.data)
        activeBtn(level)
    })
    
}

const activeBtn=activeLevel=>{
    const activeBtn=document.getElementById(`lesson-${activeLevel}`);
    const lessonBtns=document.getElementsByClassName("lesson-btn");
    for(const lessonBtn of lessonBtns){
        lessonBtn.classList.remove("active")
    }
    activeBtn.classList.add("active");

}


const displayLevelWordCards=(words)=>{
    // console.log(words)
    const wordCardContainer=document.getElementById("word-card-container");
    wordCardContainer.innerHTML="";

    if(words.length===0){
        wordCardContainer.innerHTML=`
            <h2 class="font-bold text-2xl">Please go to next lesson<h2>
        `
    }

    for(const word of words){
        const newDiv=document.createElement("div")
        newDiv.innerHTML=`
            <div class="text-center p-5 rounded-xl bg-gray-100 space-y-6">
                <h2 class="text-xl font-bold">${word.word ? word.word:"Not found"}</h2>
                <p>Meaning /Pronounciation</p>
                <h2 class="text-xl font-bold text-gray-600">"${word.meaning ? word.meaning:"Not found"} / ${word.pronunciation ? word.pronunciation:"Not found"}"</h2>
                <div class="flex justify-between">
                    <button onclick="loadWordDetails(${word.id})" class="btn btn-soft"><i class="fa-solid fa-circle-info"></i></button>
                    <button class="btn btn-soft"><i class="fa-solid fa-volume-high"></i></button>
                </div>
            </div>
        `
        wordCardContainer.appendChild(newDiv);

    }
}

const loadWordDetails= async wordId=>{
    const url=`https://openapi.programming-hero.com/api/word/${wordId}`
    // console.log(url)
    const response=await fetch(url);
    const data= await response.json();
    // console.log(jsonData)
    displayWordInfo(data.data)
    
    
}

const displayWordInfo=wordData=>{
    // console.log(wordData)
    const wordDetails=document.getElementById("word-details");
    wordDetails.innerHTML=`
        <h2 class="text-2xl font-bold">${wordData.word} (<i class="fa-solid fa-microphone-lines"></i>:${wordData.pronunciation})</h2>
        <div>
            <h3 class="text-lg font-bold">Meaning</h3>
            <p>${wordData.meaning}</p>
        </div>

        <div>
            <h3 class="text-lg font-bold">Example</h3>
            <p>${wordData.sentence}</p>
        </div>

        <div>
            <h3 class="text-lg font-bold">সমার্থক শব্দ গুলো</h3>
            <div>
                <p>synonym</p>
                <p>synonym</p>
                <p>synonym</p>
            </div>
        </div>
    `;
    document.getElementById("word_deatails_modal").showModal()
}