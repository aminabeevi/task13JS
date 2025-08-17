for(row=1;row<=5;row++){
    str = " "
    for(col=1;col<=row;col++){
     if(row==5||col==1||row==col){
        str+="* "
     }
     else{
        str+="  "

     }
    }
    console.log(str)

}