# Lesson 5: The System Audit

<!--
After stopping json-server while the page was open and reloading it, the visitor saw "This site can’t be reached" -- instead of the expected data. In the Network tab, the request to the server showed Status: Failed. This demonstrates that json-server was a single point of failure, because the application could not retrieve its data when the server was unavailable.
-->

## Latency

<!--
With the connection throttled to a slow preset, the page took 573 ms to load. The Network tab showed Status 200 and Type: document. The artist cards appeared progressively in blocks rather than all at once while the page was loading. The delay caused by the slower network connection is latency.
-->

## Caching

<!--
With the connection restored, I compared two reloads with the cache disabled and enabled. With the cache disabled, the artist cards and images had to load again, and the images appeared progressively in horizontal layers, becoming clearer as the pixels loaded. With the cache enabled, the previously loaded resources were reused, so the images loaded more quickly and did not show the same progressive pixelation. The Network tab showed load time for enabled cache at load 1.41s and disabled cache load took 1.6 minutes. This demonstrates caching, where previously downloaded resources can be reused instead of being downloaded again.
-->

## The layers

<!--
Presentation layer: The presentation layer is everything the visitor sees and interacts with. This includes the artist cards appearing on the page, the loading and status messages, the shuffle button, the artist suggestion form, and the images and text displayed for each artist. It presents the information and collects input from the visitor.

Application layer: The application layer is the middle layer where rules and decisions would normally happen. In this system, that layer is nearly empty. The page can collect an artist's name and genre and send them on, but there is little or no real validation or business decision-making. Lesson 4 demonstrated this when json-server accepted what the form sent, including empty names. So there is very little in the system deciding what is valid, what is allowed, or what should happen next.

Data layer: The data layer is the stored artist information in artists.json, accessed through json-server. This is the information that exists independently of the current page or visitor session. The artist names, genres, images and other stored facts belong to this layer.

Overall: The system therefore moves from what the visitor sees and interacts with, through a nearly empty middle layer, to the stored artist data. The audit shows that the presentation and data layers are real, while the application layer currently contains very few rules or decisions.
-->

## One request's full journey

<!--
I loaded the page through the browser address, which caused a request for the artist data. In the Network tab, the request to the json-server endpoint showed a successful 200 response. The server's terminal output confirmed that json-server received the request and returned the artist data. The browser then received that response, and the artist data was rendered as cards on the page, including the artist information (genre and total) and images. This traces the request from the page address, through the server and stored data, to the final rendered artist homepage.

-Request URL: http://localhost:3000/artists
-Method: GET
-Status: 200
-Response/Preview: the artist data returned
-Server terminal: the corresponding request logged by json-server
-Page: the resulting artist homepage
-->

## STRETCH: what a real system would need that json-server skipped
