"use strict";

// 1. Basic try...catch
try {
  let result = 10 / 0;
  console.log(result);
} catch (error) {
  console.log("Something went wrong:", error.message);
}

// 2. Error with undefined variable
try {
  console.log(myVariable); // ❌ not defined
} catch (error) {
  console.log("Error caught:", error.message);
}

// 3. JSON parsing example
let jsonData = '{"name":"Alice", "age":25}';

try {
  let user = JSON.parse(jsonData);
  console.log("User name:", user.name);
} catch (error) {
  console.log("Invalid JSON:", error.message);
}

// 4. Manual error throwing
try {
  let age = 15;

  if (age < 18) {
    throw new Error("You must be 18 or older");
  }

  console.log("Access granted");
} catch (error) {
  console.log("Custom error:", error.message);
}

// 5. finally block (always runs)
try {
  console.log("Trying something...");
} catch (error) {
  console.log("Error happened");
} finally {
  console.log("This always runs");
}

//What this shows
//try → code that might fail
//catch → handles the error
//error.message → shows error details
//throw → create your own error
//finally → always runs (success or fail)
