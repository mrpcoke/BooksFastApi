/*
 This javascript code uses the Fetch API 
 to connect to the FastAPI Python backend books app
 All code written by Paul Coke 2026.
*/

function _(el) {
    return document.getElementById(el);
}

//Add a book to the DB
function addBook() {
    
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const year = document.getElementById('year').value;

    //console.log('Add book!!');
    let payload = JSON.stringify({
        title: title,
        author: author,
        yearpublished: year,        
          });

    fetch('http://localhost:8000/books', {
        method: 'POST',
        headers: {
            'Content-type' : 'application/json'
        },
        body: payload

        }
        
    )
}

//Retrieve all books from the DB
function getAllBooks() {

    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const year = document.getElementById('year').value;
    const cboSelect = document.getElementById('bookTitleSelect');
   
    
    fetch('http://localhost:8000/books', {
        method: 'GET',  // Explicitly specify GET method
        headers: {
            'Content-Type': 'application/json',
        }
    })
        .then(res => {
            if (!res.ok) {
                throw new Error(`Http Error: ${res.status}`);
            }
            return res.json(); 
        })
        .then(data => {
            //console.log('Data retrieved', data);
            //return data; 
            data.forEach((book) => {
                //loop through book dataset and create
                //a selection option, assign the book id to the
                //opton value and append all of the options 
                //to the selection dropdown list
                let elOption = document.createElement('option');
                elOption.value = book.id;
                elOption.innerText = book.title;
                cboSelect.appendChild(elOption);
            })
        })
        .catch(err => {
            console.log(err);
        })

}

getAllBooks();//Run function and populate list when page loads

//Add event listener to book title drop down
//list when page loads
document.getElementById('bookTitleSelect').addEventListener('change', getSingleBook);

//Retrieve a single book from the DB
function getSingleBook() {

    let title = _('title').value;
    let author = _('author').value;
    let year = _('year').value;
    let bookTitleId = parseInt(_('bookTitleSelect').value);

    fetch(`http://localhost:8000/books/${bookTitleId}`, {
        method: 'GET',  // Explicitly specify GET method
        headers: {
            'Content-Type': 'application/json',
        }
    })
        .then(res => {
            if (!res.ok) {
                throw new Error(`Http Error: ${res.status}`);
            }
            return res.json(); 
        })
        .then(data => {
            //Populate form fields with 
            //DB table values
            _('title').value = data.title,
            _('author').value = data.author,
            _('year').value = data.yearpublished
        })
        .catch(err => {
            console.log(err);
        })

}

//Update a book in the DB
function updateBook() {
    
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const year = document.getElementById('year').value;
    let bookId = parseInt(_('bookTitleSelect').value);

    if (confirm('Are you sure you want\nto update these details?')) {
        
        let payload = JSON.stringify({
            title: title,
            author: author,
            yearpublished: year,
        });

        fetch(`http://localhost:8000/books/${bookId}`, {
            method: 'PUT',
            headers: {
                'Content-type': 'application/json'
            },
            body: payload

        }
        
        )
   
    }
    
}

//Delete a book from the DB
function deleteBook() {
    
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const year = document.getElementById('year').value;
    let bookId = parseInt(_('bookTitleSelect').value);

    //console.log('Add book!!');

    if (confirm('Are you sure you want\nto delete this book?')) {
        
            fetch(`http://localhost:8000/books/${bookId}`, {
            method: 'DELETE',
            headers: {
                'Content-type': 'application/json'
            },
         
        }
        
        )
   
    }
    
}