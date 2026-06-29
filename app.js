// Türkçe Harf - Sayı Tablosu
const letterValues = {
    'A': 1, 'B': 2, 'C': 3, 'Ç': 3, 'D': 4, 'E': 5, 'F': 6, 'G': 7, 'Ğ': 7,
    'H': 8, 'I': 9, 'İ': 9, 'J': 1, 'K': 2, 'L': 3, 'M': 4, 'N': 5, 'O': 6,
    'Ö': 6, 'P': 7, 'Q': 8, 'R': 9, 'S': 1, 'Ş': 1, 'T': 2, 'U': 3, 'Ü': 3,
    'V': 4, 'W': 5, 'X': 6, 'Y': 7, 'Z': 8
};

// Sesli harfler (W hariç)
const vowels = ['A', 'E', 'I', 'İ', 'O', 'Ö', 'U', 'Ü'];

// Sessiz harfler
const consonants = ['B', 'C', 'Ç', 'D', 'F', 'G', 'Ğ', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'Ş', 'T', 'V', 'W', 'X', 'Y', 'Z'];

// Erk Hayvanları Tablosu
const erkAnimals = {
    1: 'ASLAN', 2: 'AYI', 3: 'ARI', 4: 'TİLKİ', 5: 'LEYLEK',
    6: 'KEDİ', 7: 'BAYKUŞ', 8: 'KUZGUN', 9: 'YILAN'
};

