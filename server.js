import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import pg from 'pg';
const { Pool } = pg;
const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : undefined, max: 5, connectionTimeoutMillis: 5000 });
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '12kb' }));
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: 'draft-7', legacyHeaders: false }));
app.use(express.static('.', { extensions: ['html'] }));
app.get('/api/health', async (_req,res) => { try { await pool.query('SELECT 1'); res.json({ok:true}); } catch { res.status(503).json({ok:false}); } });
app.post('/api/testkunden', async (req,res) => {
 const {firstName,lastName,email,phone='',region,consent,website=''} = req.body || {};
 if (website) return res.status(200).json({ok:true});
 const clean=v=>typeof v==='string'?v.trim():'';
 const first=clean(firstName), last=clean(lastName), mail=clean(email).toLowerCase(), tel=clean(phone), area=clean(region);
 if (!first||!last||first.length>80||last.length>80||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)||mail.length>254||tel.length>40||!['Deutschland','Österreich','Schweiz','Andere'].includes(area)||consent!==true)
   return res.status(400).json({error:'Bitte prüfe deine Angaben und bestätige den Datenschutzhinweis.'});
 try {
   await pool.query('INSERT INTO testkunden (first_name,last_name,email,phone,region,consent_at) VALUES ($1,$2,$3,$4,$5,NOW())',[first,last,mail,tel||null,area]);
   return res.status(201).json({ok:true});
 } catch(error) { console.error('Testkunden-Speicherung fehlgeschlagen:',error.code||'database_error'); return res.status(503).json({error:'Die Anmeldung ist momentan nicht verfügbar. Bitte versuche es später erneut.'}); }
});
const port=Number(process.env.PORT||3000);
app.listen(port,()=>console.log('WatAir server listening on port '+port));
