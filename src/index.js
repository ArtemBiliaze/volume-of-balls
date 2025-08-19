const volumeOfBalls = (outerDiameter, quantity, thickness) => {
  const PI = 3.14;
  let innerDiameter = outerDiameter - (thickness * 2);
  let sumOfVolume = 0;
   for(let i = 1; i <= quantity; i++) {
      sumOfVolume += (PI / 6) * innerDiameter ** 3;
      innerDiameter += thickness * 2;
   }
   return sumOfVolume.toFixed(3);
}

let volume = volumeOfBalls(0.5, 12, 0.01);
console.log(`Суммарный внутренний обьем  =  ${volume} метра кубических`);
