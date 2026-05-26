let temperature = 0;

if(temperature < 0){
  console.log("It's freezing");
}
else if(temperature >= 0 && temperature <=15){
  console.log("It's cold");
}
else if(temperature > 15 && temperature <= 25){
  console.log("It's mild");
}
else if(temperature > 25){
  console.log("It's warm");
}

//swithc statement

switch (true) {
  case (temperature < 0):
    console.log("It's freezing");
    break;

  case (temperature >= 0 && temperature <= 15):
    console.log("It's cold");
    break;

  case (temperature > 15 && temperature <= 25):
    console.log("It's mild");
    break;

  case (temperature > 25):
    console.log("It's warm");
    break;
}