

const {UsersData} = require('../models/users')
const {tokenData} = require('../models/tokens')
const {Product} = require('../models/products')


const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        if (!id) {
            return res.status(400).json({ message: 'Product ID is required' });
        }

        const userToken = await tokenData.findOne({ userId });
        if (!userToken) {
            return res.status(401).json({ message: 'must be logged in to delete a product' });
        }

        const user = await UsersData.findById(userId);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ message: 'Forbidden' });
        }

        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = { deleteProduct };