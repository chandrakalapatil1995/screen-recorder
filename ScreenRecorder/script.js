let mediaRecorder;
let recordedChunks = [];

const preview = document.getElementById("preview");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const stopBtn = document.getElementById("stopBtn");
const downloadBtn = document.getElementById("downloadBtn");

startBtn.onclick = async () => {

try{

const screenStream = await navigator.mediaDevices.getDisplayMedia({
video:true,
audio:true
});

const micStream = await navigator.mediaDevices.getUserMedia({
audio:true
});

const combinedStream = new MediaStream([
...screenStream.getVideoTracks(),
...screenStream.getAudioTracks(),
...micStream.getAudioTracks()
]);

mediaRecorder = new MediaRecorder(combinedStream);

recordedChunks=[];

mediaRecorder.ondataavailable = e=>{
if(e.data.size>0){
recordedChunks.push(e.data);
}
};

mediaRecorder.onstop=()=>{

const blob = new Blob(recordedChunks,{
type:"video/webm"
});

const url = URL.createObjectURL(blob);

preview.src=url;

downloadBtn.href=url;
downloadBtn.download="screen-recording.webm";
downloadBtn.style.display="inline-block";

};

mediaRecorder.start();

startBtn.disabled=true;
pauseBtn.disabled=false;
stopBtn.disabled=false;

}catch(err){
alert(err);
}

};

pauseBtn.onclick=()=>{

mediaRecorder.pause();

pauseBtn.disabled=true;
resumeBtn.disabled=false;

};

resumeBtn.onclick=()=>{

mediaRecorder.resume();

pauseBtn.disabled=false;
resumeBtn.disabled=true;

};

stopBtn.onclick=()=>{

mediaRecorder.stop();

startBtn.disabled=false;
pauseBtn.disabled=true;
resumeBtn.disabled=true;
stopBtn.disabled=true;

};