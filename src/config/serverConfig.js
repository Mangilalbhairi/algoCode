const dotenv = require("dotenv")

dotenv.config()

module.exports = {
    PORT : process.env.PORT,
    ATLAS_URL : process.env.ATLAS_URL,
    DEV_ENV : process.env.DEV_ENV
}