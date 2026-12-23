function youtubeId(url){if(!url)return null;var m=url.match(/(?:youtu\.be\/|v=|live\/|shorts\/|embed\/)([\w-]{6,})/);return m?m[1]:null}
document.addEventListener("DOMContentLoaded",function(){
  var box=document.querySelector("[data-video]");if(!box)return;
  var id=youtubeId((window.VIDEOS||{})[box.dataset.video]);
  if(id){box.innerHTML='<iframe src="https://www.youtube.com/embed/'+id+'" title="Vídeo do propósito" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';}
});
