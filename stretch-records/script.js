"use strict";

const cardArea = document.querySelector(".cards");

// Every artist currently on the page, whatever the data's source. renderCards
// maintains this list, so the shuffle button and the form keep working no
// matter where the artists came from.
const roster = [];

// One card from one artist: the shared builder, used by the first render
// and by the form below.
function buildCard(artist) {
  const card = document.createElement("article");
  if (artist.photo) {
    const photo = document.createElement("img");
    photo.src = artist.photo;
    photo.alt = `${artist.name}, artist photo`;
    card.append(photo);
  }
  const title = document.createElement("h3");
  title.textContent = artist.name;
  const line = document.createElement("p");
  line.textContent = `${artist.genre}, ${artist.total} of music`;
  card.append(title, line);
  return card;
}

function renderCards(list) {
  for (const artist of list) {
    roster.push(artist);
    cardArea.append(buildCard(artist));
  }
}

// Shuffle: pick a random artist and feature them.
const shuffleButton = document.querySelector(".shuffle");

shuffleButton.addEventListener("click", () => {
  if (roster.length === 0) return;
  const pick = roster[Math.floor(Math.random() * roster.length)];
  document.querySelector(".featured").textContent =
    `Featured today: ${pick.name}`;
});

// The suggestion form: an empty submission does nothing, because an empty
// string is falsy.

// part of step 6 exercise 4
const form = document.querySelector(".signup");
const nameInput = document.querySelector("#artist-name");
const genreInput = document.querySelector("#artist-genre");

/*
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value;
  if (name) {
    const genre = genreInput.value || "Unsigned";
    renderCards([{ name: name, genre: genre, total: "0:00" }]);
    nameInput.value = "";
    genreInput.value = "";
  }
});
*/
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  console.log("name input:", nameInput);
  console.log("name value:", nameInput.value);
  console.log("genre input:", genreInput);
  console.log("genre value:", genreInput.value);
  const newArtist = { name: nameInput.value, genre: genreInput.value };

  const options = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newArtist),
  };
  console.log(options);
  console.log(newArtist);
  const response = await fetch("http://localhost:3000/artists", options);
  console.log(response.status);
});

//slow data source
// step 3 exercise 2

const statusBox = document.querySelector("#loading");
statusBox.textContent = "Loading artists...";
/*
fetch("artists.json")
  .then((response) => response.json())
  .then((artists) => {
    setTimeout(() => {
      renderCards(artists);
      statusBox.style.display = "none";
    }, 2000);
  })
  .catch((error) => {
    statusBox.textContent = "Could not load artists";
    console.log("Load failed this time..", error.message);
  })
  .finally(() => (statusBox.textContent = ""));
  */
// step 5 exercise 3
class MissingDataError extends Error {
  constructor(field) {
    super("Required data is missing " + field);
    this.name = "MissingDataError";
  }
}

function checkArtist(artist) {
  // commented to test step 6  exercise 4
  /*
  if (!artist.name) throw new MissingDataError("name");
  */
}

// step 4 exercise 3
async function loadArtists() {
  const response = await fetch("http://localhost:3000/artists");
  // step 4 exercise 5
  if (!response.ok) {
    throw new Error(`Failed to fetch artist json array: ${response.status}`);
  }
  // step 3 exercise 4
  /*
  console.log(response);
  console.log(response.ok);
  console.log(response.status);
  console.log(response.headers.get("Content-Type"));
   */
  // step 4 exercise 4
  /*
  console.log("Promise fulfilled:", response);
  console.log(response.ok);
  */
  return response.json();
}

// step 7 exercise 4
async function loadLabel() {
  const response = await fetch("http://localhost:3001/label");
  // step 4 exercise 5
  if (!response.ok) {
    throw new Error(`Failed to fetch label json array: ${response.status}`);
  }

  return response.json();
}

// step 7 exercise 4

async function showPage() {
  try {
    console.log("Starting both artists and label request");
    const [artists, label] = await Promise.all([loadArtists(), loadLabel()]);

    for (const artist of artists) {
      checkArtist(artist);
    }
    renderCards(artists);
    console.log("Label:", label);
  } catch (error) {
    console.log("Load failed...", error.message);
  } finally {
    statusBox.textContent = "";
  }

  // step 6 exercise 3
  /*
  throw new Error(
    "Artist home page failed while loading artist data. " + error.message,
  );
  */
}

showPage();

//----
async function showArtists() {
  loading.textContent = "Loading artists..";
  try {
    const artists = await loadArtists();

    for (const artist of artists) {
      checkArtist(artist);
    }
    renderCards(artists);
  } catch (error) {
    statusBox.textContent = "Could not load artists";
    console.log("Load failed this time..", error.message);
    //statusBox.textContent = error.message;
    console.log(error.message);
  } finally {
    statusBox.textContent = "";
  }

  // step 6 exercise 3
  /*
  throw new Error(
    "Artist home page failed while loading artist data. " + error.message,
  );
  */
}

showArtists();

/*
try {
  checkArtist({ name: "XZ", genre: "Hip-hop" });
  console.log("Artist is valid");
} catch (error) {
  console.error(error);
}*/

// step 7 exercise 3
const promise1 = new Promise((resolve) => setTimeout(resolve, 1000, "one"));
const promise2 = new Promise((resolve, reject) =>
  setTimeout(reject, 3000, "label failed"),
);
const promise3 = new Promise((resolve) => setTimeout(resolve, 7000, "three"));

// if one promise fails all three fail ie everyone must succeed
Promise.all([promise1, promise2, promise3])
  .then((val) => {
    console.log(val);
  })
  .catch((error) => {
    console.log("Promise.all failed:", error);
  });

// info about all promises nom matter passed or failed
Promise.allSettled([promise1, promise2, promise3]).then((results) => {
  results.forEach((results) => {
    console.log(results);
  });
});

// step 3 exercise 2
document.querySelector("#block-btn").addEventListener("click", () => {
  console.log("block started");
  const until = Date.now() + 5000;
  while (Date.now() < until) {
    // spin for five seconds
  }
  console.log("done");
});

// countdown
let count = 10;
const countdown = document.querySelector("#countdown");

const timer = setInterval(() => {
  console.log(count);

  countdown.textContent = count;

  if (count === 0) {
    clearInterval(timer);
    return;
  }
  count--;
}, 1000);
