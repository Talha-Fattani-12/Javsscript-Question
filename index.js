// Question
var arrN = [2, 6, 8, 10, 12, 15, 20, 4, 70, 78, 89, 98];
var largest=[0];

    for (var i=0; i < arrN.length; i++) {
        if(arrN[i] > largest){
            largest=arrN[i];
        }
    }
    console.log("Largest Number in an array ", largest);


    // Question

    var arrNum = [2, 6, 1, 5, 8, 10, 12, 14, 13, 16, 17, 19, 20];
    var arr2 = 0;


    for (var i =1; i <= arrNum.length; i++){
        if(arrNum[i] %2== 0){
            console.log("Even Number",arrNum[i])
            arr2++;
        }
    }
    console.log("Even Number are", arr2)


    // Question

    var arrNum = [2,6,5,8,10,12,14,13,16,17,19,20];

    for(var i= arrNum.length-1; i>= 0; i--){
        console.log("Reverse Array",arrNum[i]);
    }


    var character = ["Apple","Mango","Orange","Banana","Grapes","Banana","orange"];
    var arrchar=[];

    for (var i=0; i < character.length; i++){

        if(character.indexOf(character[i])==i){
            arrchar.push(character[i]);
        }

    }
    console.log(arrchar);



    // Question

    var arrNum = [20,25,22,50,100];
    var sum =0;
    for(var i=0; i < arrNum.length; i++ ){
        sum =sum + arrNum[i];
    }
console.log("Total Sum in Array:", sum);



   // Question

   var Alpha =['a','b','c','d','e','f','g','h','i','k','m','n','o'];
   var vowels= [];

   for(var i =0; i <Alpha.length; i++) {
    if(Alpha[i]=='a'||  Alpha[i]=='e'||  Alpha[i]=='i'||  Alpha[i]=='o'||  Alpha[i]=='u'){
      vowels.push(Alpha[i]);
    }
   }
   console.log("Total vowels:", vowels);





