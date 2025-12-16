// import model 
const books = require("../models/bookModel")
const stripe = require('stripe')(process.env.stripekey);

//add book controller
exports.addBookController = async (req, res) => {
    console.log("Inside book controller");
    console.log(req.body);
    console.log(req.files);
    const { title, author, noofpages, imageURL, price, dPrice, Abstract, publisher, language, isbn, category } = req.body
    console.log(title, author, noofpages, imageURL, price, dPrice, Abstract, publisher, language, isbn, category);

    uploadImg = []
    req.files.map((items) => uploadImg.push(items.filename))
    console.log(uploadImg);
    const email = req.payload
    console.log(email);

    try {
        const existingBook = await books.findOne({ title, userMail: email })
        if (existingBook) {
            res.status(401).json("You already added this book!!!")
        }
        else {
            const newBook = new books({
                title, author, noofpages, imageURL, price, dPrice, Abstract, publisher, language, isbn, category, uploadedImg: uploadImg, userMail: email
            })
            await newBook.save()
            res.status(200).json(newBook)
        }
    }
    catch (err) {
        res.status(500).json(err)
    }
}

// to get home books
exports.getHomeBooksController = async (req, res) => {
    try {
        const allHomebooks = await books.find().sort({ _id: -1 }).limit(4)
        res.status(200).json(allHomebooks)
    }
    catch (err) {
        res.status(500).json(err)
    }
}

// to get a book
exports.getAllBooksController = async (req, res) => {
    const searchKey = req.query.search
    const email = req.body

    console.log(searchKey);
    const query = {
        title: {
            $regex: searchKey, $options: "i"
        },
        userMail: { $ne: email }
    }
    try {
        const allBooks = await books.find(query)
        res.status(200).json(allBooks)
    }
    catch (err) {
        res.status(500).json(err)
    }
}

// to get a particular book
exports.getABooksController = async (req, res) => {
    const { id } = req.params
    console.log(id);


    try {
        const book = await books.findOne({ _id: id })
        res.status(200).json(book)
    }
    catch (err) {
        res.status(500).json(err)
    }
}

// to get all books added by user
exports.getAllUserBooksController = async (req, res) => {
    const email = req.payload
    try {
        const allUserBooks = await books.find({ userMail: email })
        res.status(200).json(allUserBooks)
    }
    catch (err) {
        res.status(500).json(err)
    }
}

// to get all books brought by user
exports.getAllUserBroughtBooksController = async (req, res) => {
    const email = req.payload
    try {
        const allUserBroughtBooks = await books.find({ brought: email })
        res.status(200).json(allUserBroughtBooks)
    }
    catch (err) {
        res.status(500).json(err)
    }
}

// to delete books added by user
exports.deleteAUserBooksController = async (req, res) => {
    const { id } = req.params
    console.log(id);

    try {
        await books.findByIdAndDelete(id)
        res.status(200).json("Delete Successfully")
    }
    catch (err) {
        res.status(500).json(err)
    }
}

// to make payment
exports.makePaymentController = async (req, res) => {
    const { bookDetails } = req.body
    const email = req.payload
    console.log(email);
    
    try {
        const exixtingBook = await books.findByIdAndUpdate(bookDetails._id,
            {
                title: bookDetails.title,
                author: bookDetails.author,
                noofpages: bookDetails.noofpages,
                imageURL: bookDetails.imageURL,
                price: bookDetails.price,
                dPrice: bookDetails.dPrice,
                Abstract: bookDetails.Abstract,
                publisher: bookDetails.publisher,
                language: bookDetails.language,
                isbn: bookDetails.isbn,
                category: bookDetails.category,
                uploadedImg: bookDetails.uploadImg,
                status: "sold",
                userMail: bookDetails.userMail,
                brought: email
            }, { new: true })

        // variables
        const line_items = [{
            price_data: {
                currency: "usd",
                product_data: {
                    name: bookDetails.title,
                    description: `${bookDetails.author} | ${bookDetails.publisher}`,
                    images: [bookDetails.imageURL],
                    metadata: {
                        title: bookDetails.title,
                        author: bookDetails.author,
                        noofpages: `${bookDetails.noofpages}`,
                        imageURL: bookDetails.imageURL,
                        price: `${bookDetails.price}`,
                        dPrice: `${bookDetails.dPrice}`,
                        Abstract: bookDetails.Abstract,
                        publisher: bookDetails.publisher,
                        language: bookDetails.language,
                        isbn: bookDetails.isbn,
                        category: bookDetails.category,
                        status: "sold",
                        userMail: bookDetails.userMail,
                        brought: email
                    },
                    
                },
                unit_amount: Math.round(bookDetails.dPrice*100), // cents
            },
            quantity:1
        }]
        // create stripe checkout session
        const session = await stripe.checkout.sessions.create({
            // purchase using card
            payment_method_types: ['card'],
            // details of products that purchased
            line_items: line_items,
            // make payment
            mode: 'payment',
            // if payment is success - the url of page to shown
            success_url: "https://bookstoreprithviraj.vercel.app/payment-success",
            // success_url: "http://localhost:5173/payment-success",
            // if payment is failed - the url of page to shown
            cancel_url: "https://bookstoreprithviraj.vercel.app/payment-error"
            // cancel_url: "http://localhost:5173/payment-error"
        });
        console.log(session);
        res.status(200).json({url:session.url})
    }
    catch (err) {
        res.status(500).json(err)
    }
}
// ........................ADMIN..............................................

// to get a book
exports.getAllAdminBooksController = async (req, res) => {

    try {
        const allBooks = await books.find()
        res.status(200).json(allBooks)
    }
    catch (err) {
        res.status(500).json(err)
    }
}

// to get a book
exports.approveBooksController = async (req, res) => {
    const { _id, title, Abstract, author, brought, category, dPrice, imageURL, isbn, language, noofpages, price, publisher, status, uploadedImg, userMail } = req.body
    console.log(_id, title, Abstract, author, brought, category, dPrice, imageURL, isbn, language, noofpages, price, publisher, status, uploadedImg, userMail);

    try {
        const existingBook = await books.findByIdAndUpdate({ _id }, { _id, title, Abstract, author, brought, category, dPrice, imageURL, isbn, language, noofpages, price, publisher, status: "approved", uploadedImg, userMail }, { new: true })
        res.status(200).json(existingBook)
    }
    catch (err) {
        res.status(500).json(err)
    }
}