import express from 'express';
import type { NextFunction, Request, Response } from 'express';

const app = express();
const port = 8000;
const router = express.Router();

app.use(express.json());

app.use((req: Request, res: Response, next: NextFunction) => {
    const timestamp = Date.now();
    console.log(`${req.method} ${req.url} - ${timestamp}`);
    next();
});

app.get('/', (req: Request, res: Response) => {
    res.send('Welcome to the Classroom API');
});

app.use('/api/v1/subjects', router);

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});