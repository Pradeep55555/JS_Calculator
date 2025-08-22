var value1='' ;
var value2='';
var oprator = '0';
var final='' ;

function dis(val) { 
    // let check = document.getElementById('result').value ;
    // if((check===undefined) && ((val==='+') ||(val==='-') || (val==='*') || (val==='/'))){
    //     alert("First You Have Enter Any Value Then Enter Operator ");
    //     return
    // }
    if(val==='/' || val==='*' || val==='-' || val==='+'){
        value1 = eval(document.getElementById("result").value) ;
        document.getElementById("t1").value += " " + value1 + " ";
        document.getElementById("result").value = "" ; 
        document.getElementById("result").value = val ; 
        if((oprator!=='0') && ((val==='/') || (val==='*') || (val==='-') || (val==='+'))){
            oprator = '0'; 
            value1 = ''; 
            value2 = ''; 
            final = ''; 
            document.getElementById("result").value = "" ;
            document.getElementById("t1").value += "Wrong Value" + "\n" ;
            alert("First Solve The Given Values And Then Click On Operator ");
            return;
        }                  
        oprator = document.getElementById("result").value ; 
                         
    }
    else{
        let temp = document.getElementById("result").value ;            
        if(temp==='/' || temp==='*' || temp==='-' || temp==='+'){
            document.getElementById("result").value = "" ;
            document.getElementById("t1").value += temp;
        }
        document.getElementById("result").value += val ;
    }
} 
function clr() { 
    document.getElementById("result").value = "" ;
} 
function clrHistory() { 
    document.getElementById("t1").value = "" ;
} 
function equal(){
    value2 = eval(document.getElementById("result").value) ;
    document.getElementById("t1").value += " " + value2;
    final = eval(`value1 ${oprator} value2`);
    document.getElementById("result").value = final.toFixed(2); /// up to 2 decimal places
    document.getElementById("t1").value += " = " + final.toFixed(2) + "\n";
    value1 = '';
    value2 = '';
    final  = '';
    oprator= '0';
}