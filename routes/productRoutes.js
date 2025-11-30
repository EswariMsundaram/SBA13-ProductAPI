const express=require('express')
const {createProduct,getAllProduct,getProductById,updateProduct,deleteProduct}=require("../controllers/productControllers")
const router=express.Router()

//create
router.post('/api/products', createProduct)

//get/retrieve product by id
router.get('/api/products/:id', getProductById)


//update
router.put('/api/products/:id',updateProduct)


//delete
router.delete('/api/products/:id',deleteProduct)

//get all products
router.get('/api/products', getAllProduct)

module.exports=router;