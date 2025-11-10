const loadLessons=()=>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res)=>res.json())
    .then((json)=>displayLesson(json.data))
}

const removeActive=()=>{
  const allLessons=document.querySelectorAll(".lessons-btn");
allLessons.forEach(btn=>btn.classList.remove("active")); 
}

const loadLevelWord=(level)=>{
  manageSpinner(true);
   const url=`https://openapi.programming-hero.com/api/level/${level}`;
   fetch(url)
   .then(res=>res.json())
   .then(json=>{
    removeActive();
    const clickBtn=document.getElementById(`lesson-btn-${level}`);
    clickBtn.classList.add("active");
    displayWord(json.data)
   })
}


const loadWordDetail= async (id)=>{
  const url=`https://openapi.programming-hero.com/api/word/${id}`;
  const res=await fetch(url);
  const details=await res.json();
  displayWordDetail(details.data);
  
}

const manageSpinner=(status)=>
{
  if(status==true){
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  }else{
    document.getElementById("word-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
}

const displayWordDetail=(words)=>
{
   const detailsContainer=document.getElementById("details-container");
   detailsContainer.innerHTML=` 
      <div>
        <h2 class="font-bold text-2xl">${words.word} (<i class="fa-solid fa-microphone-lines"></i>:${words.pronunciation})</h2>
      </div>
      <div>
        <h2 class="font-bold ">Meaning</h2>
        <h2>${words.meaning}</h2>
      </div>
      <div>
        <h2 class="font-bold ">Example</h2>
        <p>${words.sentence}</p>
      </div>
      <div>
        <h2 class="font-bold ">সমার্থক শব্দ গুলো</h2>
        <span class="btn">${words.synonyms[0]}</span>
        <span class="btn">${words.synonyms[1]}</span>
        <span class="btn">${words.synonyms[2]}</span>
      </div>
    </div>`
   document.getElementById("my_modal_5").showModal();
}

const displayWord = (words)=>{
  

    const wordContainer=document.getElementById("word-container");
    wordContainer.innerHTML="";

     if(words.length==0)
    {
      wordContainer.innerHTML=`
      <div class="text-center col-span-full space-y-5 py-5">
      <img class="mx-auto"  src="./assets/alert-error.png" alt="">
      <P class="font-bangla text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</P>
     <h2 class="font-bangla text-4xl font-bold">নেক্সট Lesson এ যান</h2>
     </div>
      `;
      manageSpinner(false);
      return;
    }
   words.forEach(word => {
    const worddiv=document.createElement("div");
    worddiv.innerHTML=`
   <div class="bg-white text-center px-3 py-6 shadow-lg rounded-xl space-y-4 ">
      <h2 class="font-bold text-2xl">${word.word ?word.word:"Word পাওয়া যায়নি"}</h2>
      <p>Meaning /Pronounciation</p>
      <div class="font-bangla font-semibold text-2xl">${word.meaning ?word.meaning:"অর্থ পাওয়া যায়নি"}/${word.pronunciation?word.pronunciation:"Pronunciation পাওয়া যায়নি"}</div>
      <div class="flex justify-between items-center">
        <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF60]" ><i class="fa-solid fa-circle-info"></i></button>
        <button class="btn bg-[#1A91FF10]  hover:bg-[#1A91FF60]"><i class="fa-solid fa-volume-high"></i></button>
      </div>

    </div>
    
    `;
    wordContainer.appendChild(worddiv);
   });
   manageSpinner(false);
}

const displayLesson=(lessons)=>{
    const levelContainer=document.getElementById("level-container");
    levelContainer.innerHTML="";
    for(let lesson of lessons)
    {
         const btnDiv=document.createElement("div");
         btnDiv.innerHTML=`
         <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="lessons-btn btn btn-outline btn-primary"><i class="fa-solid fa-book-open"></i> lesson${lesson.level_no}
         </button>
        `;

        levelContainer.appendChild(btnDiv);
    }
};
loadLessons();