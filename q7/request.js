const fs=require('fs');
const request=require('request');

const url='https://www.google.com';
const outputFile='google_streamed.html';
const fileStream=fs.createWriteStream(outputFile);
const req = request.get(url);

req.pipe(fileStream);
req.on('response',(response)=>{
  console.log('Status code:',response.statusCode);
  console.log('Content type:',response.headers['content-type']);
});

req.on('error',(err)=>{
  console.error('Request error:',err);
});

fileStream.on('finish',()=>{
  console.log('File download completed:',outputFile);
});

fileStream.on('error',(err)=>{
  console.error('File write error:',err);
});
