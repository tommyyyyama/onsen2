//loading画面処理
(function(){
const loading = document.getElementById("loading");
const loadimg = document.querySelector("#loading img");
let x=0;
let flag=true;

// function loadrotate(){
//   if(flag){
//   x+=1;
//   loadimg.style.transform = "rotate("+x+"deg)";
//   requestAnimationFrame(loadrotate);
//   }
// }
// loadrotate();

document.ready =()=>{
  loading.style.display = "block";
}
window.onload =()=>{
  loading.style.display="none";
  loading.style.zIndex = "0";
  flag=!flag;
}
}());


//メニュートグル＆メニューボタンアニメの処理
(function(){
const menubtn = document.getElementById("menubtn");
const logo = document.getElementById("logo");
const nav = document.getElementsByTagName("nav");
const li = document.getElementsByTagName("li");
const hammenu = document.querySelectorAll("#hammenu path");
const hamg = document.querySelectorAll("#hammenu g");
const nali = document.getElementsByTagName("a");
let flag = true;

function menubtnclick(){
if(flag){
  nav[0].style.zIndex ="100";
  nav[0].style.opacity ="1";
  for(let i=0;i<li.length;i++){
    if(i<5){
    li[i].style.opacity = "1";
    }
  }
  hamg[0].setAttribute("transform","matrix(0.706946,0.707267,0.707267,-0.706946,-8.31214,19.9657)");
  hammenu[1].setAttribute("d","");
  hamg[1].setAttribute("transform","matrix(-0.706946,0.707267,-0.707267,-0.706946,48.3121,19.9657)");
}
else{
  nav[0].style.opacity ="0";
  for(let i=0;i<li.length;i++){
    if(i<5){
    li[i].style.opacity = "0";
    }
  }
  nav[0].style.zIndex ="0";
  hamg[0].setAttribute("transform","matrix(1,0,0,1,-0.0394289,-10.0253)");
  hammenu[1].setAttribute("d","M3.498,20C19.482,19.969 36.581,20 36.581,20");
  hamg[1].setAttribute("transform","matrix(1,0,0,1,-0.0394289,10.0253)");
};
flag = !flag;
};

menubtn.onclick = menubtnclick;
for(let i=0;i<nali.length;i++){
if(i<5){
nali[i].onclick= menubtnclick;
}
}

logo.onclick =()=>{
if(flag==false){
menubtnclick();
}
}

}());


//ヘッダー画像フェードインアウト
let toploop= function(){
    $(".toppic>p:nth-child(1)").fadeIn(2000);
    setTimeout(function(){
    $(".toppic>p:nth-child(1)").fadeOut(1000);
    },7000);
    setTimeout(function(){
    $(".toppic>p:nth-child(2)").fadeIn(2000);
    },8000);
    setTimeout(function(){
    $(".toppic>p:nth-child(2)").fadeOut(1000);
    },13000);
    setTimeout(function(){
    $(".toppic>p:nth-child(3)").fadeIn(2000);
    },14000);
    setTimeout(function(){
    $(".toppic>p:nth-child(3)").fadeOut(1000);
    },19000);
    setTimeout(toploop,20000)
}
toploop();

//ヘッダーの時間取得
(function(){
const eigyou = document.getElementById("eigyou");
let day = new Date();
let year = day.getFullYear();
let month = day.getMonth()+1;
let date = day.getDate();
let weeknum =day.getDay();
const week =["日","月","火","水","木","金","土"]; 
eigyou.innerHTML = year+"年"+month+"月"+date+"日("+week[weeknum]+")<br>本日の営業時間<br>9:00～23:00";

}());




//#captionのスクロール処理
     //スクロール数値チェッカー
     // window.addEventListener('scroll', function(){
       //        console.log("横スクロール：" + window.scrollX);
      //        console.log("縦スクロール：" + window.scrollY);
     //});
 (function(){
  const caption = document.querySelectorAll("#caption>p");
    
    window.addEventListener('scroll', function(){
        if(250<window.scrollY){
          for(let i=0;i<caption.length;i++){
          caption[i].style.opacity="1";
          }
      }
    });
}());

//お知らせの詳細表示
(function(){
const newsli = document.querySelectorAll("#news li");
const newsview = document.querySelector("#newsview");
const newsp = document.querySelectorAll("#newsview p");
let flag=true;

for(let i=0;i<newsli.length;i++){
  newsli[i].onclick =()=>{
    newsview.style.display ="block";
    setTimeout(function(){
    newsview.style.left="0vw";
    newsview.style.filter="blur(0)";
    for(let j=0;j<newsp.length;j++){
        newsp[j].classList.remove("feon");
        newsp[j].classList.add("feoff");
        newsp[i].classList.add("feon");
        newsp[i].classList.remove("feoff");
       }
    },100);
  }
  newsview.onclick=()=>{
    newsview.style.left="";
    newsview.style.filter="";
  setTimeout(function(){
    newsview.style.display ="";
  },1000);
  }
}
}());


//施設紹介のタブ
(function(){
  const btn= document.querySelectorAll("#fecilities li");
  const facdiv = document.querySelectorAll("#fecilities div");

  for(let i=0;i<btn.length;i++){
    btn[i].onclick= function(){
      for(let j=0;j<facdiv.length;j++){
        facdiv[j].classList.remove("feon");
        facdiv[j].classList.add("feoff");
        facdiv[i].classList.add("feon");
        facdiv[i].classList.remove("feoff");
        btn[j].classList.remove("feonli")
        btn[i].classList.add("feonli")
       }
    }
  }
}());

//お問い合わせのボタンアニメーション
(function(){
const Qtri = document.getElementById("qtab");;
const Q = document.getElementById("question");
const Qbtng = document.querySelectorAll("#qbtn g");
let flag=true;
Qtri.onclick=()=>{
  Q.classList.toggle("qon");
  if(flag){
  Qbtng[0].setAttribute('transform','matrix(0.427466,-0.427466,-0.707107,-0.707107,14.397,32.7099)');
  Qbtng[1].setAttribute('transform','matrix(-0.427369,-0.427563,-0.707267,0.706946,45.8901,4.42919)');
  }
  else{
  Qbtng[0].setAttribute('transform','matrix(0.427466,0.427466,-0.707107,0.707107,14.397,-12.7099)');
  Qbtng[1].setAttribute('transform','matrix(-0.427369,0.427563,-0.707267,-0.706946,45.8901,15.5708)');
  }
  flag=!flag;
}
}());



//#captionのheight取得、リサイズ
let qtab = document.getElementById("qtab").clientHeight;
let form = document.getElementByTagName("form")[0].clientHeight;


