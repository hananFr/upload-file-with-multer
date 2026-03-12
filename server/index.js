import express from 'express';
import { asyncHandler } from './middlewares/asyncHandler.js';
import { csvUpload, uploadImage } from './middlewares/multer.js';
import HttpError from './utils/HttpError.js';
import errorHanding from './middlewares/errorHanding.js';
import csv from 'async-csv';
import cors from 'cors';

const app = express();


app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}));
app.use('/images', express.static('images'))

app.post('/api/upload-form', uploadImage.single('image') ,asyncHandler((req, res) => {
    if(!req.file) throw new HttpError('File not found', 404);
    req.body.imagePath = req.file.path;
    res.status(201).send(req.body);
}))

app.post('/api/upload-csv', csvUpload.single('csv'), asyncHandler(async (req, res) => {
    if(!req.file) throw new HttpError('File not found', 404);
    console.log(req.file.buffer)
    const csvData = req.file.buffer?.toString('utf-8');
    console.log(csvData)
    const reports = await csv.parse(csvData, {columns:true});
    res.status(201).send(reports);
}))


app.use(errorHanding);

app.listen(3002, () => console.log('Listening...'))