var loginData = {};
var pokemonIds = [];

document.addEventListener('DOMContentLoaded', () => {



    const API_URL = "https://pokeapi.co/api/v2/pokemon/";
    //https://pokeapi.co/api/v2/pokemon/?limit=1302
    //https://pokeapi.co/api/v2/pokemon/?offset=20&limit=20

    var main = document.getElementById("main");
    var team = document.getElementById("team");
    var loginForm = document.getElementById("loginForm");
    var searchBar = document.getElementById("searchBar");
    var loadingText = document.getElementById("loadingText");
    const maxPokemon = 386;

    // ====== EVENT LISTENERS ======

    //submitButton
    $(document).on('click', '#submitButton', function() {
        var username = $('#username').val();
        var password = $('#password').val();
        console.log(username);
        if (username && password) {
            loginData = {
                "username" : username,
                "password" : password
            };
            console.log(loginData);
            alert("login successful!");
            updateCookie();
        } else {
            alert("Please enter valid login data.");
        }
    });

    // console.log(isLoggedIn());
    // if (isLoggedIn()) {
    //     $('#tooltip').hide();
    // } else {
    //     $('#tooltip').show();
    // }




    // ====== FUNCTIONS ======
    const showAllPokemon = async () => {
        try {
            // const response = await fetch(API_URL);
            // const data = await response.json();
            
            //main.innerHTML = "";

            const pokemonContainer = document.createElement("div");
            pokemonContainer.classList.add("pokemon-container");
            
            for (let i = 1; i < maxPokemon; i++) {
                const pokemonResponse = await fetch(API_URL + i);
                const pokemonDetails = await pokemonResponse.json();
                
                const name = pokemonDetails.forms[0].name;
                const icon = pokemonDetails.sprites.front_default;
                const type = pokemonDetails.types[0].type.name;
                // console.log(name);
                // console.log(icon);
                // console.log(type);
                

                const pokemonElement = document.createElement("div");
                pokemonElement.classList.add("card", type);
                pokemonElement.innerHTML = `
                    <img src="${icon}" alt="${name}">
                    <p class="num">#${i}</p>
                    <p class="name">${name}</p>
                    <p class="type">${type}</p>
                    <button class="add-button">Add</button>
                    <p></p>
                `;
                pokemonContainer.appendChild(pokemonElement);
                //event listerner for adding to team
                pokemonElement.querySelector('.add-button').addEventListener('click', () => addPokemonToTeam(i));
            }
        main.innerHTML = ""; //reset loading text
        main.appendChild(pokemonContainer);
        } catch (error) {
            console.error('Error fetching Pokemon:', error);
        }
    };




    const showTeamPokemon = async () => {
        try {

            const pokemonContainer = document.createElement("div");
            pokemonContainer.classList.add("pokemon-container");
            
            pokemonIds.forEach(async function(key) {
                const pokemonResponse = await fetch(API_URL + key);
                const pokemonDetails = await pokemonResponse.json();
                
                const name = pokemonDetails.forms[0].name;
                const icon = pokemonDetails.sprites.front_default;
                const type = pokemonDetails.types[0].type.name;
                // console.log(name);
                // console.log(icon);
                // console.log(type);
                

                const pokemonElement = document.createElement("div");
                pokemonElement.classList.add("card", type);
                pokemonElement.innerHTML = `
                    <img src="${icon}" alt="${name}">
                    <p class="num">#${key}</p>
                    <p class="name">${name}</p>
                    <p class="type">${type}</p>
                    <button class="remove-button">Remove</button>
                    <p></p>
                `;
                pokemonContainer.appendChild(pokemonElement);
                //event listerner for adding to team
                pokemonElement.querySelector('.remove-button').addEventListener('click', () => removePokemonFromTeam(key));
            });
        team.innerHTML = ""; //reset loading text
        team.appendChild(pokemonContainer);
        } catch (error) {
            console.error('Error fetching Pokemon:', error);
        }
    };



    function addPokemonToTeam(id) {
        if (isLoggedIn()) {
            if (pokemonIds.length < 6) {
                pokemonIds.push(id);
                updateCookie();
            } else {
                alert("Your team is full!");
            }
            console.log(pokemonIds);
        } else {
            alert("Login if you wish to save your team!");
        }
        
    }

    function removePokemonFromTeam(id) {
        var index = pokemonIds.indexOf(id);
        pokemonIds.splice(index,1);
        updateCookie();
        console.log(pokemonIds);
        showTeamPokemon();
    }







    function isLoggedIn() {
        console.log(loginData);
        if (loginData.user || loginData.password) {
            return true;
        } else {
            return false;
        }
    }







    function updateCookie() {
        var data = {
            "loginData" : loginData,
            "pokemonIds" : pokemonIds
        }
        console.log(data);
        document.cookie = JSON.stringify(data);
    }

    function getCookie() {
        if (document.cookie) {
            var tempData = JSON.parse(document.cookie);
            loginData = tempData.loginData;
            pokemonIds = tempData.pokemonIds;
        }
    }




    // ====== PROGRAM ======
    if (main) {
        console.log("mainexists");
        getCookie();
        console.log(pokemonIds);
        showAllPokemon();
    }
    
    if (team) {
        console.log("teamexists");
        getCookie();
        console.log(pokemonIds);
        showTeamPokemon();
    }

    // if (loginForm) {

    // }








});











