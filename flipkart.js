var arr=["image1","image2","image3","image4","image5","image6","image7","image8"];
var state=0
function rightButton(){
    state++;
    console.log(state)
    if(state<=arr.length-1){
        document.getElementById("displaypromos").style.backgroundImage=`url(../flipkart/promontion/${arr[state]}.webp)`
    }
    else{
        state=0;
        document.getElementById("displaypromos").style.backgroundImage=`url(../flipkart/promontion/${arr[state]}.webp)`
    }
}
function leftButton(){
    state--;
    console.log(state)
    if(state>=0){
        document.getElementById("displaypromos").style.backgroundImage=`url(../flipkart/promontion/${arr[state]}.webp)`
    }
    else{
        state=arr.length-1;
        document.getElementById("displaypromos").style.backgroundImage=`url(../flipkart/promontion/${arr[state]}.webp)`
    }
}
function autoChange(){
    state++;
    console.log(state)
    if(state<=arr.length-1){
        document.getElementById("displaypromos").style.backgroundImage=`url(../flipkart/promontion/${arr[state]}.webp)`
    }
    else{
        state=0;
        document.getElementById("displaypromos").style.backgroundImage=`url(../flipkart/promontion/${arr[state]}.webp)`
    }
}
setInterval(autoChange,3000)