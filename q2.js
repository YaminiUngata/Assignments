function MetadataParser(version,channel,keyField){
    var _version=version;
    _channel=channel;
    _keyField=keyField;
    this.getVersion=function(){
        return _version;
    }
    this.getChannel=function(){
        return _channel;
    }
    this.getKeyField=function(){
        return _keyField;
    }
    this.setVersion=function(version){
        _version=version;
    }
    this.setChannel=function(channel){
        _channel=channel;
    }
    this.setKeyField=function(keyField){
        _keyField=keyFields
    }
    this.getKeyFields=function(inputArr){
        result=[];
        for(let i=0;i<inputArr.length;i++){
            if(inputArr[i][_keyField]!==undefined)
            result.push(inputArr[i][_keyField]);
        }
        return result;
    }
}

var obj=new MetadataParser('1.0',"Joey","channel");
var data=[
    {channel:'A'},
    {channel:'B'},
    {channel:'C'}
];
console.log(obj.getKeyFields(data));