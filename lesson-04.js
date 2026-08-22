"use strict";

// Lesson 4: HTTP and the Fetch API.
// Recorded observations go in this file as comments. The loader and form
// work happens in stretch-records/script.js, against the server you run
// with json-server.
//
// Step 2: both status codes and the response Content-Type.
// Correct path: http://localhost:3000/artists -- 200 OK
// Incorrect path: http://localhost:3000/artists/nada -- 404 Not Found

// Step 3: ok, status, and one Access-Control-Allow header from the Network tab.
// ok -- true
// status -- 200
// Access-Control-Allow -- application/json

// Step 4: show that the Promise fulfilled anyway on the wrong path.
// see script.js line 105 - 108

// Step 5: how did the refused connection differ from the 404?
// 404 error -- this means that the  server was reachable and returned an HTTPS response, even though the requested route was not found
// Refused connection -- means the server could not be reached at all, so the fetch() rejects the Promise

// Step 6 201 response confirmed after POST
// Step 7 label.json tested/opened on port 3001
// STRETCH, step 8: the public API's endpoint address, the method, one
// parameter, the response shape you would code against, and one stated limit.
