/**
* @param{Number} farenheit
 * @return{Number} celsius
 */
function toCelsius(farenheit) {
  return (5 / 9) * (farenheit - 32);
}

/**
 * @param{Number} farenheit
 * @return{string} description
 * */
function describeTemperature(farenheit) {
  const celsius = toCelsius(farenheit);
  if (celsius < 0) {
    return `${celsius} °C, it is very cold`;
  } else if (celsius < 20) {
    return `${celsius} °C, it is cold`;
  } else if (celsius < 30) {
    return `${celsius} °C, it is warm`;
  } else if (celsius < 40) {
    return `${celsius} °C, it is hot`;
  } else {
    return `${celsius} °C, it is very hot`;
  }
}
const weather = Number(prompt("Enter the temperature in Fahrenheit:"));
alert(`The weather in Fahrenheit is ${describeTemperature(weather)}.`);