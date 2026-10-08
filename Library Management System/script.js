const bookList = document.getElementById("bookList");
const bookForm = document.getElementById("bookForm");

// GET: Display all books
async function loadBooks() {
    try {
        const response = await fetch("/books");

        if (!response.ok) {
            throw new Error("Failed to load books");
        }

        const books = await response.json();

        bookList.innerHTML = "";

        books.forEach(book => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${book.id}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>
                    <button onclick="editBook(${book.id})">
    Edit
</button>

<button onclick="deleteBook(${book.id})">
    Delete
</button>
                </td>
            `;

            bookList.appendChild(row);
        });

    } catch (error) {
        console.error("Error loading books:", error);
    }
}


// POST: Add a new book
bookForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;

    try {
        const response = await fetch("/books", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title: title,
                author: author
            })
        });

        if (!response.ok) {
            throw new Error("Failed to add book");
        }

        await response.json();

        bookForm.reset();

        loadBooks();

    } catch (error) {
        console.error("Error adding book:", error);
    }
});


// DELETE: Delete a book
async function deleteBook(id) {

    try {
        const response = await fetch(`/books/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete book");
        }

        await response.json();

        loadBooks();

    } catch (error) {
        console.error("Error deleting book:", error);
    }
}

// PUT: Update a book
async function editBook(id) {
    const title = prompt("Enter new book title:");
    const author = prompt("Enter new author name:");

    if (!title || !author) {
        return;
    }

    try {
        const response = await fetch(`/books/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                author: author
            })
        });

        if (!response.ok) {
            throw new Error("Failed to update book");
        }

        await response.json();

        loadBooks();

    } catch (error) {
        console.error("Error updating book:", error);
    }
}


// Load books when page opens
loadBooks();