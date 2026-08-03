const search_movie_input = document.getElementById("search_movie");
const Options = document.getElementById("select_options");
const year_input = document.getElementById("year");
const searchBtn = document.getElementById("search");
const errorMsg = document.getElementById("error");
const showResult = document.getElementById("result");
const card = document.querySelector(".card-item");
const poster = document.querySelector(".poster");
const cardTitle = document.querySelector(".title");
const subtitle = document.querySelector(".subtitle");
const initialMessage = document.getElementById("initial_message");

searchBtn.addEventListener("click", getResult);

search_movie_input.addEventListener("keydown", (event) => {   // Add event listener for keydown event on the search input click on enter button from keyboard.
  if (event.key === "Enter") {
    searchBtn.click();
  }
});
const API_KEY = "3bf398ab";


async function getResult() {
  const movieName = search_movie_input.value.trim();
  const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${movieName}`;
  if (!movieName) {
    errorMsg.textContent = "Please enter a movie name to search.";
    return;
  }
  errorMsg.textContent = "";
  result.innerHTML = "";

  try {

    const response = await fetch(url);
    const data = await response.json();
    console.log("Fetching data from URL:", url);
    console.log("Response status:", response.status);
    console.log("Data received:", data);
    if (data.Response === "False") {
      errorMsg.textContent = data.Error || "No results found.";
      return;
    }
    initialMessage.style.display = "none";
    data.Search.forEach((movie) => {
      let card = document.createElement("article");
      const year = year_input.value.trim();
      const type = Options.value;
      if (year && !movie.Year.startsWith(year)) {
        console.log(`Skipping movie "${movie.Title}" due to year mismatch: ${movie.Year} !== ${year}`);
        return; // Skip this movie if the year doesn't match
      }
      if (type !== "All" && movie.Type !== type.toLowerCase()) {
        console.log(`Skipping movie "${movie.Title}" due to type mismatch: ${movie.Type} !== ${type}`);
        return; // Skip this movie if the type doesn't match
      }

      card.classList.add("card-item");

      card.innerHTML = `
      <img class="poster"
            src="${movie.Poster}"
            alt="${movie.Title} Poster"
            onerror="this.src='https://via.placeholder.com/380x562?text=No+Image';"
            >
          <div class="title">${movie.Title}</div>
          <div class="subtitle">${movie.Year} • ${movie.Type}</div>    
    `
      result.appendChild(card);

      card.addEventListener("click", () => {
        const movieDetailsUrl = `https://www.imdb.com/title/${movie.imdbID}/`;
        console.log("Movie details URL:", movieDetailsUrl);
        window.open(movieDetailsUrl, "_blank");
      });

    })
  } catch (error) {
    console.error("Error fetching movie data:", error);
    errorMsg.textContent = "An error occurred while fetching movie data.";
  }


}

