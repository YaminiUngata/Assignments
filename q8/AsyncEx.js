const fs=require('fs');
const path=require('path');
const zlib=require('zlib');
const request=require('request');

const images=[
  'http://sousmonarbre.com/qphj/bd963843d2239ed78aa6f7b0a36b537d/qdp/shapely-table-mat-design-office-bay-decoration-mes-at-work-decorating-ideas-office-decoration-mes-design-ideas-cream-wall-paint-decoration-messroom-wooden-laminate-ing-tosca-color__office-decorating-ideas.jpg',
  'https://doodleart.redbull.com/assets/managed/entries/processed/sm/367010617181759_36211000.jpg',
  'https://www.justcolor.net/wp-content/uploads/sites/1/nggallery/doodle-art-doodling/coloring-page-adults-doodle-art-rachel.jpg',
  'https://i.pinimg.com/originals/e5/55/a3/e555a39ca5457a079a9bcce59f61f8d5.jpg',
  'http://canhotopazelite.info/wp-content/uploads/2018/08/office-bay-decoration-themes-with-office-bay-decoration-themes-elegant-yet-fun-office-bay-decoration-14.jpg',
  'https://i.pinimg.com/originals/ef/4c/91/ef4c91fb73e61e19211a0589187ccaa6.jpg',
  'https://static.vecteezy.com/system/resources/previews/000/107/464/non_2x/huge-doodle-vector-pack.jpg',
  'https://i.ytimg.com/vi/O5u1apUkYV0/maxresdefault.jpg',
  'https://media.glassdoor.com/l/e9/c1/7a/84/independence-day-celebration.jpg'
];


function downloadAndCompress(url,index,folderPath) {
  return new Promise((resolve, reject)=>{
    console.log(`Downloading image index: ${index}`);
    const fileName=`image_${index+1}${path.extname(url).split('?')[0]}.gz`;
    const filePath=path.join(folderPath,fileName);

    if(!fs.existsSync(folderPath)){
      fs.mkdirSync(folderPath,{recursive:true});
    }
    
    const writeStream=fs.createWriteStream(filePath);
    const gzip=zlib.createGzip();

    request.get(url)
      .on('error',(err)=>reject(err))
      .pipe(gzip)
      .pipe(writeStream)
      .on('finish',()=>{
        console.log(`Saved compressed image: ${filePath}`);
        resolve();
      })
      .on('error',(err)=>reject(err));
  });
}

async function processImages(){
  const maxPerFolder=5;
  let folderIndex=1;

  const promises=images.map((url,index)=>{
    const folderName=`images_folder_${Math.floor(index/maxPerFolder)+1}`;
    return downloadAndCompress(url, index, folderName);
  });

  await Promise.all(promises);
  console.log('All images downloaded and compressed!');
}

processImages().catch(err=>console.error(err));
