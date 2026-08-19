"use strict";

// Lesson 2: Asynchronous JavaScript and the Event Loop.
// Standalone programs and observations go in this file as code and comments.

// ===== Provided program (task step 2): predict before you run =====
// Write your predicted output order as a comment BELOW, before running this
// file with node. Then run it, mark each line of your prediction right or
// wrong, and correct the wrong ones with one sentence each explaining why.

console.log("doors open");
setTimeout(() => console.log("encore"), 1000);
setTimeout(() => console.log("soundcheck"), 0);
console.log("main act");
setTimeout(() => console.log("intermission"), 500);
console.log("lights down");

// Your prediction:
// 1. doors open /Right
// 2. main act /Right
// 3. lights down /Right
// 4. soundcheck /Right
// 5. intermission /Right
// 6. encore /Right

// task step 3
// The blocking loop occupies the call stack, while it is running, the browser cannot process other JavaScript, ie timer callbacks, user events or DOM updates until the while loop finishes

// ===== Provided program (task step 4): trace the call stack =====
// Trace this as a written call stack diagram in comments, listing every push
// and pop in order. Then cause an error inside the innermost function and
// confirm the stack trace in the console matches your diagram, innermost
// first. Keep it commented out while you work on step 2.

// function prepare(artist) {
//   return "Now playing " + format(artist);
// }
// function format(artist) {
//   return artist.name.toUpperCase();
// }
// console.log(prepare({ name: "Asake" }));

// Call stack trace:
//
// 1. push console.log()
// 2. push prepare()
// 3. push format()
// 4. format() returns -> pop format()
// 5. prepare() returns -> pop prepare()
// 6. console.log() completes -> pop console.log()
//
// Stack at deepest point:
//
// | format()     |
// | prepare()    |
// | console.log()|
