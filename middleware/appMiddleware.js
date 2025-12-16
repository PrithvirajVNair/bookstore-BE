const appMiddleware = (req,res,next)=>{
    console.log("Application inside Middleware");
    next()
}

module.exports = appMiddleware