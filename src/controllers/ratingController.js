const Book = require('../models/bookModel')
// const Reader=require('../models/readerModel')
const Rating = require('../models/ratingModel')

const addRating = async (req, res) => {
    try {
        const {
            bookId,
            rating,
            review
        } = req.body;

        // console.log(req.body);
        // console.log(bookId);

        //check book is existing
        const book = await Book.findById(bookId);
        // console.log(book);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            })
        }

        //check existing rating
        const alreadyRated = await Rating.findOne({
            readerId: req.user.userId,
            bookId,
        })

        // console.log(alreadyRated);


        if (alreadyRated) {
            return res.status(400).json({
                success: false,
                message: "You already rated this book"
            })
        }

        //create rating
        await Rating.create({
            readerId: req.user.userId,
            bookId,
            rating,
            review
        });

        //recalculate rating
        const ratings = await Rating.find({
            bookId,
        })

        const totalRatings = ratings.length;

        const average = ratings.reduce(
            (acc, curElem) =>
                acc + curElem.rating,
            0
        ) / totalRatings;

        //update book rating
        await Book.findByIdAndUpdate(
            bookId,
            {
                ratingsAverage: average.toFixed(1),

                totalRatings,
            })

        return res.status(200).json({
            success: true,
            message: "Rating recorded",
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getBookReview = async (req, res) => {
    try {
        const { bookId } = req.params;

        const ratings = await Rating.find({ bookId }).populate(
            "readerId",
            "firstname lastname username avatar"
        ).sort({ createdAt: -1 })

        if (ratings) {
            return res.status(404).json({
                success: false,
                message: "No Ratings"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Data Found",
            Rating: ratings,
        });



    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const deleteOwnReview = async (req, res) => {
    try {
        const { id } = req.params;

        const rating = await Rating.findById(id);

        if (!rating) {
            return res.status(404).json({
                success: false,
                message: "Review not found"
            })
        }

        if (req.user.userId !== rating.readerId.toString()) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized Access"
            })
        }

        await Rating.findByIdAndDelete(id)

        const bookId=((rating.bookId).toString());
        
        //calculate Rating
        const ratings = await Rating.find({bookId})
        console.log("Rating",ratings);
        
        
        const totalRatings = ratings.length;
        
        const average = ratings.reduce(
            (acc, curElem) =>
                acc + curElem.rating,
            0
        ) / totalRatings;
        
        //update book rating
        await Book.findByIdAndUpdate(
            bookId,
            {
                ratingsAverage: average.toFixed(1),
                
                totalRatings,
            })
            
        
        return res.status(200).json({
            success: true,
            messsage: "Rating Deleted"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


module.exports = { addRating, getBookReview, deleteOwnReview }