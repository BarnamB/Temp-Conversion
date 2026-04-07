const tepminput = document.getElementById("tepminput");
const celtoFehrenheit = document.getElementById("celtoFehrenheit");
const fehtoCelsius = document.getElementById("fehtoCelsius");
const result = document.getElementById("result");
let temp;


function convert(){
  if(celtoFehrenheit.checked){

  temp = Number(tepminput.value);
  temp = temp * 9/5 + 32;
  result.textContent = temp + "°F";

  }
  else if(fehtoCelsius.checked){

    temp = Number(tepminput.value);
    temp = (temp-32) * (9/5);
    result.textContent = temp + "°C";

  }
 else{
    result.textContent = "Select a unit.";
  }

 
}
