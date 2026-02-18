const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`)

    if (req.method === 'POST' || req.method === 'PUT') {
        console.log('Body:', req.body)
    }


    next()
}

module.exports = logger
