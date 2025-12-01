 
 const Product=require('../models/Product.js')

//create Product
const createProduct=async(req,res)=>{
    try{
        const product=await Product.create(req.body)
        res.status(201).json(product)
    }catch(error){
        res.status(400).json({error:error.message})
    }
}

//Read a single product
const getProductById=async(req,res)=>{
    try{
        const product=await Product.findById(req.params.id)
        if(!product) return res.status(404).json({error:"Product not found"})
        res.json(product)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

//Update a Product
const updateProduct=async(req,res)=>{
    try{
        const updatedProduct=await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )
        if(!updatedProduct) return res.status(404).json({error:"Product not found"})
            res.json(updatedProduct)
    }catch(error){
        res.status(400).json({error:error.message})
    }
}

//Delete a Product
const deleteProduct=async(req,res)=>{
    try{
        const removeProduct=await Product.findByIdAndDelete(req.params.id)
        res.json(`Removed product: ${removeProduct.name}`)
    }catch(error){
        res.status(404).json({error:error.message})
    }
}

//Get all Products
const getAllProduct=async(req,res)=>{
    try{
        //Extract query params
        const {category,minPrice,maxPrice,sortBy,page,limit}=req.query;

        //Filter Object
        let filter={}
        if(category)filter.category=category;
        if(minPrice||maxPrice){
            filter.price={}
            if(minPrice) filter.price.$gte=Number(minPrice)
            if(maxPrice) filter.price.$lte=Number(maxPrice)
        }
        
        //Build sort object
        let sort={}
        if(sortBy=='price_asc') sort.price=1;
        else if(sortBy=='price_desc') sort.price=-1;

        //Handle Pagination
         const pageNumber=Number(page)||1;
         const pageSize=Number(limit)||10;
         const skip=(pageNumber-1)*pageSize;

         //Executes query
        const products=await Product.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(pageSize)
        //Send response
        res.send(products)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}



module.exports={createProduct,getAllProduct,getProductById,updateProduct,deleteProduct}