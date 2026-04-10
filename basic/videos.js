const str = `<ul>
  <li data-time="5:17">Flexbox Video</li>
  <li data-time="8:22">Flexbox Video</li>
  <li data-time="3:34">Redux Video</li>
  <li data-time="5:23">Flexbox Video</li>
  <li data-time="7:12">Flexbox Video</li>
  <li data-time="7:24">Redux Video</li>
  <li data-time="6:46">Flexbox Video</li>
  <li data-time="4:45">Flexbox Video</li>
  <li data-time="4:40">Flexbox Video</li>
  <li data-time="7:58">Redux Video</li>
  <li data-time="11:51">Flexbox Video</li>
  <li data-time="9:13">Flexbox Video</li>
  <li data-time="5:50">Flexbox Video</li>
  <li data-time="5:52">Redux Video</li>
  <li data-time="5:49">Flexbox Video</li>
  <li data-time="8:57">Flexbox Video</li>
  <li data-time="11:29">Flexbox Video</li>
  <li data-time="3:07">Flexbox Video</li>
  <li data-time="5:59">Redux Video</li>
  <li data-time="3:31">Flexbox Video</li>
</ul>`;

// TODO: Necesito una funcion que sume en segundos el tiempo total de los videos de Flexbox
// Tip: Obtener un array objetos, que cada elemento sea un video
// Tip: Puedo utilizar split para separar el string en partes, y luego map para transformar cada parte en un objeto 
// Tip2: Usar el map para transformar cada elemento del array en un objeto

//console.log(str.split("\n"));
let strVideos = str.split("\n");

let videos = strVideos
.filter(vid=> vid.includes("data-time"))
.map(vid => {
let time = vid.split('data-time="')[1].split('"')[0];
let type = vid.split(">")[1].split("<")[0];

  return ({
    time,type

  })
})
console.log(videos);

let total = videos.map(video=> {
  let minutos = Number(video.time.split(":")[0]);
  let segundos = Number(video.time.split(":")[1]);
  //  let [minutos, segundos] = video.time.split(":");
  let timeSegundos = minutos * 60 + segundos; //could devolver esto en vez the time solo
  return{
    ...video,
    timeSegundos
  }
})
.filter(video => video.type === "Flexbox Video")
.reduce((acc, video)=> acc + video.timeSegundos, 0);
console.log(total);