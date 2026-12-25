let audio = document.querySelector('#myAudio')
const btn = document.querySelector('.pause')

btn.addEventListener('click', function(){
  if(audio.paused){
    audio.play();
    btn.innerHTML = '⏸'
  }else{
    audio.pause()
    btn.innerHTML = '▶'
  }

  audio.addEventListener('ended', function(){
    btn.innerHTML = '▶'
  })
})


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
 
const all = document.querySelector('.all');
const first = document.querySelector('.first');

all.classList.add('actives');

first.addEventListener('click', function(){
  first.classList.add('actives');
  if(all.classList.contains('actives')){
    all.classList.remove('actives')

  }
});

all.addEventListener('click', function(){
  all.classList.add('actives');
  if(first.classList.contains('actives')){
    first.classList.remove('actives')
  }
  });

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
  <img class='card-img' width='60px' height='80px' src= ${lesson.img}>

  <div class='card-ditail'>
   <p class='title'>${lesson.title}</p>
   <p class='teachers-name'>
   ${lesson.teacher}</p>
   <p class='pdf-discription'>PDF · ${lesson.pages} pg • Audio ${lesson.duration}m</p>
   
  </div>
  <div class='download' >
    <i class="fa-solid fa-download"></i>
  </div>
  `;
     

  container.appendChild(card)
})
lucide.createIcons();
// get the last clicked lesson ID

const lasstLessonId = Number(localStorage.getItem('lastLessonId')
);

// Find that lesson 

 

// Display it in a continue learning 

 
