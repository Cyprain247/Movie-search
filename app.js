import { showToast } from "./toast.js";

import {
    addFavorite,
    removeFavorite,
    isFavorite,
    getFavorites
} from "./favorites.js";


// Import API functions

import {
    searchMovies,
    getMovieDetails

} from "./api.js";



// Import UI functions

import {
    showLoader,
    hideLoader,
    displayMovies,
    showMessage,
    showMovieDetails,
    displayFavorites,
    updateFavoriteCount
} from "./ui.js";

updateFavoriteCount(getFavorites().length);

// ==========================================
// LOAD MOVIES WHEN PAGE OPENS
// ==========================================

async function loadPopularMovies() {

    try {

        showLoader();

        // Load an initial movie collection
        const movies = await searchMovies("Batman");

        displayMovies(movies);

        // Update section title
        document.getElementById("sectionTitle").textContent =
            "Popular Movies";

        // Update result count
        document.getElementById("resultCount").textContent =
            `${movies.length} movies`;

    }

    catch(error) {

        console.error(
            "Unable to load initial movies:",
            error.message
        );

    }

    finally {

        hideLoader();

    }
}


// Load movies when MovieVerse opens
loadPopularMovies();


// ===============================
// HTML ELEMENT REFERENCES
// ===============================


const searchForm =
document.getElementById("searchForm");


const searchInput =
document.getElementById("searchInput");






// ===============================
// SEARCH MOVIES
// ===============================


searchForm.addEventListener(

    "submit",

    async(event)=>{


        // Prevent page refresh

        event.preventDefault();




        const movieTitle =
        searchInput.value.trim();





        // Check empty search


        if(movieTitle === ""){


            showMessage(

                "Empty Search",

                "Please enter a movie title."

            );


            return;


        }





        try{

             // Show loading

            showLoader();

            // Get movies from API


            const movies =
            await searchMovies(movieTitle);

            // Display results

            displayMovies(movies);

        // Automatically scroll to results
            document.getElementById("movieGrid").scrollIntoView({
            behavior: "smooth",
            block: "start"
});


        }

        catch(error){

            showMessage(

                "Movie Not Found",

                "We couldn't find that movie. Try another title."

            );


        }

        finally{

            // Always remove loading

            hideLoader();

        }

    }

);

// ===============================
// MOVIE DETAILS BUTTON
// ===============================



document.addEventListener(

    "click",

    async(event)=>{





        if(

            event.target.classList.contains(
                "details-btn"
            )

        ){


            const movieID =
            event.target.dataset.id;

            try {

                const movie = await getMovieDetails(movieID);
            
                showMovieDetails(movie);
            
            } catch (error) {
            
                showMessage(
                    "Error",
                    "Unable to load movie details."
                );
            
            }

        }

    }

);

// ==========================================
// FAVORITE BUTTON
// ==========================================

document.addEventListener("click", (event) => {

    const favoriteButton =
        event.target.closest(".favorite-btn");

    if (!favoriteButton) return;

    const movieID =
        favoriteButton.dataset.id;

    // ======================================
    // IF MOVIE IS ALREADY A FAVORITE
    // REMOVE IT
    // ======================================

    if (isFavorite(movieID)) {

        removeFavorite(movieID);

        // Update favorite counter
        updateFavoriteCount(
            getFavorites().length
        );

        // Remove card from the screen
        const movieCard =
            favoriteButton.closest(".movie-card");

        if (movieCard) {
            movieCard.remove();
        }

        showToast("🗑️ Removed from Favorites");

        // Check if there are no favorites left
        const remainingFavorites =
            getFavorites();

        if (remainingFavorites.length === 0) {

            displayFavorites([]);

        }

        return;
    }


    // ======================================
    // ADD MOVIE TO FAVORITES
    // ======================================

    const movieCard =
        favoriteButton.closest(".movie-card");

    if (!movieCard) return;


    const movie = {

        imdbID: movieID,

        Title:
            movieCard.querySelector(
                ".movie-title"
            ).textContent,

        Poster:
            movieCard.querySelector("img").src,

        Year:
            movieCard.querySelector(
                ".movie-meta span"
            ).textContent.replace(
                "📅 ",
                ""
            )
    };


    addFavorite(movie);

    // Update counter
    updateFavoriteCount(
        getFavorites().length
    );

    favoriteButton.textContent =
        "💖 Saved";

    showToast(
        "✅ Added to Favorites"
    );

});

// ==========================================
// DELETE FAVORITE FROM FAVORITES PAGE
// ==========================================

document.addEventListener("click", (event) => {

    const deleteButton =
        event.target.closest(".delete-favorite-btn");

    // Not the delete button
    if (!deleteButton) return;

    const movieID =
        deleteButton.dataset.id;

    if (!movieID) {
        console.error("Movie ID is missing.");
        return;
    }

    // Remove from localStorage
    removeFavorite(movieID);

    // Update favorite counter
    updateFavoriteCount(
        getFavorites().length
    );

    // Remove the card from the screen
    const movieCard =
        deleteButton.closest(".movie-card");

    if (movieCard) {
        movieCard.remove();
    }

    // Get remaining favorites
    const remainingFavorites =
        getFavorites();

    // Update result count
    const resultCount =
        document.getElementById("resultCount");

    if (resultCount) {
        resultCount.textContent =
            `${remainingFavorites.length} favorite movies`;
    }

    // If there are no favorites left
    if (remainingFavorites.length === 0) {

        displayFavorites([]);

    }

    // Show confirmation
    showToast("🗑️ Movie removed from Favorites");

});

// ==========================================
// FAVORITES NAVIGATION
// ==========================================

const favoritesBtn =

document.getElementById("favoritesBtn");

favoritesBtn.addEventListener(

"click",

()=>{


    const favorites =

    getFavorites();



    displayFavorites(favorites);



}

);