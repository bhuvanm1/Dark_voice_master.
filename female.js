// Check if the Speech Synthesis API is supported
if ('speechSynthesis' in window) {
    const synth = window.speechSynthesis;

    // Function to retrieve available voices
    function getVoices() {
        return new Promise(resolve => {
            let voices = synth.getVoices();
            if (voices.length) {
                resolve(voices);
                return;
            }

            // Ensure voices are loaded asynchronously
            synth.onvoiceschanged = () => {
                voices = synth.getVoices();
                resolve(voices);
            };
        });
    }

    // Function to select a female voice
    async function getFemaleVoice() {
        const voices = await getVoices();
        // Filter voices that might be female
        const femaleVoice = voices.find(voice =>
            voice.name.toLowerCase().includes('female') ||
            voice.name.toLowerCase().includes('zira') ||  // Windows-specific
            voice.name.toLowerCase().includes('google') && voice.lang.startsWith('en')
        );

        return femaleVoice || voices[0]; // Default to the first voice if none found
    }

    // Function to speak text with a female voice
    async function speak(text) {
        const femaleVoice = await getFemaleVoice();
        if (!femaleVoice) {
            console.warn('No suitable female voice found. Using default voice.');
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = femaleVoice; // Assign the selected female voice
        utterance.rate = 1;            // Normal speaking rate
        utterance.pitch = 1.2;         // Higher pitch for a feminine tone
        synth.speak(utterance);
    }

    // Add event listener to the Speak button
    document.getElementById('speakButton').addEventListener('click', () => {
        speak("Hello! I am your female voice assistant. How can I help you today?");
    });
} else {
    console.error('Speech Synthesis API is not supported in this browser.');
}
