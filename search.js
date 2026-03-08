let availableKeywords = [
    "Venom",
    "Dunkerk",
    "Batman Vs Superman",
    "John Wick 2",
    "Aquaman",
    "Black Panther",
    "Thor",
    "Bumblebee",
    "Mortal Engines",
    "UnderWater Blood Wars",
    "Iron Lady",
    "Justice League",
    "Doctor Strange",
    "Captain Marvel",
    "Black Widow",
    "Ant-Man",
    "Guardians of the Galaxy",
    "Johnny English",
    "Warcraft",
    "Rampage",
];

// Mapping of simplified keywords to film IDs (matches films in about_film.html)
const keywordToId = {
    "Venom": 1,
    "Dunkerk": 2,
    "Batman Vs Superman": 3,
    "John Wick 2": 4,
    "Aquaman": 5,
    "Black Panther": 6,
    "Thor": 7,
    "Bumblebee": 8,
    "Mortal Engines": 9,
    "UnderWater Blood Wars": 10,
    "Johnny English": 11,
    "Warcraft": 12,
    "Rampage": 13,
    "Iron Lady": 14,
    "Justice League": 15,
    "Doctor Strange": 16,
    "Captain Marvel": 17,
    "Black Widow": 18,
    "Ant-Man": 19,
    "Guardians of the Galaxy": 20
};

const resultsBox = document.querySelector(".result-box");
const inputBox = document.getElementById("input-box");

inputBox.onkeyup = function() {
    let result = [];
    let input = inputBox.value;
    if(input.length){
        result = availableKeywords.filter((keyword)=>{
            return keyword.toLowerCase().includes(input.toLowerCase());
        });
        console.log(result);
    }
    display(result);

    // If user typed something but no results found, show a not-found message
    if(input.length && !result.length){
        resultsBox.innerHTML = "<ul><li class='not-found'>Film not found</li></ul>";
    }
}

function display(result){
    const content = result.map((list)=>{
        const id = keywordToId[list] || '';
        // if we have an id, render a link that navigates to about_film.html
        if(id){
            return `<li data-id="${id}" onclick="goToFilm(this)">${list}</li>`;
        }
        return `<li>${list}</li>`;
    });

    resultsBox.innerHTML = "<ul>" + content.join('') + "</ul>";
}

function selectInput(list){
    inputBox.value = list.innerHTML;
    resultsBox.innerHTML = "";
}

function goToFilm(el){
    const id = el.getAttribute('data-id');
    if(!id) return;
    // about_film.html is in the same folder as search.html
    window.location.href = `about_film.html?id=${id}`;
}