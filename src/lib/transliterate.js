// Comprehensive English to Hindi transliteration map
const transliterationMap = {
  // Vowels (Independent)
  'a': 'अ',
  'aa': 'आ',
  'aaa': 'आ',
  'i': 'इ',
  'ii': 'ई',
  'ee': 'ई',
  'u': 'उ',
  'uu': 'ऊ',
  'oo': 'ऊ',
  'ri': 'ऋ',
  'e': 'ए',
  'ai': 'ऐ',
  'ei': 'ऐ',
  'o': 'ओ',
  'au': 'औ',
  'ou': 'औ',
  'aw': 'औ',
  'am': 'अं',
  'an': 'अं',
  'ah': 'अः',

  // Common words (priority)
  'acha': 'अच्छा', 'achaa': 'अच्छा', 'achha': 'अच्छा',
  'ache': 'अच्छे', 'achchhe': 'अच्छे',
  'dhanyavaad': 'धन्यवाद', 'shukriya': 'शुक्रिया',
  'namaste': 'नमस्ते', 'swagat': 'स्वागत', 'bahut': 'बहुत',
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

  
  // Consonants with vowel combinations
  // Ka (क)
  'kaa': 'का', 'ka': 'का', 'ki': 'कि', 'kii': 'की', 'kee': 'की',
  'ku': 'कु', 'kuu': 'कू', 'koo': 'कू', 'ke': 'के', 'kai': 'कै',
  'ko': 'को', 'kau': 'कौ', 'kou': 'कौ', 'k': 'क',
  
  // Kha (ख)
  'khaa': 'खा', 'kha': 'खा', 'khi': 'खि', 'khii': 'खी', 'khee': 'खी',
  'khu': 'खु', 'khuu': 'खू', 'khoo': 'खू', 'khe': 'खे', 'khai': 'खै',
  'kho': 'खो', 'khau': 'खौ', 'kh': 'ख',
  
  // Ga (ग)
  'gaa': 'गा', 'ga': 'गा', 'gi': 'गि', 'gii': 'गी', 'gee': 'गी',
  'gu': 'गु', 'guu': 'गू', 'goo': 'गू', 'ge': 'गे', 'gai': 'गै',
  'go': 'गो', 'gau': 'गौ', 'g': 'ग',
  
  // Gha (घ)
  'ghaa': 'घा', 'gha': 'घा', 'ghi': 'घि', 'ghii': 'घी', 'ghee': 'घी',
  'ghu': 'घु', 'ghuu': 'घू', 'ghoo': 'घू', 'ghe': 'घे', 'ghai': 'घै',
  'gho': 'घो', 'ghau': 'घौ', 'gh': 'घ',
  
  // Nga (ङ)
  'ngaa': 'ङा', 'nga': 'ङा', 'ngi': 'ङि', 'nge': 'ङे', 'ngo': 'ङो', 'ng': 'ङ',
  
  // Cha (च)
  'chaa': 'चा', 'cha': 'चा', 'chi': 'चि', 'chii': 'ची', 'chee': 'ची',
  'chu': 'चु', 'chuu': 'चू', 'choo': 'चू', 'che': 'चे', 'chai': 'चै',
  'cho': 'चो', 'chau': 'चौ', 'ch': 'च',
  
  // Chha (छ)
  'chhaa': 'छा', 'chha': 'छा', 'chhi': 'छि', 'chhii': 'छी', 'chhee': 'छी',
  'chhu': 'छु', 'chhuu': 'छू', 'chhoo': 'छू', 'chhe': 'छे', 'chhai': 'छै',
  'chho': 'छो', 'chhau': 'छौ', 'chh': 'छ',
  
  // Ja (ज)
  'jaa': 'जा', 'ja': 'जा', 'ji': 'जि', 'jii': 'जी', 'jee': 'जी',
  'ju': 'जु', 'juu': 'जू', 'joo': 'जू', 'je': 'जे', 'jai': 'जै',
  'jo': 'जो', 'jau': 'जौ', 'j': 'ज',
  
  // Jha (झ)
  'jhaa': 'झा', 'jha': 'झा', 'jhi': 'झि', 'jhii': 'झी', 'jhee': 'झी',
  'jhu': 'झु', 'jhuu': 'झू', 'jhoo': 'झू', 'jhe': 'झे', 'jhai': 'झै',
  'jho': 'झो', 'jhau': 'झौ', 'jh': 'झ',
  
  // Nya (ञ)
  'nyaa': 'ञा', 'nya': 'ञा', 'nyi': 'ञि', 'nye': 'ञे', 'nyo': 'ञो', 'ny': 'ञ',
  
  // Ta (ट)
  'taa': 'टा', 'ta': 'टा', 'ti': 'टि', 'tii': 'टी', 'tee': 'टी',
  'tu': 'टु', 'tuu': 'टू', 'too': 'टू', 'te': 'टे', 'tai': 'टै',
  'to': 'टो', 'tau': 'टौ', 't': 'ट',
  
  // Tha (ठ)
  'thaa': 'ठा', 'tha': 'ठा', 'thi': 'ठि', 'thii': 'ठी', 'thee': 'ठी',
  'thu': 'ठु', 'thuu': 'ठू', 'thoo': 'ठू', 'the': 'ठे', 'thai': 'ठै',
  'tho': 'ठो', 'thau': 'ठौ', 'th': 'ठ',
  
  // Da (ड)
  'daa': 'डा', 'da': 'डा', 'di': 'डि', 'dii': 'डी', 'dee': 'डी',
  'du': 'डु', 'duu': 'डू', 'doo': 'डू', 'de': 'डे', 'dai': 'डै',
  'do': 'डो', 'dau': 'डौ', 'd': 'ड',
  
  // Dha (ढ)
  'dhaa': 'ढा', 'dha': 'ढा', 'dhi': 'ढि', 'dhii': 'ढी', 'dhee': 'ढी',
  'dhu': 'ढु', 'dhuu': 'ढू', 'dhoo': 'ढू', 'dhe': 'ढे', 'dhai': 'ढै',
  'dho': 'ढो', 'dhau': 'ढौ', 'dh': 'ढ',
  
  // Na (ण)
  'nnaa': 'णा', 'nna': 'णा', 'nni': 'णि', 'nne': 'णे', 'nno': 'णो', 'nn': 'ण',
  
  // Ta (त)
  't': 'त', 'taa': 'ता', 'ti': 'ति', 'tii': 'ती', 'tu': 'तु', 'tuu': 'तू', 
  'te': 'ते', 'tai': 'तै', 'to': 'तो', 'tau': 'तौ',
  
  // Tha (थ)
  'thaa': 'था', 'thi': 'थि', 'thii': 'थी', 'thu': 'थु', 'thuu': 'थू',
  'the': 'थे', 'thai': 'थै', 'tho': 'थो', 'thau': 'थौ',
  
  // Da (द)
  'daa': 'दा', 'di': 'दि', 'dii': 'दी', 'du': 'दु', 'duu': 'दू',
  'de': 'दे', 'dai': 'दै', 'do': 'दो', 'dau': 'दौ',
  
  // Dha (ध)
  'dhaa': 'धा', 'dhi': 'धि', 'dhii': 'धी', 'dhu': 'धु', 'dhuu': 'धू',
  'dhe': 'धे', 'dhai': 'धै', 'dho': 'धो', 'dhau': 'धौ',
  
  // Na (न)
  'naa': 'ना', 'na': 'ना', 'ni': 'नि', 'nii': 'नी', 'nee': 'नी',
  'nu': 'नु', 'nuu': 'नू', 'noo': 'नू', 'ne': 'ने', 'nai': 'नै',
  'no': 'नो', 'nau': 'नौ', 'n': 'न',
  
  // Pa (प)
  'paa': 'पा', 'pa': 'पा', 'pi': 'पि', 'pii': 'पी', 'pee': 'पी',
  'pu': 'पु', 'puu': 'पू', 'poo': 'पू', 'pe': 'पे', 'pai': 'पै',
  'po': 'पो', 'pau': 'पौ', 'p': 'प',
  
  // Pha (फ)
  'phaa': 'फा', 'pha': 'फा', 'phi': 'फि', 'phii': 'फी', 'phee': 'फी',
  'phu': 'फु', 'phuu': 'फू', 'phoo': 'फू', 'phe': 'फे', 'phai': 'फै',
  'pho': 'फो', 'phau': 'फौ', 'ph': 'फ',
  
  // Ba (ब)
  'baa': 'बा', 'ba': 'बा', 'bi': 'बि', 'bii': 'बी', 'bee': 'बी',
  'bu': 'बु', 'buu': 'बू', 'boo': 'बू', 'be': 'बे', 'bai': 'बै',
  'bo': 'बो', 'bau': 'बौ', 'b': 'ब',
  
  // Bha (भ)
  'bhaa': 'भा', 'bha': 'भा', 'bhi': 'भि', 'bhii': 'भी', 'bhee': 'भी',
  'bhu': 'भु', 'bhuu': 'भू', 'bhoo': 'भू', 'bhe': 'भे', 'bhai': 'भै',
  'bho': 'भो', 'bhau': 'भौ', 'bh': 'भ',
  
  // Ma (म)
  'maa': 'मा', 'ma': 'मा', 'mi': 'मि', 'mii': 'मी', 'mee': 'मी',
  'mu': 'मु', 'muu': 'मू', 'moo': 'मू', 'me': 'मे', 'mai': 'मै',
  'mo': 'मो', 'mau': 'मौ', 'm': 'म',
  
  // Ya (य)
  'yaa': 'या', 'ya': 'या', 'yi': 'यि', 'yii': 'यी', 'yee': 'यी',
  'yu': 'यु', 'yuu': 'यू', 'yoo': 'यू', 'ye': 'ये', 'yai': 'यै',
  'yo': 'यो', 'yau': 'यौ', 'y': 'य',
  
  // Ra (र)
  'raa': 'रा', 'ra': 'रा', 'ri': 'रि', 'rii': 'री', 'ree': 'री',
  'ru': 'रु', 'ruu': 'रू', 'roo': 'रू', 're': 'रे', 'rai': 'रै',
  'ro': 'रो', 'rau': 'रौ', 'r': 'र',
  
  // La (ल)
  'laa': 'ला', 'la': 'ला', 'li': 'लि', 'lii': 'ली', 'lee': 'ली',
  'lu': 'लु', 'luu': 'लू', 'loo': 'लू', 'le': 'ले', 'lai': 'लै',
  'lo': 'लो', 'lau': 'लौ', 'l': 'ल',
  
  // Va (व)
  'vaa': 'वा', 'va': 'वा', 'vi': 'वि', 'vii': 'वी', 'vee': 'वी',
  'vu': 'वु', 'vuu': 'वू', 'voo': 'वू', 've': 'वे', 'vai': 'वै',
  'vo': 'वो', 'vau': 'वौ', 'v': 'व',
  
  // Wa (same as Va)
  'waa': 'वा', 'wa': 'वा', 'wi': 'वि', 'wii': 'वी', 'wee': 'वी',
  'wu': 'वु', 'wuu': 'वू', 'woo': 'वू', 'we': 'वे', 'wai': 'वै',
  'wo': 'वो', 'wau': 'वौ', 'w': 'व',
  
  // Sha (श)
  'shaa': 'शा', 'sha': 'शा', 'shi': 'शि', 'shii': 'शी', 'shee': 'शी',
  'shu': 'शु', 'shuu': 'शू', 'shoo': 'शू', 'she': 'शे', 'shai': 'शै',
  'sho': 'शो', 'shau': 'शौ', 'sh': 'श',
  
  // Shha (ष)
  'shhaa': 'षा', 'shha': 'षा', 'shhi': 'षि', 'shhii': 'षी', 'shhee': 'षी',
  'shhu': 'षु', 'shhuu': 'षू', 'shhoo': 'षू', 'shhe': 'षे', 'shhai': 'षै',
  'shho': 'षो', 'shhau': 'षौ', 'shh': 'ष',
  
  // Sa (स)
  'saa': 'सा', 'sa': 'सा', 'si': 'सि', 'sii': 'सी', 'see': 'सी',
  'su': 'सु', 'suu': 'सू', 'soo': 'सू', 'se': 'से', 'sai': 'सै',
  'so': 'सो', 'sau': 'सौ', 's': 'स',
  
  // Ha (ह)
  'haa': 'हा', 'ha': 'हा', 'hi': 'हि', 'hii': 'ही', 'hee': 'ही',
  'hu': 'हु', 'huu': 'हू', 'hoo': 'हू', 'he': 'हे', 'hai': 'है',
  'ho': 'हो', 'hau': 'हौ', 'h': 'ह',
  
  // Ksha (क्ष)
  'kshaa': 'क्षा', 'ksha': 'क्षा', 'kshi': 'क्षि', 'kshee': 'क्षी',
  'kshu': 'क्षु', 'kshe': 'क्षे', 'ksho': 'क्षो', 'ksh': 'क्ष',
  
  // Tra (त्र)
  'traa': 'त्रा', 'tra': 'त्रा', 'tri': 'त्रि', 'tree': 'त्री',
  'tru': 'त्रु', 'tre': 'त्रे', 'tro': 'त्रो', 'tr': 'त्र',
  
  // Gya (ज्ञ)
  'gyaa': 'ज्ञा', 'gya': 'ज्ञा', 'gyi': 'ज्ञि', 'gyee': 'ज्ञी',
  'gyu': 'ज्ञु', 'gye': 'ज्ञे', 'gyo': 'ज्ञो', 'gy': 'ज्ञ',
  
  // Special characters and symbols
  'om': 'ॐ',
  '0': '०', '1': '१', '2': '२', '3': '३', '4': '४',
  '5': '५', '6': '६', '7': '७', '8': '८', '9': '९',
};

export function transliterate(text) {
  if (!text) return '';
  
  let result = '';
  let input = text.toLowerCase();
  let i = 0;
  
  while (i < input.length) {
    // Check for space or punctuation
    if (input[i] === ' ' || input[i] === ',' || input[i] === '.' || 
        input[i] === '!' || input[i] === '?' || input[i] === ';' || 
        input[i] === ':' || input[i] === '-' || input[i] === '(' || 
        input[i] === ')') {
      result += input[i];
      i++;
      continue;
    }
    
    // Try to match longest possible substring first (up to 5 characters)
    let matched = false;
    for (let len = 5; len >= 1; len--) {
      const substr = input.substr(i, len);
      if (transliterationMap[substr]) {
        result += transliterationMap[substr];
        i += len;
        matched = true;
        break;
      }
    }
    
    // If no match found, keep the original character
    if (!matched) {
      result += input[i];
      i++;
    }
  }
  
  return result;
}