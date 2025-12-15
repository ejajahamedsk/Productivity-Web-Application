function openfeatures(){
    var allelem = document.querySelectorAll('.elem')
var fullelempage = document.querySelectorAll('.fullelem')
var fullelempagebackbtn = document.querySelectorAll('.fullelem .back')

allelem.forEach(function(elem){
    elem.addEventListener('click',function(){
        fullelempage[elem.id].style.display = 'block'
    })
})

fullelempagebackbtn.forEach(function(back){
    back.addEventListener('click', function(){
        fullelempage[back.id].style.display = 'none'
    })
})
}
openfeatures()


let form = document.querySelector('.addtask form')
let taskinput = document.querySelector('.addtask form input')
let taskdetailsinput = document.querySelector('.addtask form textarea')
let taskcheckbox = document.querySelector('.addtask form #check')


var currenttask = []
if(localStorage.getItem('currenttask')){
    currenttask = JSON.parse(localStorage.getItem('currenttask'))
}else{
    console.log('nahi ho raha hai bhai ');

}



function rendertask(){
    var allltask = document.querySelector('.alltask');
var sum = '';

currenttask.forEach(function (elem) {
    sum += `
        <div class="task">
            <h5>${elem.task} <span class=${elem.imp}>imp</span></h5>
            <button>Mark as Complete</button>
        </div>
    `;
});

allltask.innerHTML = sum;

}
rendertask()

form.addEventListener('submit', function(e){
    e.preventDefault();
    currenttask.push({
        task:taskinput.value,
        details:taskdetailsinput.value,
        imp:taskcheckbox.checked})
        localStorage.setItem('currenttask',JSON.stringify(currenttask))
        taskinput.value = ''
        taskdetailsinput.value = ''
        taskcheckbox.checked = false
    rendertask()
}
)