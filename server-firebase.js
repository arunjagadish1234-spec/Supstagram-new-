require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const upload = require('multer')({ storage: require('multer').memoryStorage() });

// NOTE: create firebase-admin.json from your Firebase service account
const admin = require('firebase-admin');
try { const serviceAccount = require('./firebase-admin.json'); admin.initializeApp({ credential: admin.credential.cert(serviceAccount), storageBucket: process.env.FIREBASE_BUCKET }); } catch(e){ console.warn('firebase-admin.json missing - add your service account file'); }

const db = admin.firestore ? admin.firestore() : null;
const bucket = admin.storage ? admin.storage().bucket() : null;

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '20mb' }));
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/hello', (req,res)=>res.json({ok:true}));
app.get('/api/posts', async (req,res)=>{
  if(!db){ return res.json([{ author:'demo', caption:'Demo post', imageUrl:'' }]); }
  const snap = await db.collection('posts').orderBy('createdAt','desc').limit(50).get();
  res.json(snap.docs.map(d=>({ id:d.id, ...d.data() })));
});

app.get('*', (req,res)=> res.sendFile(path.join(__dirname,'..','public','index.html')));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>console.log('Firebase server listening on', PORT));
