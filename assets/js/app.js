const C1=console.log

const stdContainer=document.getElementById('stdContainer')
const stdForm=document.getElementById('stdForm')
const fnameControl=document.getElementById('fname')
const lnameControl=document.getElementById('lname')
const emailControl=document.getElementById('email')
const contactControl=document.getElementById('contact')
const addStdBtn=document.getElementById('addStdBtn')
const updateStdBtn=document.getElementById('updateStdBtn')

let stdArray = [
    {
        fname: 'jhon',
        lname: 'Doe',
        email: 'jd@gmail.com',
        contact: '1234567890',
        stdId: 'k158d6352-0629-463d-b032-be9dfbd734567'
    },
    {
        fname: 'May',
        lname: 'Doe',
        email: 'May@gmail.com',
        contact: '09867667890',
        stdId: 'j2345678952-0629-463d-b032-be9dfbd734567'
    },
    {
        fname: 'june',
        lname: 'Doe',
        email: 'june@gmail.com',
        contact: '1234543790',
        stdId: 'k158d6352-98756-463d-b032-be9dfbd734567'
    }
];




if(localStorage.getItem('stdArray')){
    stdArray=JSON.parse(localStorage.getItem('stdArray'))
}

const uuid=()=>{
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace (/[xy]/g ,(character)=>{
        const random=(Math.random()*16|0);
        const value=character==='x'
        ? random
        : (random & 0x3 | 0x8);
        return value.toString(16); 
    
    })
}

function onCreate(arr){
    let result='';
    arr.forEach((std,i)=>{
        result +=`   <tr id="${std.stdId}">
                        <td>${i+1}</td>
                        <td>${std.fname} ${std.lname}</td>
                        <td>${std.email}</td>
                        <td>${std.contact}</td>
                        <td>  <i onclick="onEdit(this)" 
                        role="button" 
                        class="fa-solid fa-pen-to-square fa-2x text-success"  ></i>
                       </td>
                        <td><i  onclick="onRemove(this)" 
                        role="button" 
                        class="fa-solid fa-trash-can-arrow-up fa-2x text-danger"></i></td>
                    </tr>`
    })
stdContainer.innerHTML=result;

}
onCreate(stdArray)



function onSubmit(eve){
    eve.preventDefault()

    let NEW_STD={
        fname:fnameControl.value,
        lname:lnameControl.value,
        email:emailControl.value,
        contact:contactControl.value,
        stdId:uuid()
    }

    
    stdArray.push(NEW_STD)

    localStorage.setItem('stdArray',JSON.stringify(stdArray))

    let tr=document.createElement('tr')
    tr.id=NEW_STD.stdId
    tr.innerHTML=`
                   
                        <td>${stdArray.length}</td>
                        <td>${NEW_STD.fname} ${NEW_STD.lname}</td>
                        <td>${NEW_STD.email}</td>
                        <td>${NEW_STD.contact}</td>
                        <td>  <i onclick="onEdit(this)" 
                        role="button"  
                        class="fa-solid fa-pen-to-square fa-2x text-success"  ></i>
                       </td>
                        <td><i onclick="onRemove(this)" 
                        role="button"
                        class="fa-solid fa-trash-can-arrow-up fa-2x text-danger"></i></td>
                       
    `

    stdContainer.append(tr)
    stdForm.reset()

}


function onRemove(ele){
   let REMOVE_ID=ele.closest('tr').id
 
   let getConfirm=confirm(
    `Are you sure you want to remove ${REMOVE_ID}`
   )
   if(getConfirm){
    let getIndex=stdArray.findIndex(std=>{
        return std.stdId===REMOVE_ID
    })

    let REMOVED_STD=stdArray.splice(getIndex,1)
   
    localStorage.setItem('stdArray',JSON.stringify(stdArray))
    ele.closest('tr').remove()
     let allTrs = document.querySelectorAll('#stdContainer tr')
    allTrs.forEach((tr,i) => {
        tr.firstElementChild.innerText = i + 1
    })

   }
}

function onEdit(ele){
    let EDIT_ID=ele.closest('tr').id

    localStorage.setItem('EDIT_ID',EDIT_ID)
let EDIT_OBJ=stdArray.find(std=>{
    return std.stdId===EDIT_ID
})
fnameControl.value=EDIT_OBJ.fname,
lnameControl.value=EDIT_OBJ.lname,
emailControl.value=EDIT_OBJ.email,
contactControl.value=EDIT_OBJ.contact

addStdBtn.classList.add('d-none')
updateStdBtn.classList.remove('d-none')

}

function onUpdate(){
    let UPDATE_ID=localStorage.getItem('EDIT_ID')

    let UPDATED_OBJ={
        fname:fnameControl.value,
        lname:lnameControl.value,
        email:emailControl.value,
        contact:contactControl.value,
        stdId:UPDATE_ID

    }

    
    stdForm.reset()
    let getIndex=stdArray.findIndex(std=>{
        return std.stdId===UPDATE_ID
    })

    stdArray[getIndex]=UPDATED_OBJ
    localStorage.setItem('stdArray',JSON.stringify(stdArray))
     onCreate(stdArray)

    let tr=document.getElementById(UPDATE_ID)

    addStdBtn.classList.remove('d-none')
    updateStdBtn.classList.add('d-none')


}

stdForm.addEventListener('submit' ,onSubmit)
updateStdBtn.addEventListener('click',onUpdate)