// Uyum Tablosu
const compatibilityTable = {
    '1-1': { status: 'BİRAZ ZOR UYUMLU', desc: '1 İN GÜÇLÜ ÖZELLİKLERİNİ TÖRPÜLER. 1 GİBİ GÜÇLÜ OLAMAZSIN, KARARSIZ OLABİLİRSİN' },
    '1-2': { status: 'ZIT', desc: '1 KENDİ BAŞINA HAREKET ETMEK İSTER, 2 BAŞKALARINA İHTİYAÇ DUYACAKTIR, İÇ ÇATIŞMA YAŞATIR' },
    '1-3': { status: 'UYUMLU', desc: '1 İN HAREKET ENERJİSİ 3 ÜN İFADE ETME YETENEĞİ İLE BİRLEŞİR' },
    '1-4': { status: 'UYUMLU', desc: '1 İN HAREKET ENERJİSİNİ 4 DİSİPLİNE EDER VE DÜZENE, SİSTEME SOKAR' },
    '1-5': { status: 'BİRAZ ZOR UYUMLU', desc: 'İKİSİNİN DE İLETİŞİMİ ÇOK İYİDİR, AMA 1 HEDEF ODAKLI 5 HAVAİ OLUR' },
    '1-6': { status: 'ZIT', desc: '6 BAĞLANMAK İSTER 1 BENCİLDİR ÇATIŞIR' },
    '1-7': { status: 'ZIT', desc: '1 DÜNYEVİ, 7 RUHSALDIR BU YÜZDEN DENGESİZLİK VERİR' },
    '1-8': { status: 'UYUMLU', desc: 'İKİSİ DE MADDE SAYISIDIR, 1 - 8\'İN MADDİ VE LİDERLİK YÖNÜNÜ PERÇİNLER' },
    '1-9': { status: 'ZIT', desc: '9 - 1 İ BAŞARIYA GÖTÜRÜR AMA ELİNDE BIRAKMAYABİLİR' },
    '2-2': { status: 'ZIT', desc: 'ANNELİK, YARDIM GİBİ KONULARI ABARTIR, ZAYIFLIK GİBİ GÖRÜNÜR' },
    '2-3': { status: 'UYUMLU', desc: '3 ÜN İLETİŞİM/SOSYAL TARAFI 2 NİN ÖNE ÇIKMASINA YARDIM EDER' },
    '2-4': { status: 'UYUMLU', desc: '2 NİN KAPSAYAN YARDIM SAĞLAYAN ENERJİSİ 4 ÜN SERT YÖNLERİNİ TÖRPÜLER' },
    '2-5': { status: 'ZIT', desc: '5 İN HAREKETLİ ENERJİSİ 2 Yİ YORAR, 2 DİNGİNLİK İSTER' },
    '2-6': { status: 'UYUMLU', desc: 'İKİSİ DE SEVGİYİ VE YUVAYI, KAPSAYICILIĞI DESTEKLER' },
    '2-7': { status: 'ZIT', desc: '2 PAYLAŞIMCI DIŞA DÖNÜK, 7 YALNIZLIKTAN HOŞLANIR' },
    '2-8': { status: 'ZIT', desc: '8 DAHA SOMUT VE MADDECİ TARAFTAYKEN 2 DUYGUSALLIKLA BAKAR' },
    '2-9': { status: 'UYUMLU', desc: 'SEZGİSELLİĞİ ARTTIRIR ÇÜNKÜ İKİSİ DE RUHSALDIR' },
    '3-3': { status: 'ZIT', desc: '2 TANE 3 GERÇEKLİĞİ ORTADAN KALDIRABİLİR, HAYALDE YAŞAYABİLİR' },
    '3-4': { status: 'ZIT', desc: '3 HAREKETLİ, 4 DURAĞAN BİR ENERJİDİR' },
    '3-5': { status: 'UYUMLU', desc: 'HER İKİSİ DE SOSYALDİR' },
    '3-6': { status: 'UYUMLU', desc: '3 VE 6 UYUMLUDUR, YARATICI ENERJİ' },
    '3-7': { status: 'ZIT', desc: '3 DIŞA DÖNÜK, 7 İÇE DÖNÜKTÜR' },
    '3-8': { status: 'UYUMLU', desc: '3 ÜN YARATICILIĞI 8 İN GÜCÜYLE BİRLEŞİR' },
    '3-9': { status: 'UYUMLU', desc: 'HER İKİSİ DE YARATICI VE İFADE EDİCİDİR' },
    '4-4': { status: 'ZIT', desc: 'ÇOK FAZLA DİSİPLİN VE KATILIK' },
    '4-5': { status: 'ZIT', desc: '4 SABİT, 5 DEĞİŞKEN' },
    '4-6': { status: 'UYUMLU', desc: '4 VE 6 AİLE VE SORUMLULUKTA UYUMLU' },
    '4-7': { status: 'UYUMLU', desc: '4 ÜN SAĞLAMLIK İSTEYEN, YAVAŞ HALİ 7 YE ALAN AÇAR' },
    '4-8': { status: 'UYUMLU', desc: 'İKİSİ DE MADDE VE BAŞARI ODAKLI' },
    '4-9': { status: 'ZIT', desc: '4 MADDECİ, 9 RUHSAL' },
    '5-5': { status: 'ZIT', desc: 'ÇOK FAZLA DEĞİŞKENLİK, İSTİKRARSIZLIK' },
    '5-6': { status: 'ZIT', desc: '5 ÖZGÜRLÜK İSTER, 6 BAĞLANMAK İSTER' },
    '5-7': { status: 'UYUMLU', desc: 'HER İKİSİ DE ARAŞTIRMACI' },
    '5-8': { status: 'UYUMLU', desc: '5 İN ENERJİSİ 8 İN GÜCÜYLE BİRLEŞİR' },
    '5-9': { status: 'UYUMLU', desc: 'HER İKİSİ DE ÖZGÜRLÜK VE EVRENSEL SEVGİ' },
    '6-6': { status: 'ZIT', desc: 'ÇOK FAZLA SORUMLULUK VE FEDAKARLIK' },
    '6-7': { status: 'ZIT', desc: '6 AİLE ODAKLI, 7 YALNIZLIK İSTER' },
    '6-8': { status: 'UYUMLU', desc: '6 VE 8 SORUMLULUK VE BAŞARIDE UYUMLU' },
    '6-9': { status: 'UYUMLU', desc: 'HER İKİSİ DE SEVGİ VE HİZMET ODAKLI' },
    '7-7': { status: 'ZIT', desc: 'ÇOK FAZLA İÇE DÖNÜKLÜK' },
    '7-8': { status: 'ZIT', desc: '7 RUHSAL, 8 MADDİ' },
    '7-9': { status: 'UYUMLU', desc: 'HER İKİSİ DE RUHSAL DERİNLİK' },
    '8-8': { status: 'ZIT', desc: 'ÇOK FAZLA GÜÇ VE KONTROL' },
    '8-9': { status: 'ZIT', desc: '8 BİRİKTİRİR, 9 DAĞITIR' },
    '9-9': { status: 'ZIT', desc: 'ÇOK FAZLA İDEALİZM' }
};

