const wrapper = document.querySelector('.content__cards');
const searchInput = document.querySelector('#search-input');
const searchButton = document.querySelector('#search-button');





export const films = [
    {
        id: 0,
        title: 'Марсианин',
        originalTitle: 'The Martian 2015',
        category: 'Фантастика, приключения',
        rating: 7.8,
        link: './film.html',
        image: './images/card.png',
    },
    {
        id: 1,
        title: 'Марсианин 2',
        originalTitle: 'The Martian 2015',
        category: 'Фантастика, приключения',
        rating: 7.8,
        link: './film.html',
        image: './images/card.png',
    },
    {
        id: 2,
        title: 'Марсианин 3',
        originalTitle: 'The Martian 2015',
        category: 'Фантастика, приключения',
        rating: 7.8,
        link: './film.html',
        image: './images/card.png',
    },
];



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
  render(films.filter((item) => item.title.includes(searchInput.value)
  ));
})

render(films)