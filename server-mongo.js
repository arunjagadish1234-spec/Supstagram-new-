require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '20mb' }));
app.use(express.static(path.join(__dirname, '..', 'public')));

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/supstagram';
mongoose.connect(MONGO_URI).then(()=>console.log('Mongo connected')).catch(err=>console.warn('Mongo not connected', err));

const PostSchema = new mongoose.Schema({ author:String, caption:String, imageUrl:String, createdAt:Date });
const Post = mongoose.model('Post', PostSchema);

app.get('/api/posts', async (req,res)=>{ try{ const posts = await Post.find().sort({createdAt:-1}).limit(50); res.json(posts); }catch(e){ res.json([{ author:'demo', caption:'Demo local post', imageUrl:'' }]); } });

app.get('*', (req,res)=> res.sendFile(path.join(__dirname,'..','public','index.html')));

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>console.log('Mongo server listening on', PORT));
