const fs=require('fs');
const request=require('request');
const url='https://www.google.com';
const outputFile='google.html';

request(url,(error,response,body) => {
  if(error){
    console.error('Error fetching page:',error);
    return;
  }
  if(response.statusCode===200){
    fs.writeFileSync(outputFile,body);
    console.log('Google homepage saved to',outputFile);
  }else{
    console.log('Failed to fetch page. Status:',response.statusCode);
  }
});
