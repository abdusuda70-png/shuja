let audio = document.querySelector('#myAudio')
const btn = document.querySelector('.pause')

 


// the first phase of the audio has been finished

let current = document.querySelector('.progress-fill')

audio.addEventListener('timeupdate', function(){
  let percentage = (audio.currentTime / audio.duration)*100;
  
  current.style.width = percentage + '%'

  left.textContent = time(audio.duration - audio.currentTime)
});

// the third pase has been conoised
let left = document.querySelector('.left')
function time (second){
  let minutes = Math.floor(second/ 60)
  let remainingSeconds = Math.floor(second % 60);

  return minutes.toString().padStart(2, '0') + ':' + remainingSeconds.toString().padStart(2, '0');
}


// the choice serch buttons
 
const lesson = document.querySelectorAll('#lists');
const all = document.querySelector('.all');
const first = document.querySelector('.first');
const second = document.querySelector('.second');
const listText = document.querySelector('.lists-active');

all.classList.add('actives')

lesson.forEach( lists =>{      
  lists.addEventListener('click', function(){
    lesson.forEach(item =>{
      item.classList.remove('actives')
    })
      lists.classList.add('actives')
  })
})
 




// creating the lessons container 

const container = document.querySelector('.lessons-container');

lessons.forEach( lesson => {
  const card = document.createElement('div');
  card.dataset.id = lesson.id;


  card.addEventListener('click', function(){

    localStorage.setItem("lastLessonId", lesson.id);

     window.location.href = `book.html?id=${lesson.id}`
  })
  card.className = 'chapter-card';
  card.innerHTML = `
  <div class='card-ditail'>
   <p class='title'>${lesson.title}</p>
   <p class='pdf-discription'>${lesson.teacher} . <i class="fa-solid fa-headphones"></i> ${lesson.duration}m Audio <i class="fa-solid fa-file"></i> PDF</p>
   
  </div>
  <div class='download' >
    <i data-lucide="download"></i>
  </div>
  `;
    
  const muqedimeh = document.querySelector('.first');
  const all = document.querySelector('.all');
  
first.addEventListener('click', function(){
  if(lesson.chapter == 1){
    card.style.display = 'flex'
  }else{
    card.style.display = 'none'
  }
})
second.addEventListener('click', function(){
  if(lesson.chapter == 2){
    card.style.display = 'flex'
  }else{
    card.style.display = 'none'
  }
})
all.addEventListener('click', function(){
  card.style.display = 'flex';
})
  container.appendChild(card)
})
lucide.createIcons();
// get the last clicked lesson ID

const lasstLessonId = Number(localStorage.getItem('lastLessonId')
);

// Find that lesson 



// install the server worker

if("serviceWorker" in navigation){
  navigator.serviceWorker.register("./sw.js");
then(()=>{
  console.log("service Worker registerd");
})
.catch(error => {
  console.log("Registration faild:" , error);
})
}


 
