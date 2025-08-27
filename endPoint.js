const {app} = require('./index');
const {login} = require('./controllers/loginController')
const {register} = require('./controllers/registerController')
const {logout} = require('./controllers/logoutController')
const {sendOtp} = require('./controllers/sendOtpController')
const {newPassword} = require('./controllers/newPasswordController') 
const { addProduct } = require('./controllers/addProductController')
const { deleteProduct } = require('./controllers/deleteProductController')
const { editProduct } = require('./controllers/editProductController')
const { getProducts, getProductById } = require('./controllers/getProductsController')

app.post('/register', register)

app.post('/send-otp', sendOtp)
app.post('/new-password', newPassword)

app.post('/login', login)
app.post('/logout', logout)

app.get('/products', getProducts)
app.get('/products/:id', getProductById)

app.post('/add-product', addProduct)
app.delete('/delete-product/:id', deleteProduct)
app.put('/edit-product/:id', editProduct)