// const submitButton = document.getElementById('submitButton');
//     if (submitButton) {
//         submitButton.addEventListener('click', function () {
//             updateCookie();
//         });
//     }






// FULL innards
//              const pokemonElement = document.createElement("div");
//             pokemonElement.classList.add("pokemon");
//             pokemonElement.innerHTML = `
//             <img
//                 src="${pokemonDetails.sprites.front_default}"
//                 alt="${name}"
//             />
//             <div class="pokemon-info">
//                 <h3>${name.charAt(0).toUpperCase() + name.slice(1)}</h3>
//                 <span class="${getClassByRate(pokemonDetails.base_experience)}">${pokemonDetails.base_experience}</span>
//             </div>
//             <div class="overview">
//                 <h3>Types</h3>
//                 ${pokemonDetails.types.map(type => type.type.name).join(", ")}
//             </div>
//             `;
//             pokeContainer.appendChild(pokemonElement);










// getClassByRate = (vote) => {
//     if (vote >= 7.5) return "green";
//     else if (vote <= 7.5) return "orange";
//     else return "red";
// };







// const XXshowPokemon = (pokemons) => {
//     main.innerHTML = "";
//     for (let i = 0; i < maxPokemon; i++) {
//         const { 
//             forms 
//         } = pokemon;
//     }
    

// };

// pokemons.forEach((pokemon) => {
//     const {}
// });


// const showMovies = (movies) => {
//     pokeContainer.innerHTML="";
//     movies.forEach((movie) => {
//         const { 
//             title, poster_path, vote_average, overview 
//         } = movie;
//         const movieElement = document.createElement("div");
//         movieElement.classList.add("movie");
//         movieElement.innerHTML = `
//         <img
//             src="${IMG_PATH + poster_path}"
//             alt = "${title}"
//         />
//         <div class="movie-info">
//             <h3>${title}</h3>
//             <span class="${getClassByRate(vote_average)}">${vote_average}</span>
//         </div>
//         <div class="overview">
//             <h3> Overview </h3>
//             ${overview}
//         </div>
//         `;
//         main.appendChild(movieElement)
//     });
// };


// const getMovies = async (url) => {
//     const res = await fetch(url);
//     const data = await res.json();
//     showMovies(data.results);
// };

// getMovies(API_URL);

// form.addEventListener("submit", (e) => {
//     e.preventDefault(); //important
//     const searchItem = search.value;

//     if (searchItem && searchItem !== "") {
//         getMovies(SEARCH_API + searchItem);
//         search.value = "";
//     } else {
//         history.go(0);
//     }
// });
















// //https://pokeapi.co/api/v2/pokemon/1

//     var xhr = new XMLHttpRequest();
//     xhr.open("GET","https://pokeapi.co/api/v2/pokemon/1", true);

//     xhr.onload = () => {

//         if(xhr.status == 200) {
//             var pokemon = JSON.parse(xhr.responseText);

//             document.getElementById("name").innerHTML = pokemon.name;
//             // document.getElementById("name").innerHTML = forms[0].name;
//         }
//         console.log(pokemon);
//     };
//     xhr.send();




    // document.addEventListener("DOMContentLoaded", function() {
    //     const numberOfPokemons = 20; // Set the number of Pokémon to display
    //     const cardContainer = document.getElementById("card-container");
    
    //     // Loop through Pokémon IDs (from 1 to numberOfPokemons)
    //     for (let i = 1; i <= numberOfPokemons; i++) {
    //         // Create a new XMLHttpRequest for each Pokémon
    //         var xhr = new XMLHttpRequest();
    //         xhr.open("GET", `https://pokeapi.co/api/v2/pokemon/${i}`, true);
    
    //         // When the request is loaded
    //         xhr.onload = function() {
    //             if (xhr.status === 200) {
    //                 // Parse the response and get the Pokémon data
    //                 var pokemon = JSON.parse(xhr.responseText);
    
    //                 // Create a new card for the Pokémon
    //                 const card = document.createElement("div");
    //                 card.classList.add("card");
    
    //                 // Add the Pokémon image and name to the card
    //                 card.innerHTML = `
    //                     <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
    //                     <h3>${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h3>
    //                 `;
    
    //                 // Append the card to the card container
    //                 cardContainer.appendChild(card);
    //             } else {
    //                 console.error("Failed to fetch data for Pokémon ID: " + i);
    //             }
    //         };
    
    //         // Send the request
    //         xhr.send();
    //     }
    // });