// Karakter Açıklamaları
const characterDescriptions = {
    0: 'HER RAKAMA İLAHİ BİR MİSYON KATAR. MANEVİYATLA MUTLAKA BAĞ KURMAK ZORUNDADIR.',
    1: 'Liderliği, kendi ayakları üzerinde durmayı, insiyatif almayı, kendi gücünü bilmeyi öğrenmelidir. BİREYSEL / BİREY OLMA, BAĞIMSIZLIK, BAŞARI HIRSI.',
    2: 'Uyum sağlama, başkalarını gözetme koruma, doğru duygusal bağ kurmayı öğrenmeli. BİRLİK İÇİN DE VAR OLMAYI ÖĞRENMELİ.',
    3: 'İnsanlarla iletişim kurmalı, duygularını ifade etmelidir. KENDİNİ SANATSAL OLARAK İFADE ETMELİDİR. Yaratıcılık, iletişim, yaşam sevinci.',
    4: 'Sistemi, hizmeti, sabrı, yapı kurmayı, sorumluluk almayı öğrenmeli. Maddi veya manevi bir şey inşa etmek zorunda.',
    5: 'Zihninden kalbine inmesi gerekir. Özgürlük, değişim, icat, yeteneklidir. Odaklanmayı, disiplinli olmayı öğrenmeli.',
    6: 'Sevgiyi, uyumu, dengeyi, sorumluluğu, şefkat ve anlayışın güzelliğini çevresine yaymayı öğrenmelidir. HİZMETLE YÜCELMELİ.',
    7: 'Ruhsallıkla başlar, evrenle en güçlü titreşen rakamdır. Analiz, sezgi, bilgide derinlik. KENDİNİ BİL, HAKİKATİ DERİNLİKTE ARA.',
    8: 'Çok güçlü olduğunu düşünürler. BİLGİSİNİ VE PARASINI KOLLEKTİFİN HİZMETİNE KULLANMALIDIR. İŞ ADAMI SAYISIDIR.',
    9: 'Ruhsallığa kanal olmayı temsil eder. Merhamet, idealizm, sevgi, şefkat, insanlığa hizmet. BEN BİLİNCİNDEN BİZ BİLİNCİNE GEÇMELİDİR.',
    11: 'Aydınlanma, sezgi, öncülük etmek, düzen değişikliği, ışık işçiliği, tabuları yıkma.',
    22: 'Vizyoner, somut başarı, ustalık, sistem kuran.',
    33: 'Koşulsuz sevgi, hizmet, alçakgönüllülük, yaradan bilinci.'
};

// Ruhun Olgunluk Açıklamaları
const soulDescriptions = {
    1: 'BİREY OLMAK, BAĞIMSIZ OLMAK, BAŞARILI, LİDER OLMAK. NEGATİFTEYSEN SENİ EZEN BİR HAYAT VERİR.',
    2: 'UYUM, DUYARLILIK, İLERLETECEK ORTAKLIKLAR, İŞBİRLİĞİ. NEGATİFSEN UYUMSUZ KİŞİLER ALANINA GİRER.',
    3: 'KENDİNİ İFADE ETMEK, NEŞE, İLETİŞİM. NEGATİFTEYSEN NEŞEN GİDER.',
    4: 'GÜVENDE OLMAK, SİSTEMLİ OLMAK, EMEK VERMEK. NEGATİFSEN GÜVENDE HİSSETMEZSİN.',
    5: 'DEĞİŞİM, ÖZGÜRLÜK. NEGATİFSE OLUMSUZ DEĞİŞİMLER YAŞARSIN.',
    6: 'AİLE, SORUMLULUKLAR. NEGATİFSE AİLE İLE SINANIR. BAĞ KESME ÇALIŞMALARI YAPILMALIDIR.',
    7: 'RUHSAL DERİNLİĞE GEÇMELİDİR, BİLGELEŞMEK. NEGATİFSE DEPRESYON GELİR.',
    8: 'PARA, BAŞARI, DOĞRU KARARLAR. NEGATİFSE PARAYLA SINANIRSIN.',
    9: 'İNSANLIĞA HİZMET, EVRENSEL SEVGİ. NEGATİFSE İNSANLIKLA SINANIR.',
    11: 'CİDDİ BİR KONTRATTIR. GEÇMİŞ YAŞAMLARDAKİ BÜTÜN HESAPLAŞMALAR TEPENİZE ÇÖKER. RUHSALLIKLA İLGİLİ BİLGİLER ÖĞRENİP ANLAMASI İYİ GELİR.',
    22: 'GEÇMİŞ YAŞAMDA KAPATAMADIĞINIZ HAYALLER BU YAŞAMDA KARŞINIZA ÇIKAR GERÇEKLEŞTİRMENİZ İÇİN.',
    33: 'ŞİFACILIK SÖZLEŞMESİ VARDIR. HİÇ BİRİNİ YAPMAZSA KENDİSİNE ŞİFA ARAYACAK DURUMA GELİR.'
};

// Yıl Döngüsü Açıklamaları
const yearDescriptions = {
    1: 'YENİ BAŞLANGIÇLAR YILI. Yeni projeler başlatmak, bağımsızlık ve liderlik zamanı.',
    2: 'İŞBİRLİĞİ VE SABIR YILI. Ortaklıklar, ilişkiler ve sabır gerektiren dönem.',
    3: 'YARATICILIK VE İFADE YILI. Sosyal aktiviteler, iletişim ve kendini ifade etme zamanı.',
    4: 'ÇALIŞMA VE İNŞA YILI. Temel atma, disiplin ve sıkı çalışma dönemi.',
    5: 'DEĞİŞİM VE ÖZGÜRLÜK YILI. Seyahat, macera ve beklenmedik değişimler.',
    6: 'AİLE VE SORUMLULUK YILI. Ev, aile ve sorumluluklar ön planda.',
    7: 'İÇ YOLCULUK YILI. Ruhsal gelişim, analiz ve dinlenme zamanı.',
    8: 'BAŞARI VE BEREKET YILI. Kariyer, para ve maddi başarı dönemi.',
    9: 'TAMAMLAMA VE BİTİRİŞ YILI. Eski döngüleri kapatma, affetme ve bırakma zamanı.'
};

// Sayı indirgeme fonksiyonu (11, 22, 33 korunur)
function reduceNumber(num) {
    if (num === 11 || num === 22 || num === 33) return num;
    if (num === 0) return 0;
    return ((num - 1) % 9) + 1;
}

// Sayı indirgeme (master number olmadan)
function reduceNumberSimple(num) {
    if (num === 0) return 0;
    return ((num - 1) % 9) + 1;
}

// İsimden sayı hesaplama
function calculateNameValue(name) {
    let sum = 0;
    const upperName = name.toUpperCase().replace(/\s/g, '');
    for (let char of upperName) {
        if (letterValues[char]) {
            sum += letterValues[char];
        }
    }
    return sum;
}

// Sesli harfleri ayıkla
function extractVowels(name) {
    const upperName = name.toUpperCase().replace(/\s/g, '');
    let result = '';
    for (let char of upperName) {
        if (vowels.includes(char)) {
            result += char;
        }
    }
    return result;
}

// Sessiz harfleri ayıkla
function extractConsonants(name) {
    const upperName = name.toUpperCase().replace(/\s/g, '');
    let result = '';
    for (let char of upperName) {
        if (consonants.includes(char)) {
            result += char;
        }
    }
    return result;
}

// Harflerden sayı hesapla
function calculateLettersValue(letters) {
    let sum = 0;
    for (let char of letters) {
        if (letterValues[char]) {
            sum += letterValues[char];
        }
    }
    return sum;
}

