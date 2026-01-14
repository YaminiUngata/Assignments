function SortArray(arr){
    this.originalArray=arr;
    function sortArray(array){
        return array.slice().sort((a,b)=>a-b);
    }

    this.getSortedArray=function(){
        return sortArray(this.originalArray);
    }
}

function SortObjectArray(array,key){
    SortArray.call(this,array);
    this.key=key;

    this.getSortedArray=function(){
        return this.originalArray.slice().sort((a,b)=>a[this.key]-b[this.key]);
    };

}

const numArr=new SortArray([5,3,7,6,1,9]);
console.log(numArr.getSortedArray());
const objArr=new SortObjectArray([
    {'id':64,'name':'rushi'},
    {'id':62,'name':'ram'},
    {'id':68,'name':'sri'},
    {'id':23,'name':'joey'}
],'id');
console.log(objArr.getSortedArray())