const params = new URLSearchParams(
  window.location.search
);
console.log(params)

const lessonId = Number(params.get('id'));
console.log(lessonId)

const lesson = lessons.find(item => {
  return item.id === lessonId;
});

console.log(lesson)

if(lesson){
  document.querySelector("#pdfViewer").
  src = lesson.pdf;

  document.querySelector('#myAudio').
  src = lesson.audio;
}
