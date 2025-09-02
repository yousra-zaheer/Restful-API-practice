import express from 'express';

const app = express();
const port = 3000;
app.use(express.json());


app.get('/',(req,res)=>{
  res.send('Hello Express')
})

  //get all products
  app.get('/api/products',(req,res)=>{
    const products=[
        {id:1,name:'laptop',price:60000},
        {id:2,name:'mobile',price:30000},
        {id:3,name:'tablet',price:40000}
    ]
    res.status(200).json({products})
  })

  //get a single product by id
  app.get('/api/products/:id',(req,res)=>{
     const products=[
        {id:1,name:'laptop',price:60000},
        {id:2,name:'mobile',price:30000},
        {id:3,name:'tablet',price:40000}
    ]
    const product=products.find(p=> p.id=== Number(req.params.id))
    if(!product){
        res.status(404).json({message:'product not found'})
    }
    res.status(200).json(product)
  })

  //create a new product
  app.post('/api/products',(req,res)=>{
    const newproduct=req.body
    newproduct.id=Date.now()
    res.status(201).json(newproduct)
  })

  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });