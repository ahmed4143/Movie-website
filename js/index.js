let side_nav = document.getElementById("side-nav");
let nav = document.getElementById("nav");
let icon = document.getElementById("list-icon"); //icon
let variable = false;
let card = document.querySelectorAll(".card");
let header = document.querySelectorAll(".header");
let rowData = document.getElementById("row");
let allMovies = [];
let search_input = document.getElementById("search_input");
let card_container = document.getElementById("card");
let description = document.querySelectorAll(".description")

//inpts id
let name_input = document.getElementById("name");
let email_input = document.getElementById("email");
let phone_input = document.getElementById("phone");
let age_input = document.getElementById("age");
let password_input = document.getElementById("password");
let re_password_inpt = document.getElementById("Re-password");
let submit_btn = document.getElementById("submit_btn")


/*pattern regex */
let name_regex = /^[A-Z][A-Za-z0-9 ]{3,}$/;
let email_regex = /^[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+$/
let phone_regex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
let age_regex = /^(?:0|[1-9][0-9]?)$/
let password_rexgex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/




icon.addEventListener('click', function(){
    if (!variable) {
        variable = true;
        side_nav.classList.remove("nav-effect-beforeclick");
        side_nav.classList.add("nav-effect-afterclick");
        nav.classList.add("main-nav");
        icon.classList.toggle("fa-list");
        icon.classList.toggle("fa-xmark");
    }
    else {
        variable = false;
        side_nav.classList.remove("nav-effect-afterclick");
        side_nav.classList.add("nav-effect-beforeclick");
        nav.classList.remove("main-nav");
        icon.classList.toggle("fa-list");
        icon.classList.toggle("fa-xmark");
    }
})

//validation function for inputs
function validate(regex, input) {
    let error_msg = input.nextElementSibling;
    if (regex.test(input.value)) {
        console.log("✅");
        error_msg.classList.add("d-none");
        submit_btn.classList.remove("button_animation")
        return true;
    }
    else {
        console.log("❌");
        error_msg.classList.remove("d-none");
        submit_btn.classList.add("button_animation")
        return false;
    }
}



//valiation for rewrite password
function validate_repassword() {
    let error_msg = re_password_inpt.nextElementSibling
    if (re_password_inpt.value == password_input.value) {
        console.log("✅");
        error_msg.classList.add("d-none")
        return true;
    }
    else {
        console.log("❌")
        error_msg.classList.remove("d-none")
        return false;
    }
}
submit_btn.addEventListener('click', function () {
    let isvalid =
        validate(name_regex, name_input) &&
        validate(email_regex, email_input) &&
        validate(phone_regex, phone_input) &&
        validate(age_regex, age_input) &&
        validate(password_rexgex, password_input) &&
        validate_repassword();

    if (isvalid == true) {
        location.reload();
        console.log("all is valid");
        console.log("✅✅✅✅✅✅")
    }
    else {
        console.log("❌❌❌❌❌❌❌");
        
    }
})

for (let i = 0; i < card.length; i++) {
    card[i].addEventListener('mouseleave', function () {
        header.forEach(e => {
            e.style.marginLeft = "-50px";
            e.style.transition = "all .3s ease";
            console.log("leaved");
        });
    });
}





// api section
let result ;
getmovie();
async function getmovie(movie = "Altered" ) {
    let data = "";
    if(movie.trim() === ""){
        data = await fetch(`https://api.themoviedb.org/3/search/movie/now_playing?api_key=feba6e1407c4bcd1f5fb887189f3422b`)
        // return movie ; 
    }
    else{
        data = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=feba6e1407c4bcd1f5fb887189f3422b&query=${movie}`)
        // return movie ; 
    }
    if (data.ok) {
            let results = await data.json();
            allMovies = await results.results ||[];
            console.log(allMovies);
            displayMovie();
            return data;
        }
    }
/* */
search_input.addEventListener('input', async function(){
    result = search_input.value;
    await getmovie(result);
    console.log(result);
});

function displayMovie() {
    let cartona = ``;
    for (let i = 0; i < allMovies.length; i++) {
        cartona += `
        <div class="col">
            <div class="card h-100 border-0 overflow-hidden " id ="card">
            <div class="position-relative">
                <img src="${allMovies[i].poster_path ? `https://image.tmdb.org/t/p/original/${allMovies[i].poster_path}` : 'images/placeholder.jpg'}" alt="movie" class="card-img img-cover h-100 background-position img-fluid">
                <div class="overlay d-flex flex-column justify-content-start align-items-start p-3">
                <h3 class="header mb-2 text-danger text-capitalize mx-auto fs-2">${allMovies[i].title}</h3>
                <p class="description small mb-2 text-start " id = "description">${allMovies[i].overview.substring(0, 200)}...</p>
                <p class="mb-2">Released: ${allMovies[i].release_date}</p>
                <div class="info d-flex align-items-center justify-content-between gap-3" id="info">
                    <div class="rating d-flex gap-1" id="rating">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    </div>
                    
                    <div class="p-2 rounded-circle border border-warning">
                                
                        <span class="voting">${allMovies[i].vote_average.toFixed(1)}</span>
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
        `
    }
    rowData.innerHTML = `<div class="row row-cols-1 row-cols-md-3 g-4">${cartona}</div>`;
}



for(let i = 0 ; i < card_container[i]; i++){
    card_container.addEventListener('mouseleave', function(){
        description[i].style.marginLeft = "-250px"
    })
}

