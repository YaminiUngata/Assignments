function groupObjectsBy(inputArr,key){
    var res=inputArr.reduce((acc,i)=>{
        const masterKey=i[key];
        if(!acc[masterKey]){
            acc[masterKey]=[];
        }
        acc[masterKey].push(i);
        return acc;
    },{});
    return res;
}


const data=[
    {'channel':'A','name':'shoe'},
    {'channel':'A','name':'electronics'},
    {'channel':'B','name':'apparel'},
    {'channel':'C','name':'electronics'}
];
console.log(groupObjectsBy(data,'channel'));