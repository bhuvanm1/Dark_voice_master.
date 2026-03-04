const btn = document.querySelector('.talk')
const content = document.querySelector('.content')
//speech recognition 1,initialize the sr. 2.set event listeners to handle speech input[1result,1error].3. process the recognised speech to determine intent[NLP]

function speak(text){
    const text_speak = new SpeechSynthesisUtterance(text);//used to enable text to speech functionallity//

    text_speak.rate = 1;
    text_speak.volume = 1;
    text_speak.pitch = 1;

    window.speechSynthesis.speak(text_speak);//convert the text response into speech,[2] adjust pitch,rate,and volume.
}


function wishMe(){
    var day = new Date();
    var hour = day.getHours();

    if(hour>=0 && hour<12){
        speak("Good Morning Sir...")
    }

    else if(hour>12 && hour<17){
        speak("Good Afternoon sir...")
    }

    else{
        speak("Good Evenining sir...")
    }

}


window.addEventListener('load', ()=>{//its a software development used to handle & respond to specific events during runtime [touches,clicks]
    speak("Initializing Dark..");
    wishMe();
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition =  new SpeechRecognition();

recognition.onresult = (event)=>{
    const currentIndex = event.resultIndex;
    const transcript = event.results[currentIndex][0].transcript;
    content.textContent = transcript;
    takeCommand(transcript.toLowerCase());

}

btn.addEventListener('click', ()=>{
    content.textContent = "Listening...."
    recognition.start();
})


function takeCommand(message){
    if(message.includes('hey dark') || message.includes('hello dark') || message.includes('hi dark')|| message.includes('hi')|| message.includes('hello')){
        speak("Hello Sir, How May I Help You?");
    }
    if(message.includes('what is your name')|| message.includes('introduce yourself')){
        speak("Hello sir My name is Dark");
    }
    if(message.includes('i love you')){
        speak("i love you too");
    }
    if(message.includes('what is my name')){
        speak("Your name is Anush");
    }
    if(message.includes('what is my age')){
        speak("Your age is 20");
    }
    if(message.includes('How are you')){
        speak("I'm fine what about you");
    }

    
    if(message.includes('Good morning') || message.includes('Good afternoon') || message.includes('Good night')){
        speak("Good morning"|| "good afternoon"||"good night");
    }
    

    else if(message.includes("open google")){
        window.open("https://google.com", "_blank");
        speak("Opening Google...")
    }
   
    else if(message.includes("open youtube")){
        window.open("https://youtube.com", "_blank");
        speak("Opening Youtube...")
    }
    else if(message.includes("open Instagram")){
        window.open("https://Instagram.com", "_blank");
        speak("Opening Instagram...")
    } 
    else if(message.includes("call","_blank")){
        window.location.href="https://wa.me/", "_blank";
        speak("calling...")
    } 

    else if(message.includes('what is') || message.includes('who is')  || message.includes('what are') || message.includes('where is') ) {
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "This is what i found on internet regarding " + message;
     speak(finalText);
  
    }


    else if(message.includes('give me the information about',"_blank") || message.includes('tell me about',"_blank")) {
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "This is what i found on google regarding " + message;
        speak(finalText);
    }

    else if(message.includes('time')) {
        const time = new Date().toLocaleString(undefined, {hour: "numeric", minute: "numeric"})//used to format numbers,dates,or time as strings//
        const finalText = time;
        speak(finalText);
    }

    else if(message.includes('date')) {
        const date = new Date().toLocaleString(undefined, {month: "short", day: "numeric"})
        const finalText = date;
        speak(finalText);
    }

    else if(message.includes('calculator')) {
        window.open("https://Calculator.com", "_blank:///");
        const finalText = "Opening Calculator";
        speak(finalText);
    }
    else if(message.includes('weather')) {
        window.open("https://openweathermap.org/");
        const finalText = "Opening weather";
        speak(finalText);
    }
    else if(message.includes('play', "_blank")) {
        window.open("https://spotify.com", "_blank:///");
        const finalText = `playing on spotify`;
        speak(finalText);
    }
    

   

    else   {
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "I found some information for " + message + " on google";
        speak(finalText);
    }
    

    
}