var calculate=()=>{
   let tamil= document.writeln("#tamil").value;
   let eng=document.writeln("#english").value;
   let maths= document.writeln("#maths").value;
   let sce=document.writeln("#science").value;
   let ss= document.writeln("#ss").value;
   let marks="";
   let totalmarks=parseInt(tamil)+parseInt(english)+parseInt(maths)+parseInt(sce)+parseInt(ss);
   let average=(totalmarks/500);
    if (average <= 100 && average >= 90) {
      grades = "A+";
}else if(average <= 89 && average >= 80) {
      grades = "A";
}else if(average <= 79 && average >= 70) {
      grades = "B";

}else if(average <= 69 && average >= 60) {
      grades = "C";
}
else if(average <= 59 && average >= 50) {
      grades = "D";
}
else{
    (49>=average)
    grades="F"
}


}