import { films } from "./mockData.js";

const wrapper = document.querySelector('.content__cards');
const searchInput = document.querySelector('#search-input');
const searchButton = document.querySelector('#search-button');

// console.log(films);







const render = (array) => {
    wrapper.innerHTML = '';

    array.forEach((film) => {
        wrapper.insertAdjacentHTML('beforeend',
            `
            <a href="${film.link}" class="content__card-item">
                <div class="card__image">
                     <img src="${film.image}" alt="карточка" />
                </div>
                    <div class="card__title-container">
                         <h5 class="card__title">${film.title}, 
                         <span>${film.originalTitle}</span></h5>
                    </div>
                <p class="card__description">${film.category}</p>
                <span class="card__rating">${film.rating}</span>
             </a>
        `
        );
    });
};


searchButton.addEventListener('click', () => {
    render(films.filter((film) => film.title.toLocaleLowerCase().includes(searchInput.value.toLocaleLowerCase())))
})



render(films)





















// searchButton.addEventListener('click', () => {
//   render(films.filter((item) => item.title.includes(searchInput.value)
//   ));
// })