require ('node:dns').setServers(['1.1.1.1','8.8.8.8'])
require('dotenv').config()
const express = require ('express')
const mongoose = require ('mongoose')
const dbConnection = require('./config/dbConnection')
const authRoute = require('./routes/authRoute')
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const { rateLimit, MINUTE } = require('express-rate-limit')
const app = express()

dbConnection()


const limiter = rateLimit({
	windowMs: 15 * MINUTE, 
	limit: 100, 
	standardHeaders: 'draft-8',
	legacyHeaders: false, 
	ipv6Subnet: 56, 
})


app.use(limiter)

app.use(express.json())

app.use('/api/v1/auth', authRoute)

app.use("/api/doc", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.listen(5000,()=>{
    console.log("Server is running")
})