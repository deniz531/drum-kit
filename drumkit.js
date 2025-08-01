const sounds = {
    kick: "https://cdn.freesound.org/previews/361/361963_1103827-lq.mp3",
    snare: "https://cdn.freesound.org/previews/270/270181_1125482-lq.mp3",
    hihat: "https://cdn.freesound.org/previews/588/588146_11532701-lq.mp3"
}



document.querySelectorAll(".drum-pad").forEach(button =>{
    button.addEventListener("click", ()=>{
        const soundName = button.dataset.sound;
        const audio = new Audio(sounds[soundName])
        audio.play()
    })
})