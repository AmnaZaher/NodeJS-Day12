const {UsersData} = require('../models/users')
const {tokenData} = require('../models/tokens')
const {Product} = require('../models/products')

const addProduct = async (req, res) => {
    try {
        const {username} = req.body;

    if (!username) {
        return res.json({message: "Username required"})
    }

    const getUser = await UsersData.findOne({username});
    if (!getUser) {
        return res.json({message: "User not found"})
    }

    const userToken = await tokenData.findOne({userId: getUser._id});
    if (!userToken) {
        return res.json({message: "must be logged in to add a product"})
    }

    if (getUser.role !== 'admin') {
        return res.json({message: "Access denied. Admins only"})
    }

    const {title, description, price, quantity} = req.body;
    if (!title || !description || !price || !quantity) {
        return res.json({message: "All fields are required"})
    }

    const newProduct = new Product({title, description, price, quantity});
    await newProduct.save();
    res.json({message: "Product added successfully", product: newProduct});
} catch (error) {
    console.error(error);
    res.status(500).json({message: "Internal server error"});
}
}

module.exports = { addProduct };