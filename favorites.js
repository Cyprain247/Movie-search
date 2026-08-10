// ==========================================
// MOVIEVERSE FAVORITES MANAGER
// Handles Local Storage favorites
// ==========================================

const FAVORITE_KEY = "movieverseFavorites";

// Get favorites

export function getFavorites(){


    const favorites =

    localStorage.getItem(FAVORITE_KEY);



    return favorites

    ? JSON.parse(favorites)

    : [];

}

// Save favorite movie

export function addFavorite(movie){

    const favorites = getFavorites();

    const alreadySaved =

    favorites.some(

        item => item.imdbID === movie.imdbID

    );


    if(!alreadySaved){

        favorites.push(movie);

        localStorage.setItem(

            FAVORITE_KEY,

            JSON.stringify(favorites)

        );

    }

}

// Remove favorite

export function removeFavorite(id){

    let favorites = getFavorites();

    favorites = favorites.filter(

        movie => movie.imdbID !== id

    );

    localStorage.setItem(

        FAVORITE_KEY,

        JSON.stringify(favorites)

    );

}

// Check if movie is favorite

export function isFavorite(id){

    const favorites = getFavorites();

    return favorites.some(

        movie => movie.imdbID === id

    );

}