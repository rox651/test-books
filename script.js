// titulo

const booksContainer = document.createElement("section");
const title = document.createElement("h1");
const input = document.createElement("input");

booksContainer.classList.add("books-container");
title.classList.add("title");
title.textContent = "Books for you";

input.placeholder = "Search by title";
input.classList.add("input");

document.body.insertAdjacentElement("afterbegin", input);
document.body.insertAdjacentElement("afterbegin", title);

// crear libro

// #1 Solucion: hacerlo con parametros
// function generateBook(title,pages, genre, cover, synopsis, year, author) {
//
// }

// #2 Solucion: hacerlo con objetos

function generateBook(book) {
	// obtener propiedades del libro desestructurando
	const { title, pages, genre, cover, synopsis, year, author } = book;
	const { name: authorName } = author;

	// creando contenedor para el libro
	const bookContainer = document.createElement("article");
	bookContainer.classList.add("book-container");

	// creando cada elemento para el libro
	const bookTitleElement = document.createElement("h2");
	const bookCoverElement = document.createElement("img");
	const bookAuthorElement = document.createElement("p");
	const bookSynopsisElement = document.createElement("p");
	const bookGenreElement = document.createElement("p");
	const bookPagesElement = document.createElement("p");

	// añadiendo cada texto/propiedad a cada elemento
	bookTitleElement.textContent = title;
	bookCoverElement.src = cover;
	bookAuthorElement.textContent = `Autor: ${authorName}`;
	bookSynopsisElement.textContent = `${synopsis} (${year})`;
	bookGenreElement.textContent = `Genero ${genre}`;
	bookPagesElement.textContent = `Numero de paginas ${pages}`;

	// insertarlo en el elemento contenedor del libro
	bookContainer.insertAdjacentElement("beforeend", bookTitleElement);
	bookContainer.insertAdjacentElement("beforeend", bookCoverElement);
	bookContainer.insertAdjacentElement("beforeend", bookAuthorElement);
	bookContainer.insertAdjacentElement("beforeend", bookSynopsisElement);
	bookContainer.insertAdjacentElement("beforeend", bookPagesElement);

	// retornar el elemento del libro que contendra todo
	return bookContainer;
}

// hacer fetch

async function getBooks() {
	// hacer fetch al libro
	const response = await fetch("books.json");
	const data = await response.json();

	// obtener el objeto library que contiene todos los libros en un array de objetos
	const books = data.library;

	return books;
}

//insertar libros en contenedor

function insertBooks(books) {
	// un fragment es un contenedor en memoria, no se guarda en el DOM aun
	//
	// esto evita sobrecarga de procesamiento ya que el fragment
	// puede agregar todos los libros, asi sean millones, pero sin ponerlo en el dom
	// hasta que uno lo quiera, asi el dom no se sobrecarga
	const fragment = document.createDocumentFragment();

	for (let i = 0; i < books.length; i++) {
		// generar el libro, la funcion retorna el elemento
		const book = generateBook(books[i].book);

		// agregar el libro al fragment
		booksContainer.insertAdjacentElement("beforeend", book);
	}

	// aqui colocamos el fragment
	booksContainer.appendChild(fragment);
}

document.addEventListener("DOMContentLoaded", async () => {
	// hacemos fetch
	const books = await getBooks();

	// hacemos una copia para no afectar los elementos reales
	// esto ayuda a que cada que se filtre, no desaparezcan libros
	const booksToEdit = [...books];

	// se interta el book container despues del input
	input.insertAdjacentElement("afterend", booksContainer);

	// se inserta los libros
	insertBooks(booksToEdit);

	// esto se activa cada que alguien escribe algo, es el evento INPUT
	// sirve para detectar cuando alguien escribe
	input.addEventListener("input", (e) => {
		// se obtiene el valor de lo escrito
		const value = e.target.value.toLowerCase().trim();

		// se vuelve a poner el elemento vacio, para poner los libros nuevos
		booksContainer.innerHTML = "";

		const booksToFilter = [];

		// se filtran los libros por el valor escrito
		for (let i = 0; i < booksToEdit.length; i++) {
			const { title } = booksToEdit[i].book;

			// se compara el titulo con el valor escrito
			if (title.toLowerCase().includes(value)) {
				// los que coinciden se insertan
				booksToFilter.push(booksToEdit[i]);
			}
		}

		// se vuelve a insertar los libros, pero ahora solo filtrados
		insertBooks(booksToFilter);
	});
});
