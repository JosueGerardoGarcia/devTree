import type { CorsOptions } from "cors"

export const corsConfig: CorsOptions = {
    origin: function (origin, callback) {
        const whiteList = []
        whiteList.push(process.env.FRONTEND_URL);
        if (process.argv[2] === '--api') {
            whiteList.push(undefined)
        }
        if (whiteList.includes(origin)) {
            console.log('permitir conexión')
            callback(null, true)
        } else {
            console.log('Denegar conexión')
            callback(new Error('Error de cors'))
        }
    }
}