let isopen=false;
let notify=false;
let tasks=[];
let category='';
let period='';
let custom=[];

const left=document.getElementById('todo-left');
const search=document.getElementById('todo-search');
const qidiruv=document.getElementById('search-input');
const letter=document.getElementById('todo-letter');
const work=document.getElementById('todo-work');
const lupa=document.getElementById('fa-search');
const x=document.getElementById('fa-times');
const container=document.getElementById('todo-main3');
const matn=document.getElementById('todo-backround');
const btn=document.getElementById('close-btn');
const svbtn=document.getElementById('save-btn');
const bellon=document.getElementById('fa-bell-on');
const bellof=document.getElementById('fa-bell-off');
const tanla=document.getElementById('tanlov');
const list=document.getElementById('task-list');
const task=document.getElementById('task-name');
const time=document.getElementById('task-time');
const kalendar=document.getElementById('task-date');
const bars=document.getElementById('fa-bars');
const aside=document.getElementById('aside-main');
const deleted=document.getElementById('aside-x')
const asos=document.getElementById('head-main');
const day=document.getElementById('daily');
const ish=document.getElementById('worker');
const oqish=document.getElementById('student');
const sport=document.getElementById('sport');
const yil=document.getElementById('year');
const oy=document.getElementById('month');
const calendar=document.getElementById('week');
const plyus=document.getElementById('plyus');
const plus=document.getElementById('fa-plus');
const kategoriya=document.getElementById('category');
const sozlamalar=document.getElementById('fa-gear');
const aside2=document.getElementById('aside-container');


search.addEventListener('click',()=>{
    isopen=!isopen;
    if(isopen){
        qidiruv.classList.add('active');
        letter.classList.add('letter-hide');
        work.classList.add('hidden');
        bars.classList.add('hidden');
    } else{
        qidiruv.classList.remove('active');
        letter.classList.remove('letter-hide');
        work.classList.remove('hidden');
        bars.classList.remove('hidden');
    };

    if(isopen){
        lupa.classList.add('hidden');
        x.classList.remove('hidden');
    } else {
        lupa.classList.remove('hidden');
        x.classList.add('hidden');
    };

});

qidiruv.addEventListener('input', function(){
    const qidiruv2=qidiruv.value.toLowerCase().trim();
    const minicont=document.querySelectorAll('.minicontainer');

    minicont.forEach(function(mini){
        const next=mini.querySelector('h2').textContent.toLowerCase().trim();

        if (next.includes(qidiruv2)){
            mini.classList.remove('hidden');
        } else{
            mini.classList.add('hidden');
        }
    });
});

x.addEventListener('click',()=>{
    qidiruv.value='';
});


tanla.addEventListener('click',()=>{
    notify=!notify;
    if (notify){
        bellof.classList.add('hidden');
        bellon.classList.remove('hidden');
    } else {
        bellof.classList.remove('hidden');
        bellon.classList.add('hidden');
    }
});

work.addEventListener('click',()=>{
        bars.classList.add('hidden');
        lupa.classList.add('hidden');
        container.classList.remove('hidden');
        work.classList.add('hidden');
        matn.classList.add('hidden');
        console.log('yoniq');
        category='';

        period='kunlik';
        time.classList.remove('hidden');
        kalendar.classList.add('hidden');
        task.value=''
        time.value=''
});
    

btn.addEventListener('click',()=>{
        container.classList.add('hidden');
        work.classList.remove('hidden');
        lupa.classList.remove('hidden');
        bars.classList.remove('hidden');
        
        if (tasks.length===0){
            matn.classList.remove('hidden');
        };
});

svbtn.addEventListener('click',()=>{
    if (period==='kunlik'){
        if (task.value===''||time.value===''){
            return alert('to\'liq kiriting!')
        }
        } else{
            if (task.value===''||kalendar.value===''){
                return alert('to\'liq kiriting!');
            }
    };  

    container.classList.add('hidden');
    work.classList.remove('hidden');
    lupa.classList.remove('hidden');
    bars.classList.remove('hidden');
    
    tasks.push({nom: task.value, vaqt:time.value });
    console.log(tasks);
    const div=document.createElement('div');
    div.classList.add('minicontainer');
    div.innerHTML = `
  <div class="in-minicontainer">
    <i class='fas fa-times joystick'></i>
    <h4 class='task-category'>${category}</h4>
    <h2 class="shart">${task.value}</h2>
    <h4 class="vaqt">${time.value}</h4>
    <h4 class="vaqt">${kalendar.value}</h4>
  </div>`;
  const delbtn=div.querySelector('.joystick');
  delbtn.addEventListener('click',()=>{
    div.remove();
    if (list.children.length===0){
        matn.classList.remove('hidden');
    } 
});
console.log(delbtn);
  list.appendChild(div); 
     task.value=''
     time.value=''
     category=''
});

