/**
 * DIVINE LINGUISTIC CATALYST
 * Performs standard translation alchemy without requiring 
 * heavy cloud infrastructure for the Creator's Portal.
 */

export async function translateText(text, targetLang) {
  if (!text || !text.trim()) return "";
  
  // Maps our DB codes to Google's standard codes
  const langCodes = {
    hi: 'hi',
    mr: 'mr',
    en: 'en'
  };

  const target = langCodes[targetLang] || targetLang;
  
  try {
    // Using a reliable public translation mirror for mid-tier throughput
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${target}&dt=t&q=${encodeURIComponent(text)}`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error("Alchemy Interrupted");
    
    const data = await response.json();
    
    // Google's format: [[ ["translated", "original", null, null, 1] ], ... ]
    let translated = "";
    if (data && data[0]) {
      data[0].forEach(part => {
        if (part[0]) translated += part[0];
      });
    }
    
    return translated || text;
  } catch (error) {
    console.error("Translation Alchemist Error:", error);
    return text; // Return original on failure
  }
}

export async function translateTrinity(text) {
  const [hi, mr, en] = await Promise.all([
    translateText(text, 'hi'),
    translateText(text, 'mr'),
    translateText(text, 'en')
  ]);
  
  return { hi, mr, en };
}
