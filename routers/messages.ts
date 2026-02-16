import express from 'express';
import { promises as fs } from 'fs';

const messagesRouter = express.Router();
const path = './messages';

messagesRouter.post('/', async (req, res) => {
    try {
        const datetime = new Date().toISOString();

        const messageData = {
            message: req.body.message,
            datetime: datetime
        };

        const fileName = `${path}/${datetime}.txt`;

        await fs.writeFile(fileName, JSON.stringify(messageData));

        res.send(messageData);
    } catch (e) {
        console.error(e);
        res.status(500).send('Internal Server Error');
    }
});

export default messagesRouter;