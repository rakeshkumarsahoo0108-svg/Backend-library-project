http://localhost:8000/api/users/register-

{
    "message": "User (admin) registered successfully",
    "user": {
        "id": "691492c4ce4c652ff229ae2e",
        "name": "bisswa",
        "email": "biswa@example.com",
        "role": "admin"
    }
}

http://localhost:8000/api/users/login-

{
    "message": "Admin login successful",
    "user": {
        "id": "691492c4ce4c652ff229ae2e",
        "name": "bisswa",
        "email": "biswa@example.com",
        "role": "admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MTQ5MmM0Y2U0YzY1MmZmMjI5YWUyZSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc2Mjk1NTk5MywiZXhwIjoxNzYzNTYwNzkzfQ.xAr6vNekNqKM-BWRnl33DL2-NDI4iLiMJIv8BCSOiB4"
    
http://localhost:8000/api/authors   (post method for create author)

{
    "message": "Author created",
    "author": {
        "name": "sankar kumar",
        "bio": "British novelist",
        "_id": "691492f3ce4c652ff229ae33",
        "createdAt": "2025-11-12T14:00:19.219Z",
        "updatedAt": "2025-11-12T14:00:19.219Z",
        "__v": 0
    }
}


http://localhost:8000/api/authors   (get method for see all author)

   {
        "_id": "691492f3ce4c652ff229ae33",
        "name": "sankar kumar",
        "bio": "British novelist",
        "createdAt": "2025-11-12T14:00:19.219Z",
        "updatedAt": "2025-11-12T14:00:19.219Z",
        "__v": 0
    }
    
http://localhost:8000/api/books/create

{
    "message": "Book created successfully",
    "book": {
        "title": "doremon",
        "genre": "Cartoon",
        "publishedYear": 1999,
        "author": "691492f3ce4c652ff229ae33",
        "_id": "691493a4ce4c652ff229ae38",
        "createdAt": "2025-11-12T14:03:16.669Z",
        "updatedAt": "2025-11-12T14:03:16.669Z",
        "__v": 0
    }
    
http://localhost:8000/api/books/search?name=sankar kumar

{
    "count": 1,
    "books": [
        {
            "_id": "691493a4ce4c652ff229ae38",
            "title": "doremon",
            "genre": "Cartoon",
            "publishedYear": 1999,
            "author": {
                "_id": "691492f3ce4c652ff229ae33",
                "name": "sankar kumar",
                "bio": "British novelist"
            },
            "createdAt": "2025-11-12T14:03:16.669Z",
            "updatedAt": "2025-11-12T14:03:16.669Z",
            "__v": 0
        }
    ]


http://localhost:8000/api/books/allbooks


{
    "totalBooks": 3,
    "totalPages": 1,
    "currentPage": 1,
    "books": [
        {
            "_id": "691493a4ce4c652ff229ae38",
            "title": "doremon",
            "genre": "Cartoon",
            "publishedYear": 1999,
            "author": {
                "_id": "691492f3ce4c652ff229ae33",
                "name": "sankar kumar",
                "bio": "British novelist"
            },
            "createdAt": "2025-11-12T14:03:16.669Z",
            "updatedAt": "2025-11-12T14:03:16.669Z",
            "__v": 0
        },
        {
            "_id": "6913223a53a6ed88727b2e7f",
            "title": "Ninja hattory",
            "genre": "Cartoon",
            "publishedYear": 1999,
            "author": {
                "_id": "69131e6553a6ed88727b2e6b",
                "name": "Chetan Bhagat",
                "bio": "Indian author and columnist"
            },
            "createdAt": "2025-11-11T11:47:06.933Z",
            "updatedAt": "2025-11-11T11:47:06.933Z",
            "__v": 0
        },
        {
            "_id": "6913215753a6ed88727b2e76",
            "title": "Harry Potter",
            "genre": "Fantasy",
            "publishedYear": 1948,
            "author": {
                "_id": "69131f3053a6ed88727b2e71",
                "name": "Rakeshkumar",
                "bio": "British novelist"
            },
            "createdAt": "2025-11-11T11:43:19.016Z",
            "updatedAt": "2025-11-11T11:43:19.016Z",
            "__v": 0
        }
    ]
}



http://localhost:8000/api/books/update/691493a4ce4c652ff229ae38


{
    "message": "Book updated successfully",
    "book": {
        "_id": "691493a4ce4c652ff229ae38",
        "title": "jungle view",
        "genre": "Cartoon",
        "publishedYear": 1999,
        "author": {
            "_id": "691492f3ce4c652ff229ae33",
            "name": "sankar kumar",
            "bio": "British novelist"
        },
        "createdAt": "2025-11-12T14:03:16.669Z",
        "updatedAt": "2025-11-12T14:36:18.315Z",
        "__v": 0
    }
}
