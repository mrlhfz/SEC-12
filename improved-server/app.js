const express = require('express');
const app = express();

const usersRouter = require('./routes/users');
const productsRouter = require('./routes/products');

//Middleware
app.use(express.json());

//app.use(function(req, res, next))
app.use("/users", usersRouter);
app.use("/products", productsRouter);

app.listen(3000, () => {
    console.log('Express server listening on port 3000');
})