// İsmi parçalara ayır
function splitName(fullName) {
    const parts = fullName.trim().split(/\s+/);
    if (parts.length >= 2) {
        return {
            firstName: parts[0],
            lastName: parts.slice(1).join(' ')
        };
    }
    return { firstName: fullName, lastName: '' };
}

// Uyum durumunu bul
function getCompatibility(num1, num2) {
    const key1 = `${Math.min(num1, num2)}-${Math.max(num1, num2)}`;
    const key2 = `${num1}-${num2}`;
    return compatibilityTable[key1] || compatibilityTable[key2] || { status: 'BİLİNMİYOR', desc: '' };
}

// Zirve yıllarını hesapla
function calculatePeaks(day, month, year) {
    const daySum = Math.floor(day / 10) + (day % 10);
    const monthSum = Math.floor(month / 10) + (month % 10);
    const yearDigits = year.toString().split('').map(Number);
    const yearSum = yearDigits.reduce((a, b) => a + b, 0);
    
    const totalSum = daySum + monthSum + yearSum;
    const reducedTotal = reduceNumber(totalSum);
    
    const firstPeakAge = 36 - (reducedTotal <= 9 ? reducedTotal : reduceNumberSimple(reducedTotal));
    
    const peaks = [
        {
            label: '1. Zirve',
            age: firstPeakAge,
            year: year + firstPeakAge,
            topic: reduceNumber(daySum + monthSum),
            desc: 'İyi ya da kötü uyanış döngüsüdür'
        },
        {
            label: '2. Zirve',
            age: firstPeakAge + 9,
            year: year + firstPeakAge + 9,
            topic: reduceNumber(daySum + yearSum),
            desc: 'Zorunluluklar dönemi'
        },
        {
            label: '3. Zirve',
            age: firstPeakAge + 18,
            year: year + firstPeakAge + 18,
            topic: reduceNumber(reduceNumber(daySum + monthSum) + reduceNumber(daySum + yearSum)),
            desc: 'En çok yaratım yapabileceğimiz döngü'
        },
        {
            label: '4. Zirve',
            age: firstPeakAge + 27,
            year: year + firstPeakAge + 27,
            topic: reduceNumber(monthSum + yearSum),
            desc: 'Ektiğimiz tohumların cevabı'
        }
    ];
    
    return peaks;
}

// Bu yılın döngüsünü hesapla
function calculateCurrentYearCycle(day, month, currentYear) {
    const sum = day + month + currentYear;
    return reduceNumberSimple(sum);
}

