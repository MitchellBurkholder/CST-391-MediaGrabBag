// imports the express function for creating a express web app
import express, { type Request, type Response} from 'express';
import productRouter from './product/product.routes.ts';
import helmet from 'helmet';
import cors from 'cors';
import logger from './middleware/middleware.ts';
import dotenv from 'dotenv';

dotenv.config({path: "/home/grim/code/MediaGrabBag/.env"});

// creates a new express app
const app = express();
const port = process.env.PORT;

// enable all CORS Request
app.use(cors());

//Parse JSON bodies
app.use(express.json());
//Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

//adding set of security middleware
app.use(helmet());

if(process.env.NODE_ENV == 'development'){
  app.use(logger);
  console.log(process.env.GREETING + 'in dev mode');
}

app.get('/',(req: Request, res: Response) => {
    res.send('<h1>Welcome MediaGrabBag<h1/>');
});

app.use('/', [productRouter]);

// listens for any connections to the port, and displays a console 
// saying that it is listening
app.listen(port, () => {
    console.log('Example app listening at http://localhost:${port}')
});
