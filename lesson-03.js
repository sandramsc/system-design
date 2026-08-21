"use strict";

// Lesson 3: Promises, async, and await.
// Standalone programs and observations go in this file as code and comments.
// The loader work happens in stretch-records/script.js.
//
// see script.js

// Step 3, the ordering puzzle: write a program mixing plain logs, a zero
// delay timer, and a settled Promise reaction. Predict the full output order
// in comments before running, then explain in one sentence why the Promise
// beat the timer.
console.log("tinki");
setTimeout(() => console.log("winki"), 0);
Promise.resolve().then(() => console.log("tibsi"));
console.log("lahlah");
//1. tinki
//2. lahlah
//3. tibsi
//4. winki
// The Promise beat the timer because the micro queue always empties first (Promise is a microtask). And microtasks are processed before timer callbacks after the call stack empties.

//
// Step 6: paste the final rethrown message that reached the top.
// Error message:
//Uncaught (in promise) Error: Artist home page failed while loading artist data. Required data is missing name
//at showArtists
