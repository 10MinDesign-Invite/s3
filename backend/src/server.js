
import express from "express"
import cors from 'cors'
import { createPresignedUrlWithClient } from "./helpers/createPresignedUrlWithClient.js"
import { v4 as uuidv4 } from 'uuid';
import { BUCKET_NAME } from "./config/env.js";

const app = express()
const port = 3001
app.use(cors())
app.use(express.json())
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.post('/api/get-presigned-url',async (req, res) => {
  const { fileName } = req.body;
  const uniqueFileName = uuidv4()+fileName;
  const url = await createPresignedUrlWithClient({bucket:`${BUCKET_NAME}`,key:uniqueFileName});  
  res.send({uniqueFileName,url:`${url}`});
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
