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
const currentPage = document.getElementById("current_page");
const totalPages = document.getElementById("total_pages");
const pages = document.querySelector(".pages");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

searchBtn.addEventListener("click", () => {
  currentPage.textContent = 1; // Reset current page to 1 on new search
  getResult(1);
});

search_movie_input.addEventListener("keydown", (event) => {   // Add event listener for keydown event on the search input click on enter button from keyboard.
  if (event.key === "Enter") {
    searchBtn.click();
  }
});
const API_KEY = "3bf398ab";


async function getResult(page = 1) {
  const movieName = search_movie_input.value.trim();
  const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${movieName}&page=${page}`;
  if (!movieName) {
    errorMsg.textContent = "Please enter a movie name to search.";
    return;
  }
  errorMsg.textContent = "";
  result.innerHTML = "";

  try {

    const response = await fetch(url);
    const data = await response.json();
    console.log("output of data", data);
    console.log(url);
    if (data.Response === "False") {
      errorMsg.textContent = data.Error || "No results found.";
      return;
    }
    initialMessage.style.display = "none";
    console.log("total results", data.totalResults);
    totalPages.textContent = Math.ceil(data.totalResults / 10); // Update total pages based on total results
    currentPage.textContent = page; // Update current page
    console.log("current page", currentPage);
    pages.textContent = `Page ${currentPage.textContent} of ${totalPages.textContent}`; // Update page info
    data.Search.forEach((movie) => {
      let card = document.createElement("article");
      const year = year_input.value.trim();
      const type = Options.value;
      if (year && !movie.Year.startsWith(year)) {
        return; // Skip this movie if the year doesn't match
      }
      if (type !== "All" && movie.Type !== type.toLowerCase()) {  // skipping the movie if the type doesn't match the selected option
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
        window.open(movieDetailsUrl, "_blank");
      });

    })
  } catch (error) {
    errorMsg.textContent = "An error occurred while fetching movie data.";
  }


}

nextBtn.addEventListener("click", () => {
  const current = parseInt(currentPage.textContent);
  const total = parseInt(totalPages.textContent);

  if (current < total) {
    getResult(current + 1);
  }
});

prevBtn.addEventListener("click", () => {
  const current = parseInt(currentPage.textContent);
  if (current > 1) {
    getResult(current - 1);
  }
})

