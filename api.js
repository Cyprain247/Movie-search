// ==========================================
// MOVIEVERSE API SERVICE
// Handles communication with OMDb API
// ==========================================


// Your OMDb API key

const API_KEY = "7bddbcfb";


// OMDb base URL

const BASE_URL = "https://www.omdbapi.com/";




// ==========================================
// SEARCH MOVIES
// ==========================================

export async function searchMovies(title){


    try{


        const response = await fetch(

            `${BASE_URL}?apikey=${API_KEY}&s=${title}`

        );



        const data = await response.json();



        if(data.Response === "False"){


            throw new Error(data.Error);


        }



        return data.Search;



    }

    catch(error){


        console.error(
            "Search Error:",
            error.message
        );


        throw error;


    }


}





// ==========================================
// GET SINGLE MOVIE DETAILS
// ==========================================


export async function getMovieDetails(id){


    try{


        const response = await fetch(

            `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`

        );



        const data = await response.json();



        if(data.Response === "False"){


            throw new Error(data.Error);


        }



        return data;



    }

    catch(error){


        console.error(
            "Details Error:",
            error.message
        );


        throw error;


    }


}