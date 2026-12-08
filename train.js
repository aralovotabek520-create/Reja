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





















//  console.log("Jack Ma maslahatlari");
//  const list = [
//     "yaxshi talaba boling", // 0-20
//     "togri boshliq tanlang va koproq xato qiling", // 20-30
//     "uzingizga ishlatishni boshlang", // 30-40
//     "siz kuchli bolgan narsalarni qiling", // 40-50
//     "yoshlarga investitsiya qiling", //50-60
//     "endi dam oling, foydasi yoq endi", // 60
//  ];

// // CALLBACK FUNCTION
//  function maslahatBering(a, callback) {
//     if(typeof a !== "number")  callback("insert a number",null);
//     else if(a <=20) callback(null, list[0]);
//      else if(a > 20 && a <=30) callback(null, list[1]);
//     else if(a > 30 && a <=40) callback(null, list[2]);
//      else if(a > 40 && a <=50) callback(null, list[3]);
//       else if(a > 50 && a <=60) callback(null, list[4]);
//     else{
//       setInterval(function(){
//           callback(null, list[5]);

//       }, 1000);
//         callback(null, list[5]);
//     }
//  }

// console.log('passed here 0');
//  maslahatBering(
   
//    65, (err, data) => {
//     if(err) console.log('ERROR: ', err);
//     else  {
//        console.log('javob: ', data);
//     }
//  });
//  console.log('passed here 1');


// ASYNC FUNCTION

//   async function maslahatBering(a,) {
//     if(typeof a !== "number")  throw new Error("insert a number");
//     else if(a <=20)  return list[0];
//      else if(a > 20 && a <=30) return list[1];
//     else if(a > 30 && a <=40) return list[2];
//      else if(a > 40 && a <=50) return list[3];
//       else if(a > 50 && a <=60) return list[4];
//     else{
//         return  new Promise((resolve, reject) => {
//             setTimeout(() => {
//                 resolve(list[5]);
//             }, 1000);
//          });                   
//     }
//  }
 // call viathen & catch
// console.log('passed here 0');
//  maslahatBering(20).then(data => {
//  console.log('javob: ', data);
//  }).catch(err => {
//    console.log('ERROR: ', err);

//  });
//  console.log('passed here 1');


// call via async & await
// async function run() {
//  let javob = await maslahatBering(65);
//  console.log(javob);
//   javob = await maslahatBering(70);
//  console.log(javob);
//  javob = await maslahatBering(41);
//  console.log(javob);
// }
// run();


//  function maslahatBering(a, callback) {
//     if(typeof a !== "number")  callback("insert a number",null);
//     else if(a <=20) callback(null, list[0]);
//      else if(a > 20 && a <=30) callback(null, list[1]);
//     else if(a > 30 && a <=40) callback(null, list[2]);
//      else if(a > 40 && a <=50) callback(null, list[3]);
//       else if(a > 50 && a <=60) callback(null, list[4]);
//     else{
//       setTimeout(function(){
//           callback(null, list[5]);

//       }, 5000);
//         callback(null, list[5]);
//     }
//  }

// console.log('passed here 0');
//  maslahatBering(
   
   // 65, (err, data) => {
//     if(err) console.log('ERROR: ', err);
//     else  {
//        console.log('javob: ', data);
//     }
//  });
//  console.log('passed here 1');