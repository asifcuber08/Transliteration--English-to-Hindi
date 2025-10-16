'use client';

export default function HindiKeyboard({ onKeyPress, onBackspace, onSpace }) {
  const hindiKeys = [
    // Row 1 - Vowels
    ['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ', 'ए', 'ऐ', 'ओ', 'औ', 'अं', 'अः'],
    // Row 2 - Consonants (Ka to Cha)
    ['क', 'ख', 'ग', 'घ', 'ङ', 'च', 'छ', 'ज', 'झ', 'ञ'],
    // Row 3 - Consonants (Ta to Tha)
    ['ट', 'ठ', 'ड', 'ढ', 'ण', 'त', 'थ', 'द', 'ध', 'न'],
    // Row 4 - Consonants (Pa to Ha)
    ['प', 'फ', 'ब', 'भ', 'म', 'य', 'र', 'ल', 'व'],
    // Row 5 - Consonants (Sha to Ksha) and Matras
    ['श', 'ष', 'स', 'ह', 'क्ष', 'त्र', 'ज्ञ', 'ा', 'ि', 'ी', 'ु', 'ू', 'े', 'ै', 'ो', 'ौ'],
    // Row 6 - Numbers and special
    ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९', 'ॐ', '।', '॥'],
  ];

  return (
    <div className="bg-gray-100 rounded-lg p-4 mt-4">
      <div className="mb-3 flex justify-between items-center">
        <h3 className="text-sm font-semibold text-gray-700">Hindi Keyboard</h3>
        <div className="flex gap-2">
          <button
            onClick={onSpace}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium px-6 py-2 rounded transition duration-150"
          >
            Space
          </button>
          <button
            onClick={onBackspace}
            className="bg-red-500 hover:bg-red-600 text-white font-medium px-4 py-2 rounded transition duration-150"
          >
            ⌫ Delete
          </button>
        </div>
      </div>
      
      <div className="space-y-2">
        {hindiKeys.map((row, rowIndex) => (
          <div key={rowIndex} className="flex flex-wrap gap-1 justify-center">
            {row.map((key, keyIndex) => (
              <button
                key={keyIndex}
                onClick={() => onKeyPress(key)}
                className="bg-white hover:bg-indigo-100 border border-gray-300 text-gray-800 font-semibold px-3 py-2 rounded shadow-sm transition duration-150 hover:scale-105"
                style={{ 
                  fontFamily: 'Noto Sans Devanagari, sans-serif',
                  minWidth: key.length > 1 ? '45px' : '38px',
                  fontSize: '16px'
                }}
              >
                {key}
              </button>
            ))}
          </div>
        ))}
      </div>
      
      <div className="mt-3 text-xs text-gray-600 text-center">
        Click on characters to type in Hindi
      </div>
    </div>
  );
}