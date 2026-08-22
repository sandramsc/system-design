"use strict";

// Lesson 1: The Client and Server Model.
// Your standalone code and written observations for this lesson live here,
// as code and comments. The site work happens in the stretch-records folder.
//
// Step 4: how many requests did the single page load make? List three by name.
// Page load made 11 requests
// Requests: johnny-cash.jpg, pinkfong.jpeg, script.js

// Step 6: which files changed when you added the sixth artist, which did not,
// and why is that separation the point?
// The file that changes was the artists.json
// The files that did not change were the index.html, and script.js
// This separation is the point because script.js and index.html contain the code and is separate from the file that contains the artists data. What this means is that new artists can be added to the array without the JavaScript that renders the data

// Step 7: paste the console error the broken artists.json produced.
// Uncaught (in promise) SyntaxError: Unexpected token ',', ..."g"
//  },
//  ,
//  {
//    "... is not valid JSON
// Error fixed, cards return

// Step 8: build one artist object, JSON.stringify() it, log the text,
// JSON.parse() it back, and log one property of the result.

const artist = {
  name: "Pinkfong",
  genre: "Children's music",
  total: "11:31",
  photo: "images/pinkfong.jpeg",
};

const artistString = JSON.stringify(artist);
console.log(artistString);

const parsedArtist = JSON.parse(artistString);
console.log(parsedArtist.genre);
//
// STRETCH, step 9: describe your page as a system. Name the client, name the
// server, and state what the request asked for and what the response carried.
