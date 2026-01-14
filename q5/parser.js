const fs=require('fs');
const xmlParser=require('xml-parser');

const XmlParser={

    parseXml:(xmlString,options={})=>{
        return xmlParser(xmlString);
    },
    parseFile:(options)=>{
        const filepath=options;
        try{
            if(!fs.existsSync(filepath)){
                console.error("file not found:',filepath");
                return null;
            }
            const xmlXontent=fs.readFileSync(filepath,'utf8');
            return XmlParser.parseXml(xmlContent);
        }catch(err){
            console.error("error in parsing the file: " + err);
            return null;
        }
    }

}

module.exports = XmlParser;