// Ana hesaplama fonksiyonu
function calculate() {
    const fullName = document.getElementById('fullName').value.trim();
    const day = parseInt(document.getElementById('day').value) || 0;
    const month = parseInt(document.getElementById('month').value) || 0;
    const year = parseInt(document.getElementById('year').value) || 0;
    
    if (!fullName || !day || !month || !year) {
        alert('Lütfen tüm alanları doldurun!');
        return;
    }
    
    // İsim analizi
    const nameParts = splitName(fullName);
    const firstNameSum = calculateNameValue(nameParts.firstName);
    const lastNameSum = calculateNameValue(nameParts.lastName);
    const totalNameSum = firstNameSum + lastNameSum;
    const totalNameReduced = reduceNumber(totalNameSum);
    
    // Sesli/Sessiz harfler
    const vowelLetters = extractVowels(fullName);
    const consonantLetters = extractConsonants(fullName);
    const vowelSum = calculateLettersValue(vowelLetters);
    const consonantSum = calculateLettersValue(consonantLetters);
    const vowelReduced = reduceNumberSimple(vowelSum);
    const consonantReduced = reduceNumberSimple(consonantSum);
    
    // Doğum tarihi analizi
    const dayDigits = [Math.floor(day / 10), day % 10];
    const monthDigits = [Math.floor(month / 10), month % 10];
    const yearDigits = year.toString().split('').map(Number);
    const birthSum = dayDigits[0] + dayDigits[1] + monthDigits[0] + monthDigits[1] + yearDigits.reduce((a, b) => a + b, 0);
    const characterNum = reduceNumber(birthSum);
    
    // Ruhun olgunluk sayısı
    const soulSum = totalNameReduced + characterNum;
    const soulNum = reduceNumber(soulSum);
    
    // Erk hayvanları
    const erkNum = characterNum <= 9 ? characterNum : reduceNumberSimple(characterNum);
    const targetNum = soulNum <= 9 ? soulNum : reduceNumberSimple(soulNum);
    
    // Uyum
    const compat = getCompatibility(totalNameReduced, characterNum);
    
    // Zirveler
    const peaks = calculatePeaks(day, month, year);
    
    // Bu yıl
    const currentYearNum = calculateCurrentYearCycle(day, month, 2026);
    
    // Sonuçları göster
    document.getElementById('firstName').textContent = nameParts.firstName.toUpperCase();
    document.getElementById('firstNameNum').textContent = reduceNumber(firstNameSum);
    document.getElementById('lastName').textContent = nameParts.lastName.toUpperCase();
    document.getElementById('lastNameNum').textContent = reduceNumber(lastNameSum);
    document.getElementById('totalNameSum').textContent = totalNameSum;
    document.getElementById('totalNameReduced').textContent = totalNameReduced;
    
    document.getElementById('vowels').textContent = vowelLetters;
    document.getElementById('vowelsNum').textContent = vowelReduced;
    document.getElementById('consonants').textContent = consonantLetters;
    document.getElementById('consonantsNum').textContent = consonantReduced;
    document.getElementById('maddeNum').textContent = vowelReduced;
    document.getElementById('maddeDetail').textContent = 'Madde dünyasında kendini ifade ediş';
    document.getElementById('manaNum').textContent = consonantReduced;
    document.getElementById('manaDetail').textContent = 'Mana dünyasında kendini ifade ediş';
    
    document.getElementById('birthDate').textContent = `${day.toString().padStart(2, '0')}/${month.toString().padStart(2, '0')}/${year}`;
    document.getElementById('birthDateSum').textContent = birthSum;
    document.getElementById('characterNum').textContent = characterNum;
    document.getElementById('characterDesc').textContent = characterDescriptions[characterNum] || '';
    
    document.getElementById('soulNum').textContent = soulNum;
    document.getElementById('soulDesc').textContent = soulDescriptions[soulNum] || '';
    
    document.getElementById('erkAnimal').textContent = erkAnimals[erkNum] || '';
    document.getElementById('erkNum').textContent = erkNum;
    document.getElementById('targetAnimal').textContent = erkAnimals[targetNum] || '';
    document.getElementById('targetNum').textContent = targetNum;
    
    document.getElementById('soulCompat').textContent = totalNameReduced;
    document.getElementById('bodyCompat').textContent = characterNum;
    document.getElementById('compatStatus').textContent = compat.status;
    document.getElementById('compatDesc').textContent = compat.desc;
    
    // Zirveler
    const peaksGrid = document.getElementById('peaksGrid');
    peaksGrid.innerHTML = peaks.map(peak => `
        <div class="peak-item">
            <div class="peak-num">${peak.topic}</div>
            <div class="peak-info">
                <span class="peak-label">${peak.label} (${peak.age} yaş)</span>
                <span class="peak-year">${peak.year}</span>
            </div>
            <div class="peak-topic">${peak.topic}. Konu</div>
        </div>
    `).join('');
    
    document.getElementById('currentYearNum').textContent = currentYearNum;
    document.getElementById('currentYearDesc').textContent = yearDescriptions[currentYearNum] || '';
    
    // Sonuçları göster
    document.getElementById('results').classList.remove('hidden');
    
    // Sonuçlara scroll
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

// Event listeners
document.getElementById('calculateBtn').addEventListener('click', calculate);

// Enter tuşu ile hesaplama
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            calculate();
        }
    });
});

// Türkçe karakterleri büyük harfe çevir
document.getElementById('fullName').addEventListener('input', (e) => {
    const start = e.target.selectionStart;
    const end = e.target.selectionEnd;
    e.target.value = e.target.value.toUpperCase()
        .replace(/I/g, 'I')
        .replace(/İ/g, 'İ');
    e.target.setSelectionRange(start, end);
});

// Service Worker kaydı
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker kayıtlı'))
            .catch(err => console.log('Service Worker hatası:', err));
    });
}