"use strict";

// Lesson 1: The Client and Server Model.
// Your standalone code and written observations for this lesson live here,
// as code and comments. The site work happens in the stretch-records folder.
//
// Step 4: how many requests did the single page load make? List three by name.
// 10 requests , index.html and style.css

// Step 6: which files changed when you added the sixth artist, which did not, and why is that separation the point?
// The files that changed was the artist.json, The files that did not change were the index.html, script.js and every file under stretch-records directory, the comma in the artist.jsaon is
// the separion point as its what is used in json to separate cardss ie items

// Step 7: paste the console error the broken artists.json produced.
// Uncaught (in promise) SyntaxError: Expected ',' or ']' after array element in JSON at position 633 (line 32 column 3)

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
