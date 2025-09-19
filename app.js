let seatPrice = 35.55;
let remainingSeats = 5;
let totalCost = 0;
let passengers = 3;

if (remainingSeats < 10) {
  seatPrice = 39.99; 
}

totalCost = passengers * seatPrice;

console.log(`Total Price: $${totalCost}`);

let score = 90;
if (score > 90){
  console.log("A")
}else if (score > 80){
  console.log("B")
}else if (score > 70){
  console.log("C")
}else{
  console.log("Fail")
}





if (score > 90) {
  console.log("Score:", score, "Grade: A");
} else if (score > 80) {
  console.log("Score:", score, "Grade: B");
} else if (score > 70) {
  console.log("Score:", score, "Grade: C");
} else {
  console.log("Score:", score, "Result: Fail");
}




let scores = [95, 82, 76, 65, 54];

 for (let i = 0; i < scores.length; i++){
   let score = scores[i];
   if (score > 90) {
    console.log(score + ": A");
  } else if (score > 80) {
    console.log(score + ": B");
  } else if (score > 70) {
    console.log(score + ": C");
  } else {
    console.log(score + ": Fail");
  }
 }