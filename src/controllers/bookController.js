const Book = require('../models/bookModel')

const uploadBook = async (req, res) => {
    try {
        const {
            title,
            slug,
            description,
            genre,
            language,
            price,
            coverImage,
            pdfUrl,
            previewPdfUrl,
            totalPages,
            publishedYear,
            publisher,
            tags,
        } = req.body;

        const existingSlug = await Book.findOne({ slug })

        if (existingSlug) {
            return res.status(401).json({
                success: false,
                message: "Slug is already exists"
            })
        }

        const newBook = await Book.create({
            title,
            slug,
            description,
            genre,
            language,
            price,
            coverImage,
            pdfUrl,
            previewPdfUrl,
            totalPages,
            publishedYear,
            publisher,
            tags,
            authorId: req.user.userId,
        })

        return res.status(201).json({
            success: true,
            message: "Book is Uploaded",
            book: newBook,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getAllBooks = async (req, res) => {
    try {
        // const allBooks=await Book.find();

        // if(!allBooks){
        //     return res.status(401).json({
        //         success:false,
        //         message:"No Records"
        //     })
        // }

        // return res.status(200).json({
        //     success:true,
        //     message:"Data Found",
        //     books:allBooks
        // })

        const {
            page = 1,
            limit = 10,
            keyword,
            genre,
            language,
            sort,
        } = req.query;

        let filter = {
            isApproved: "Approve",
            isPublished: true
        };

        //search
        if (keyword) {
            filter.$or = [
                {
                    title: {
                        $regex: keyword,
                        $options: "i",
                    },

                },
                {
                    tags: {
                        $regex: keyword,
                        $options: "i",
                    },
                },
                {
                    genre: {
                        $regex: keyword,
                        $options: "i",
                    },
                },

            ]
        }

        if (genre) {
            filter.genre = genre;
        }

        if (language) {
            filter.language = language;
        }


        //sorting
        let sortOption = {};

        if (sort == "latest") {
            sortOption = {
                createdAt: -1,
            }
        } else if (sort == "rating") {
            sortOption = {
                ratingAverage: -1
            }
        } else if (sort == "priceLow") {
            sortOption = {
                price: 1
            }
        } else if (sort == "priceHigh") {
            sortOption: {
                price: -1
            }
        }


        //pagination
        const skip = (page - 1) * limit;


        //fetch book
        const books = await Book.find(filter).populate("authorId", "fistname lastname username")
            .sort(sortOption)
            .skip(skip)
            .limit(Number(limit))

        //count books
        const totalBooks = await Book.countDocuments(filter);

        return res.status(200).json({
            success: true,

            currentPage: Number(page),

            totalPages: Math.ceil(
                totalBooks / limit
            ),

            totalBooks,

            books,

        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getSingleBook = async (req, res) => {
    try {
        const { id } = req.params;

        const singleBook = await Book.findById(id).populate(
            "authorId",
            "firstname lastname username bio avatar"
        );

        if (!singleBook) {
            return res.status(404).json({
                success: false,
                message: "No Book Available"
            })
        }

        await Book.findByIdAndUpdate(
            id, {
            $inc: { totalViews: 1 }
        }
        )

        return res.status(201).json({
            success: true,
            message: "Data Found",
            data: singleBook,
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


const updateBook = async (req, res) => {
    try {
        const { id } = req.params

        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            })
        }

        if (book.authorId.toString() !== req.user.userId) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized Access",
            })
        }

        const updateBookData = await Book.findByIdAndUpdate(
            id,
            req.body,

            {
                new: true,

            })

        return res.status(201).json({
            success: true,
            message: "Book Updated Successfully..",
            book: updateBookData

        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const deleteBook = async (req, res) => {
    try {
        const { id } = req.params

        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            })
        }

        if (book.authorId.toString() !== req.user.userId) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized Access"
            })
        }

        await Book.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Book Deleted.."
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getAllPendingBooks = async (req, res) => {
    try {

        const books = await Book.find({
            isApproved: "Pending"
        }).populate("authorId", "fistname lastname username");

        return res.status(200).json({
            success: true,
            total: books.length,
            books
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const approveBook=async(req,res)=>{
    try {
        const {id}=req.params;

        const book=await Book.findById(id);

        if(!book){
            return res.status(400).json({
                success:false,
                message:"Book not found"
            })
        }


        book.isApproved="Approve"

        await book.save();

        return res.status(200).json({
            success:true,
            message:"Approved"
        });


    } catch (error) {
         return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const rejectBook=async(req,res)=>{
    try {
        const {id}=req.params;

        const book=await Book.findById(id);

        if(!book){
            return res.status(400).json({
                success:false,
                message:"Book not found"
            })
        }


        book.isApproved="Reject"

        await book.save();

        return res.status(200).json({
            success:true,
            message:"Rejected"
        });


    } catch (error) {
         return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


module.exports = { uploadBook, getAllBooks, getSingleBook, updateBook, deleteBook ,getAllPendingBooks,approveBook,rejectBook }