import mongose from 'mongoose'
import colors from 'colors'
export const connectDB = async () => {
    try {
        const url = process.env.MONGO_URI;
        const { connection } = await mongose.connect(url);
        const url2 = `${connection.host}:${connection.port}`;
        console.log(colors.green.bold(`Mongo DB conectado en:  ${url2}`));
    } catch (error) {
        console.log(colors.red.bold(error.message));
        process.exit(1);
    }
}