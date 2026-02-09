// Web Speech API 语音合成

let synth: SpeechSynthesis | null = null;

export function initSpeech(): boolean {
  if (typeof window === 'undefined') return false;
  synth = window.speechSynthesis;
  return !!synth;
}

export function speak(text: string, lang: string = 'en-US'): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!synth && typeof window !== 'undefined') {
      synth = window.speechSynthesis;
    }
    
    if (!synth) {
      reject(new Error('Speech synthesis not supported'));
      return;
    }
    
    // 取消之前的语音
    synth.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.8; // 稍慢一点，适合儿童
    utterance.pitch = 1.1; // 稍高一点，更友好
    
    utterance.onend = () => resolve();
    utterance.onerror = (e) => reject(e);
    
    synth.speak(utterance);
  });
}

export function speakWord(word: string): Promise<void> {
  return speak(word, 'en-US');
}

export function speakSentence(sentence: string): Promise<void> {
  return speak(sentence, 'en-US');
}

export function speakChinese(text: string): Promise<void> {
  return speak(text, 'zh-CN');
}

export function stopSpeaking(): void {
  if (synth) {
    synth.cancel();
  }
}