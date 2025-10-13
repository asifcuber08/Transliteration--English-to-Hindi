// Simple English to Hindi transliteration map
const transliterationMap = {
  // Vowels
  'aa': 'आ', 'a': 'अ',
  'ee': 'ई', 'i': 'इ',
  'oo': 'ऊ', 'u': 'उ',
  'ai': 'ऐ', 'au': 'औ',
  'e': 'ए', 'o': 'ओ',

  // Common words (priority)
  'acha': 'अच्छा', 'achaa': 'अच्छा', 'achha': 'अच्छा',
  'ache': 'अच्छे', 'achchhe': 'अच्छे',
  'dhanyavaad': 'धन्यवाद', 'shukriya': 'शुक्रिया',
  'namste': 'नमस्ते', 'swagat': 'स्वागत', 'bahut': 'बहुत',
  'hai': 'है',
  'tha': 'था', 'thi': 'थी', 'the': 'थे',
  'raha': 'रहा', 'rahe': 'रहे', 'rahi': 'रही',
  'kya': 'क्या', 'kyu': 'क्यों', 'kyun': 'क्यों',
  'main': 'मैं', 'mein': 'में', 'mujhe': 'मुझे', 'mera': 'मेरा', 'meri': 'मेरी',
  'tum': 'तुम', 'aap': 'आप', 'hum': 'हम', 'vo': 'वो', 'vah': 'वह',
  'ye': 'ये', 'yah': 'यह', 'wo': 'वो', 'woh': 'वो',
  'kaise': 'कैसे', 'kaun': 'कौन', 'kab': 'कब', 'kyon': 'क्यों', 'kyunki': 'क्योंकि',

  // Common consonant clusters
  'chch': 'च्छ', 'tth': 'त्त', 'ddh': 'द्ध', 'nn': 'न्न', 'shch': 'श्च',
  'gya': 'ग्या', 'nya': 'न्या', 'cha': 'चा', 'chya': 'च्या',
  'tya': 'त्या', 'dya': 'द्या', 'bya': 'ब्या', 'mya': 'म्या',
  'shya': 'श्या', 'hya': 'ह्या',
  'ss': 'स्स', 'll': 'ल्ल', 'rr': 'र्र',

  // Consonants + vowel combos
  'ka': 'का', 'ki': 'कि', 'kee': 'की', 'ku': 'कु', 'koo': 'कू', 'ke': 'के', 'ko': 'को',
  'kha': 'खा', 'khi': 'खि', 'khee': 'खी', 'khu': 'खु', 'khe': 'खे', 'kho': 'खो',
  'ga': 'गा', 'gi': 'गि', 'gee': 'गी', 'gu': 'गु', 'goo': 'गू', 'ge': 'गे', 'go': 'गो',
  'gha': 'घा', 'ghi': 'घि', 'ghee': 'घी', 'ghu': 'घु', 'ghe': 'घे', 'gho': 'घो',
  'cha': 'चा', 'chi': 'चि', 'chee': 'ची', 'chu': 'चु', 'che': 'चे', 'cho': 'चो',
  'chha': 'छा', 'chhi': 'छि', 'chhee': 'छी', 'chhu': 'छु', 'chhe': 'छे', 'chho': 'छो',
  'ja': 'जा', 'ji': 'जि', 'jee': 'जी', 'ju': 'जु', 'joo': 'जू', 'je': 'जे', 'jo': 'जो',
  'jha': 'झा', 'jhi': 'झि', 'jhee': 'झी', 'jhu': 'झु', 'jhe': 'झे', 'jho': 'झो',
  'ta': 'ता', 'ti': 'ति', 'tee': 'ती', 'tu': 'तु', 'too': 'तू', 'te': 'ते', 'to': 'तो',
  'tha': 'था', 'thi': 'थि', 'thee': 'थी', 'thu': 'थु', 'the': 'थे', 'tho': 'थो',
  'da': 'दा', 'di': 'दि', 'dee': 'दी', 'du': 'दु', 'doo': 'दू', 'de': 'दे', 'do': 'दो',
  'dha': 'धा', 'dhi': 'धि', 'dhee': 'धी', 'dhu': 'धु', 'dhe': 'धे', 'dho': 'धो',
  'na': 'ना', 'ni': 'नि', 'nee': 'नी', 'nu': 'नु', 'noo': 'नू', 'ne': 'ने', 'no': 'नो',
  'pa': 'पा', 'pi': 'पि', 'pee': 'पी', 'pu': 'पु', 'poo': 'पू', 'pe': 'पे', 'po': 'पो',
  'pha': 'फा', 'phi': 'फि', 'phe': 'फे', 'pho': 'फो',
  'ba': 'बा', 'bi': 'बि', 'bee': 'बी', 'bu': 'बु', 'boo': 'बू', 'be': 'बे', 'bo': 'बो',
  'bha': 'भा', 'bhi': 'भि', 'bhee': 'भी', 'bhu': 'भु', 'bho': 'भो',
  'ma': 'मा', 'mi': 'मि', 'mee': 'मी', 'mu': 'मु', 'moo': 'मू', 'me': 'मे', 'mo': 'मो',
  'ya': 'या', 'yi': 'यि', 'yu': 'यु', 'ye': 'ये', 'yo': 'यो',
  'ra': 'रा', 'ri': 'रि', 'ree': 'री', 'ru': 'रु', 'roo': 'रू', 're': 'रे', 'ro': 'रो',
  'la': 'ला', 'li': 'लि', 'lee': 'ली', 'lu': 'लु', 'loo': 'लू', 'le': 'ले', 'lo': 'लो',
  'va': 'वा', 'vi': 'वि', 'vee': 'वी', 'vu': 'वु', 'voo': 'वू', 've': 'वे', 'vo': 'वो',
  'wa': 'वा', 'wi': 'वि', 'we': 'वे', 'wo': 'वो',
  'sha': 'शा', 'shi': 'शि', 'shee': 'शी', 'shu': 'शु', 'sho': 'शो',
  'sa': 'सा', 'si': 'सि', 'see': 'सी', 'su': 'सु', 'so': 'सो',
  'ha': 'हा', 'hi': 'हि', 'hee': 'ही', 'hu': 'हु', 'ho': 'हो',

  // Single consonants
  'k': 'क', 'kh': 'ख', 'g': 'ग', 'gh': 'घ', 'ch': 'च', 'j': 'ज', 'jh': 'झ',
  't': 'त', 'th': 'थ', 'd': 'द', 'dh': 'ध', 'n': 'न',
  'p': 'प', 'ph': 'फ', 'b': 'ब', 'bh': 'भ', 'm': 'म',
  'y': 'य', 'r': 'र', 'l': 'ल', 'v': 'व', 'w': 'व', 's': 'स', 'sh': 'श', 'h': 'ह',

  // Nasal, visarga, etc.
  'ng': 'ं', 'ah': 'ः', 'ri': 'ृ'
};

export function transliterate(text) {
  if (!text) return '';

  let result = '';
  let input = text.toLowerCase();
  let i = 0;

  while (i < input.length) {
    if (input[i] === ' ' || '.,!?'.includes(input[i])) {
      result += input[i];
      i++;
      continue;
    }

    let matched = false;
    // Check longest substring first (up to 6 letters)
    for (let len = 6; len >= 1; len--) {
      const substr = input.substr(i, len);
      if (transliterationMap[substr]) {
        result += transliterationMap[substr];
        i += len;
        matched = true;
        break;
      }
    }

    if (!matched) {
      result += input[i];
      i++;
    }
  }

  return result;
}
