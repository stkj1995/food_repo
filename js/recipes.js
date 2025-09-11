// fetch('https://www.themealdb.com/api/json/v1/1/random.php')
// .then(response => response.json())
// .then(data => console.log(data))
// .catch(error => console.log(error));



import { BASE_URL } from './info.js';

fetch(`${BASE_URL}/random.php`)
.then(response => response.json())
.then(data => {
    console.log(data);

    const article = document.createElement('article');
    article.innerHTML =`
        <header>
        <h3>${data.meals[0].strMeal}</h3>
        </header>
    `;

    document.querySelector('#recipe-list').append(article);

})
.catch(error => console.log(error));