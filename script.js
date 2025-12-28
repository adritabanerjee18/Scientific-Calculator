const result = document.getElementById("result");
function show(msg){ result.innerText = msg; }
function a(){ return parseFloat(num1.value); }
function b(){ return parseFloat(num2.value); }
function add(){ show(a()+b()); }
function sub(){ show(a()-b()); }
function mul(){ show(a()*b()); }
function div(){ show(b()==0 ? "Division by zero" : a()/b()); }
function mod(){ show(a()%b()); }
function minimum(){ show(Math.min(a(),b())); }
function maximum(){ show(Math.max(a(),b())); }
function power(){ show(Math.pow(a(),b())); }
function square(){ show(a()*a()); }
function cube(){ show(a()*a()*a()); }
function sqrtNum(){ show(Math.sqrt(a())); }
function absolute(){ show(Math.abs(a())); }
function ceiling(){ show(Math.ceil(a())); }
function floorNum(){ show(Math.floor(a())); }
function roundNum(){ show(Math.round(a())); }
function rintNum() {
    const x = parseFloat(num1.value);
    if (isNaN(x)) {
        show("Please enter a valid number");
        return;
    }
    let rintValue;
    const floor = Math.floor(x);
    const diff = x - floor;
    if (diff < 0.5) {
        rintValue = floor;
    } else if (diff > 0.5) {
        rintValue = floor + 1;
    } else {
        rintValue = (floor % 2 === 0) ? floor : floor + 1;
    }
    show("RINT VALUE = " + rintValue);
}
function randomNum(){ show(Math.random()); }
function sin(){ show(Math.sin(a()*Math.PI/180)); }
function cos(){ show(Math.cos(a()*Math.PI/180)); }
function tan(){ show(Math.tan(a()*Math.PI/180)); }
function sec(){ show(1/Math.cos(a()*Math.PI/180)); }
function cosec(){ show(1/Math.sin(a()*Math.PI/180)); }
function cot(){ show(1/Math.tan(a()*Math.PI/180)); }
function degToRad(){ show(a()*Math.PI/180); }
function radToDeg(){ show(a()*180/Math.PI); }
function log(){ show(Math.log(a())); }
function log10(){ show(Math.log10(a())); }
function antilog(){ show(Math.pow(10,a())); }
function expo(){ show(Math.exp(a())); }
function factorial(){ let f=1; for(let i=1;i<=a();i++) f*=i; show(f); }
function prime(){ let n=a(), flag=true; for(let i=2;i<n;i++) if(n%i===0) flag=false; show(flag?"Prime":"Not Prime"); }
function gcd(){ let x=a(), y=b(); while(y){ [x,y]=[y,x%y]; } show(x); }
function lcm(){ show((a()*b())/gcdVal()); }
function gcdVal(){ let x=a(), y=b(); while(y){ [x,y]=[y,x%y]; } return x; }
function fibonacci(){ let n=a(), f=[0,1]; for(let i=2;i<n;i++) f[i]=f[i-1]+f[i-2]; show(f.join(", ")); }
function hideAllPanels(){
    linear1Panel.style.display="none";
    quadraticPanel.style.display="none";
    linear2Panel.style.display="none";
}
function showLinear1(){ hideAllPanels(); linear1Panel.style.display="block"; }
function showQuadratic(){ hideAllPanels(); quadraticPanel.style.display="block"; }
function showLinear2(){ hideAllPanels(); linear2Panel.style.display="block"; }
function solveLinear1(){
    const a = parseFloat(l1a.value);
    const b = parseFloat(l1b.value);
    if(a===0){ show("Invalid equation"); return; }
    show("x = " + (-b/a));
}
function solveQuadratic(){
    const a = parseFloat(qa.value);
    const b = parseFloat(qb.value);
    const c = parseFloat(qc.value);
    if(a===0){ show("Not quadratic"); return; }
    const D = b*b-4*a*c;
    if(D>0){ show(`x₁=${(-b+Math.sqrt(D))/(2*a)}, x₂=${(-b-Math.sqrt(D))/(2*a)}`); }
    else if(D===0){ show("x="+(-b/(2*a))); }
    else show("No real roots");
}
function solveLinear2(){
    const A1=parseFloat(a1.value), B1=parseFloat(b1.value), C1=parseFloat(c1.value);
    const A2=parseFloat(a2.value), B2=parseFloat(b2.value), C2=parseFloat(c2.value);
    const det=A1*B2-A2*B1;
    if(det===0){ show("No unique solution"); return; }
    const x=(C1*B2-C2*B1)/det;
    const y=(A1*C2-A2*C1)/det;
    show(`x=${x}, y=${y}`);
}