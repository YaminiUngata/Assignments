const XmlParser=require('./parser');
const xmlString = `<profile>
    <name>Yamini</name>
    <age>66</age>
    <email>yaminiungata@gmail.com</email>
    </profile>
    `;

const jsonFromStr = XmlParser.parseXml(xmlString);
console.log('JSON from string:',jsonFromStr);

// 2. Parse XML file
const jsonFromFile = XmlParser.parseFile({ filePath: './sample.xml' });
console.log('JSON from file:',jsonFromFile);
