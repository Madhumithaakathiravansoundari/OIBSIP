document.getElementById("convertBtn").addEventListener("click", function() {
  const tempInput = document.getElementById("temperature").value.trim();
  const unit = document.getElementById("unit").value;
  const outputUnit = document.getElementById("outputUnit").value;
  const error = document.getElementById("error");
  const result = document.getElementById("result");

  error.textContent = "";
  result.textContent = "";

  if (isNaN(tempInput) || tempInput === "") {
    error.textContent = "❌ Please enter a valid number.";
    return;
  }

  const temp = parseFloat(tempInput);
  let convertedValue = "";
  let convertedUnit = "";

  function celsiusToFahrenheit(c) { return (c * 9/5) + 32; }
  function celsiusToKelvin(c) { return c + 273.15; }
  function fahrenheitToCelsius(f) { return (f - 32) * 5/9; }
  function fahrenheitToKelvin(f) { return (f - 32) * 5/9 + 273.15; }
  function kelvinToCelsius(k) { return k - 273.15; }
  function kelvinToFahrenheit(k) { return (k - 273.15) * 9/5 + 32; }

  if (unit === outputUnit) {
    convertedValue = `${temp.toFixed(2)} °${unit.charAt(0).toUpperCase() + unit.slice(1)}`;
  } else {
    let converted;
    if (unit === "celsius") {
      if (outputUnit === "fahrenheit") converted = celsiusToFahrenheit(temp);
      else converted = celsiusToKelvin(temp);
    } else if (unit === "fahrenheit") {
      if (outputUnit === "celsius") converted = fahrenheitToCelsius(temp);
      else converted = fahrenheitToKelvin(temp);
    } else { 
      if (outputUnit === "celsius") converted = kelvinToCelsius(temp);
      else converted = kelvinToFahrenheit(temp);
    }
    convertedValue = `${converted.toFixed(2)} °${outputUnit.charAt(0).toUpperCase() + outputUnit.slice(1)}`;
  }

  result.textContent = `Converted: ${convertedValue}`;
});