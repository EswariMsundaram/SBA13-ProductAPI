const express=require('express')
const {createProduct,getAllProduct,getProductById,updateProduct,deleteProduct}=require("../controllers/productController")
const router=express.Router()

//create
router.post('/', createProduct)

//get/retrieve product by id
router.get('/:id', getProductById)


//update
router.put('/:id',updateProduct)


//delete
router.delete('/:id',deleteProduct)

//get all products
router.get('/', getAllProduct)

module.exports=router;