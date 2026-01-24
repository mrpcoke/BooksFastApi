from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import mysql.connector
from dotenv import load_dotenv
import uvicorn
import os

#This is a FastAPI backend for a 
#book database witb a raw html/css frontend 
#Code written by Paul Coke blahblah

#Create FastAPI object 
app = FastAPI()

# Allow both localhost and 127.0.0.1 origins
origins = [
    "http://localhost:8000",
    "http://localhost:5500",
    "http://127.0.0.1:5500",  # Add this!
    "http://127.0.0.1:8000",  # Optional: if your frontend might call this too
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # Use the updated list
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#Enable loading of environment variables 
load_dotenv()

#Initialise base model class
class Book(BaseModel):
    title:str
    author:str
    yearpublished:str


#Connect to MySql DB Server
try: 
    db =  mysql.connector.connect(    
        user = os.getenv('DB_USER'),
        password = os.getenv('DB_PASSWORD'),
        host = os.getenv('DB_HOST'),
        database = os.getenv('DB_NAME')
    )

except Exception as e: 
    print(e)


##################################### ROUTES #######################################################
@app.post('/books')
async def add_book(book:Book):
    cursor = db.cursor(dictionary=True)
    sql = "INSERT INTO books (title, author, yearpublished) VALUES(%s, %s, %s)"
    vals = (book.title, book.author, book.yearpublished)
    cursor.execute(sql, vals)
    db.commit()
    return {"message":"Book added to DB"}

@app.get('/books')
async def all_books():
    cursor = db.cursor(dictionary=True)
    sql = "SELECT * FROM books"
    cursor.execute(sql)
    all_recs = cursor.fetchall() 
    return all_recs

@app.get('/books/{bookid}')
async def single_book(bookid: int):
    cursor = db.cursor(dictionary=True) 
    cursor.execute("SELECT * FROM books where id=%s", (bookid,))
    single_book = cursor.fetchone()
    if not single_book:
        raise("Record not found")
    return single_book

@app.put('/books/{bookid}')
async def update_book(bookid:int, book:Book):
    cursor = db.cursor(dictionary=True) 
    vals = (book.author, book.title, book.yearpublished, bookid,)
    cursor.execute("UPDATE books SET author=%s, title=%s, yearpublished=%s WHERE id=%s", (vals))
    db.commit() 
    return {"message":"Book successfully updated"}


@app.delete('/books/{bookid}')
async def delete_book(bookid: int):
    cursor = db.cursor(dictionary=True) 
    cursor.execute("DELETE FROM books where id=%s", (bookid,))
    db.commit() 
    return {"message":"Book deleted from database"}


