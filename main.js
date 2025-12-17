const voiceForm = document.getElementById("form");
const voiceInput = document.getElementById("input");
const voiceSelect = document.getElementById("select");
const voiceBtn = document.getElementById("btn");


voiceForm>addEventListener("submit" , (evt) => {

    evt.preventDefault();
    const inputValue = voiceInput.value.trim();
    const selectValue = voiceSelect.value;

    const voice = new SpeechSynthesisUtterance(inputValue);

    voice.lang = selectValue;

    speechSynthesis.speak(voice)

})