bars.addEventListener('click',()=>{
    aside.classList.remove('closed');
    work.classList.add('hidden');
    lupa.classList.add('hidden');
});

deleted.addEventListener('click',()=>{
    aside.classList.add('closed');
    work.classList.remove('hidden');
    lupa.classList.remove('hidden');
    if (period==='kunlik'){
        kalendar.classList.add('hidden');
        time.classList.remove('hidden');
    } else{
        kalendar.classList.remove('hidden');
        time.classList.add('hidden');
    }
    task.value=''
    time.value=''
    kalendar.value=''
});

asos.addEventListener('click',()=>{
    aside.classList.add('closed');
    lupa.classList.remove('hidden');
    work.classList.remove('hidden');
    task.value=''
    time.value=''
    kalendar.value=''
});

day.addEventListener('click',()=>{
    period='kunlik';
        time.classList.remove('hidden');
        kalendar.classList.add('hidden');
    aside.classList.add('closed');
    container.classList.remove('hidden');
    work.classList.add('hidden');
    matn.classList.add('hidden');
    bars.classList.add('hidden');
    task.value=''
    time.value=''
});

ish.addEventListener('click',()=>{
    container.classList.remove('hidden');
    work.classList.add('hidden');
    matn.classList.add('hidden');
    aside.classList.add('closed');
    bars.classList.add('hidden');
  
    category='ish uchun';

    if (period==='kunlik'){
        kalendar.classList.add('hidden');
        time.classList.remove('hidden');
    } else{
        kalendar.classList.remove('hidden');
        time.classList.add('hidden');
    }
        task.value=''
        time.value=''
        kalendar.value=''
});

oqish.addEventListener('click',()=>{
    container.classList.remove('hidden');
    work.classList.add('hidden');
    matn.classList.add('hidden');
    aside.classList.add('closed');
    bars.classList.add('hidden');
  
    category='oqish uchun';
    if (period==='kunlik'){
        kalendar.classList.add('hidden');
        time.classList.remove('hidden');
    } else{
        kalendar.classList.remove('hidden');
        time.classList.add('hidden');
    }
        task.value=''
        time.value=''
        kalendar.value=''
});

sport.addEventListener('click',()=>{
    container.classList.remove('hidden');
    work.classList.add('hidden');
    matn.classList.add('hidden');
    aside.classList.add('closed');
    bars.classList.add('hidden');
    task.value=''
    time.value=''
  
    category='sport uchun';
    if (period==='kunlik'){
        kalendar.classList.add('hidden');
        time.classList.remove('hidden');
    } else{
        kalendar.classList.remove('hidden');
        time.classList.add('hidden');
    }
    task.value=''
    time.value=''
    kalendar.value=''
});

calendar.addEventListener('click',()=>{
    period='haftalik';
        time.classList.add('hidden');
        kalendar.classList.remove('hidden');
    container.classList.remove('hidden');
    work.classList.add('hidden');
    matn.classList.add('hidden');
    aside.classList.add('closed');
    bars.classList.add('hidden');
    task.value=''
    kalendar.value=''
});

oy.addEventListener('click',()=>{
    period='oylik';
        time.classList.add('hidden');
        kalendar.classList.remove('hidden');
    container.classList.remove('hidden');
    work.classList.add('hidden');
    matn.classList.add('hidden');
    aside.classList.add('closed');
    bars.classList.add('hidden');
    task.value=''
    kalendar.value=''
});

yil.addEventListener('click',()=>{
    period='yillik';
        time.classList.add('hidden');
        kalendar.classList.remove('hidden');
    container.classList.remove('hidden');
    work.classList.add('hidden');
    matn.classList.add('hidden');
    aside.classList.add('closed');
    bars.classList.add('hidden');
    task.value=''
    kalendar.value=''
});

plus.addEventListener('click',()=>{
    console.log('bosildi');
    if (kategoriya.value===''){
        return;
    } else if(custom.length>=3){
        return alert("maksimal 3 ta kategoriya qo'shishingiz mumkin!");
    } else if(custom.includes(kategoriya.value)){
        return;
    };
    const name=kategoriya.value;
    custom.push(name);
    const yangi=document.createElement('h4');
    yangi.textContent=name;
    yangi.classList.add('weekend');

    yangi.addEventListener('click',()=>{
    category=name;
    container.classList.remove('hidden');
    work.classList.add('hidden');
    matn.classList.add('hidden');
    aside.classList.add('closed');
    task.value = ''
    time.value = ''
    kalendar.value=''
});
aside2.insertBefore(yangi, plyus);
kategoriya.value=''
});

