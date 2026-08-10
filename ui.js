import { isFavorite } from "./favorites.js";

const modal =
document.getElementById("movieModal");


const modalBody =
document.getElementById("modalBody");


const closeModal =
document.getElementById("closeModal");

const movieGrid = document.getElementById("movieGrid");

const loader = document.getElementById("loader");

const messageContainer =
document.getElementById("messageContainer");

const messageTitle =
document.getElementById("messageTitle");

const messageText =
document.getElementById("messageText");

const resultCount =
document.getElementById("resultCount");

const favoriteCount =
document.getElementById("favoriteCount");

export function updateFavoriteCount(count) {

    favoriteCount.textContent = count;

}


// ===============================
// SHOW LOADING ANIMATION
// ==============================

export function showLoader(){

    loader.classList.remove("hidden");

    movieGrid.innerHTML = "";

    hideMessage();

}


// ===============================
// HIDE LOADING ANIMATION
// ===============================

export function hideLoader(){

    loader.classList.add("hidden");


}


// ===============================
// SHOW ERROR / INFORMATION MESSAGE
// ===============================


export function showMessage(title, text){

    messageTitle.textContent = title;

    messageText.textContent = text;

    messageContainer.classList.remove("hidden");

}


// ===============================
// HIDE MESSAGE
// ===============================


export function hideMessage(){


    messageContainer.classList.add("hidden");


}


// ===============================
// DISPLAY MOVIE CARDS
// ===============================


export function displayMovies(movies){


    hideMessage();


    movieGrid.innerHTML = "";


    resultCount.textContent =
    `${movies.length} movies found`;



    movies.forEach(movie => {


        const card =
        document.createElement("article");


        card.classList.add("movie-card");


        card.innerHTML = `

            <img
            src="${
            movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Poster"
            }"

            alt="${movie.Title} poster"
            >


            <div class="movie-info">


                <h3 class="movie-title">

                    ${movie.Title}

                </h3>


                <div class="movie-meta">


                    <span>

                        📅 ${movie.Year}

                    </span>


                    <span>

                        🎬 ${movie.Type}

                    </span>


                </div>


                <div class="movie-actions">


                    <button

                    class="action-btn details-btn"

                    data-id="${movie.imdbID}">


                        Details

                    </button>


                  <button

class="action-btn favorite-btn"

data-id="${movie.imdbID}">

    ${
        isFavorite(movie.imdbID)
        ? "💖 Saved"
        : "❤️"
    }

    

</button>

                   </div>

            </div>

        `;

        movieGrid.appendChild(card);

    });

}

// ===============================
// CLEAR MOVIES
// ===============================

export function clearMovies(){


    movieGrid.innerHTML = "";


    resultCount.textContent = "";

}

// ==========================================
// DISPLAY FAVORITE MOVIES
// ==========================================


export function displayFavorites(movies){


    hideMessage();


    movieGrid.innerHTML = "";


    resultCount.textContent =

    `${movies.length} favorite movies`;


    if(movies.length === 0){


        showMessage(

            "No Favorites Yet",

            "Save movies you love and they will appear here."

        );


        return;

    }



    movies.forEach(movie => {


        const card =

        document.createElement("article");


        card.classList.add(
            "movie-card"
        );


        card.innerHTML = `


        <img

        src="${movie.Poster}"

        alt="${movie.Title} poster">


        <div class="movie-info">


            <h3 class="movie-title">

                ${movie.Title}

            </h3>


            <div class="movie-meta">


                <span>

                    📅 ${movie.Year}

                </span>


            </div>


            <div class="movie-actions">

                <button
                class="action-btn delete-favorite-btn"
                data-id="${movie.imdbID}">

                🗑️ Delete

                </button>

            </div>  

            </div>

        </div>


        `;

        movieGrid.appendChild(card);


    });

}

// ==========================================
// SHOW MOVIE DETAILS
// ==========================================

export function showMovieDetails(movie) {

    modalBody.innerHTML = `

    <div class="details-container">

        <div class="details-poster">

            <img
            src="${
                movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450"
            }"
            alt="${movie.Title}">

        </div>

        <div class="details-content">

            <h2>${movie.Title}</h2>

            <div class="details-badges">

                <span>⭐ ${movie.imdbRating}</span>

                <span>📅 ${movie.Year}</span>

                <span>⏱ ${movie.Runtime}</span>

            </div>

            <p><strong>🎭 Genre:</strong> ${movie.Genre}</p>

            <p><strong>🎬 Director:</strong> ${movie.Director}</p>

            <p><strong>👥 Actors:</strong> ${movie.Actors}</p>

            <p><strong>🌍 Country:</strong> ${movie.Country}</p>

            <p><strong>🏆 Awards:</strong> ${movie.Awards}</p>

            <div class="plot-section">

                <h3>Story</h3>

                <p>${movie.Plot}</p>

            </div>

        </div>

    </div>

    `;

    modal.classList.remove("hidden");

}


// Close modal button

closeModal.addEventListener(

    "click",

    ()=>{

        modal.classList.add("hidden");

    }

);
