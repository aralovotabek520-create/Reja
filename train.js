// K - TASK
// Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin.
// MASALAN: countVowels("string") return 1;

function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("string")); // 1
console.log(countVowels("Salom"));  // 2
console.log(countVowels("HELLO"));  // 2
















// //F - TASK
// //Yagona string argumentga ega findDoublers nomli function tuzing
// //Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa
// //true yokida false natija qaytarsin. MASALAN: findDoublers("hello"); natija true qaytadi. Sababi ikki marotaba takrorlangan 'll' harfi mavjud!

// function findDoublers(str) {
//   if (typeof str !== "string") {
//     return false;
//   }

//   const seen = new Set();

//   for (const char of str) {
//     if (seen.has(char)) {
//       return true;
//     }
//     seen.add(char);
//   }

//   return false;
// }

// // Tekshirish:
// console.log(findDoublers("hello")); // true ('l' takrorlangan)
// console.log(findDoublers("world")); // false (takrorlanish yo'q)
// console.log(findDoublers(""));      // false

















// //D - TASK 
// //Shunday function tuzing, u 2ta string parametr ega bolsin, hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin. MASALAN: checkContent("mitgroup", "gmtiprou") return qiladi true;

// function checkContent(str1, str2) {
//   if (str1.length !== str2.length) {
//     return false;
//   }
// const sorted1 = str1.split('').sort().join('');
//   const sorted2 = str2.split('').sort().join('');

//   return sorted1 === sorted2;
// }

// console.log(checkContent("mitgroup", "gmtiprou")); // true
// console.log(checkContent("mitgroup", "gmtiprxx")); // false















//C - TASK
// Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
// MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!


// class Shop {
//   constructor(non, lagmon, cola) {
//     this.non = non;
//     this.lagmon = lagmon;
//     this.cola = cola;
//   }

//   getTime() {
//     const now = new Date();
//     const hours = String(now.getHours()).padStart(2, "0");
//     const minutes = String(now.getMinutes()).padStart(2, "0");
//     return `${hours}:${minutes}`;
//   }

//   qoldiq() {
//     const time = this.getTime();
//     const result = `Hozir ${time}da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud!`;
//     console.log(result);
//     return result;
//   }

//   sotish(mahsulot, soni) {
//     const time = this.getTime();
//     if (this[mahsulot] >= soni) {
//       this[mahsulot] -= soni;
//       console.log(`Hozir ${time}da ${soni}ta ${mahsulot} sotildi!`);
//     } else {
//       console.log(`Hozir ${time}da yetarli ${mahsulot} mavjud emas!`);
//     }
//   }

//   qabul(mahsulot, soni) {
//     const time = this.getTime();
//     if (this[mahsulot] !== undefined) {
//       this[mahsulot] += soni;
//       console.log(`Hozir ${time}da ${soni}ta ${mahsulot} qabul qilindi!`);
//     }
//   }
// }

// const shop = new Shop(4, 5, 2);
// shop.qoldiq();
// shop.sotish("non", 3);
// shop.qabul("cola", 4);
// shop.qoldiq();

















//B - TASK
//Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin
//masalan countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.
//  function countDigits(str) {
//   if (typeof str !== "string") return 0;

//   let count = 0;
//   for (const char of str) {
//     if (char >= "0" && char <= "9") {
//       count++;
//     }
//   }
//   return count;
// }

// console.log(countDigits("ad2a54y79wet0sfgb9"));



//A - TASK
// Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashgan sonini return qilishi kerak boladi.
// MASALAN countLetter("e", "engineer") 3ni return qiladi.

// function countLetter(letter, word) {
//     let count = 0;
//     for (let i = 0; i < word.length; i++) {
//         if (word[i] === letter) {
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countLetter("e", "engineer")); 
