const fs=require('fs');
const {BitlyClient}=require('bitly');
const createCsvWriter=require('csv-writer').createObjectCsvWriter;

const BITLY_TOKEN='2189d4921bbf4f0211bbf3e602669ec870f73342';
const bitly=new BitlyClient(BITLY_TOKEN, {});

const urls=[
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


const csvWriter=createCsvWriter({
  path:'shortened_urls.csv',
  header:[
    {
        id:'original',
        title:'Original URL' 
    },
    { 
        id:'shortened',
        title:'Shortened URL' 
    }
  ]
});

async function shortenUrls(urls){
  const records=[];

  for(let i=0;i<urls.length;i++) {
    const original=urls[i];
    try{
      const response=await bitly.shorten(original);
      const shortened=response.link;
      console.log(`${i + 1}.Shortened:${shortened}`);
      records.push({original,shortened });
    } catch(err){
      console.error(`Error shortening URL ${original}:`,err.message);
      records.push({original,shortened:''});
    }
  }

  await csvWriter.writeRecords(records);
  console.log('CSV file saved as shortened_urls.csv');
}

shortenUrls(urls);
