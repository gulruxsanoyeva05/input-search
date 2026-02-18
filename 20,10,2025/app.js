// function handleSubmit(){
//     let name = document.getElementById('name').value
// let last = document.getElementById('last').value
// let city = document.getElementById('city').value
// let day = document.getElementById('day').value
// let group = document.getElementById('group').value

// let arr = JSON.parse(localStorage.getItem('info'))
// if(arr==null){
//     arr=[]
// }
// let obj = {
//     name:name,
//     last:last,
//     city:city,
//     day:day,
//     group:group
// }
// if(isEdit==-1){
//     arr.push(obj)
// }else{
//     arr=[isEdit]=index
// }


// localStorage.setItem("info",JSON.stringify(arr) )

// document.getElementById('name').value=""
// document.getElementById('last').value=""
// document.getElementById('city').value=""
//  document.getElementById('day').value=""
//  document.getElementById('group').value=""

//  handleDraw()
// }
 
// function handleDraw(){
//     let search = document.getElementById('search').value
//     let arr = JSON.parse(localStorage.getItem('info'))
//     let data =document.getElementById('data')

// data.innerHTML=""

//     arr.forEach((item, index)=> {

//         if(item.name.toLowerCase().includes(search)){
//   data.innerHTML+=`
//         <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
//                 <td class="px-6 py-4">
//                   ${index+1}
//                 </td>
//                 <td class="px-6 py-4">
//                     ${item.name} ${item.last}
//                 </td>
//                 <td class="px-6 py-4">
//                     ${item.city}
//                 </td>
//                 <td class="px-6 py-4">
//                     ${item.day}
//                 </td>
//                 <td class="px-6 py-4">
//                     ${item.group}
//                 </td>
//                   <td class="px-6 py-4">
//                    <button  command="show-modal" commandfor="dialog" onclick="editData(${index})" class="border-2 bg-red-700 hover: bg-red-800 text-white">edit </button>
//                    <button onclick="deleteData(${index})"  class="border-2 bg-red-700 hover: bg-red-800 text-white">delete</button>
//                 </td>
//             </tr>`
//         }
      
//     });
// }

// function deleteData(index){
//     let arr=JSON.parse(localStorage.getItem('info'))
//     arr.splice(index, 1)
//     localStorage.setItem("info" , JSON.stringify(arr))
//     handleDraw()
// }

// function editData(index){
//     let arr=JSON.parse(localStorage.getItem('info'))
//     document.getElementById('name').value=arr[index].name
// document.getElementById('last').value=arr[index].last
// document.getElementById('city').value=arr[index].city
//  document.getElementById('day').value=arr[index].day
//  document.getElementById('group').value=arr[index].group
//  isEdit=index
//  handleDraw()
// }




let editDataIndex = -1;

function handleSubmit() {
    let name = document.getElementById("name").value
    let last = document.getElementById("last").value
    let city = document.getElementById("city").value
    let day = document.getElementById("day").value;
    let group = document.getElementById("group").value;

    let arr = JSON.parse(localStorage.getItem("info")) || [];

    let obj = {
        name,
        last,
        city,
        day,
        group
    };

    if (editDataIndex !== -1) {
        arr[editDataIndex] = obj;
        editDataIndex = -1;
    } else {
        arr.push(obj);
    }

    localStorage.setItem("info", JSON.stringify(arr));

    clearForm();
    handleDraw();
    closeDialog();
}


function handleDraw() {
    let tableBody = document.getElementById("data");
    let arr = JSON.parse(localStorage.getItem("info")) || [];
    tableBody.innerHTML = "";

arr.forEach((info, index) => {
        tableBody.innerHTML += `
            <tr>
                <th class="p-2 border-2">${index + 1}</th>
                <td class="p-2 border">${info.name} ${info.last}</td>
                <td class="p-2 border">${info.city}</td>
                <td class="p-2 border">${info.day}</td>
                <td class="p-2 border">${info.group}</td>
                <td class="p-2 border space-x-1">
                    <button class="bg-yellow-400 px-2 py-1 rounded" onclick="editData(${index})">Edit</button>
                    <button class="bg-red-500 text-white px-2 py-1 rounded" onclick="deleteData(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}


function deleteData(index) {
    let arr = JSON.parse(localStorage.getItem("info")) || [];
    arr.splice(index, 1);
    localStorage.setItem("info", JSON.stringify(arr));
    handleDraw();
}

function editData(index) {
    let arr = JSON.parse(localStorage.getItem("info")) || [];
    let item = arr[index];

    document.getElementById("name").value = item.name;
    document.getElementById("last").value = item.last;
    document.getElementById("city").value = item.city;
    document.getElementById("day").value = item.day;
    document.getElementById("group").value = item.group;

    editDataIndex = index;

    openDialog();
}


function handleSearch() {
    let search = document.getElementById("search").value.toLowerCase();
    let arr = JSON.parse(localStorage.getItem("info"))  ||[];
    let filtered = arr.filter(info =>
        info.name.toLowerCase().includes(search) 
        // info.last.toLowerCase().includes(search) 
        // info.city.toLowerCase().includes(search) 
        // info.group.toLowerCase().includes(search)
    );

    let tableBody = document.getElementById("data");
    tableBody.innerHTML = "";

    filtered.forEach((info, index) => {
        tableBody.innerHTML += `
            <tr>
                <th class="p-2 border-2">${index + 1}</th>
                <td class="p-2 border">${info.name} ${info.last}</td>
                <td class="p-2 border">${info.city}</td>
                <td class="p-2 border">${info.day}</td>
                <td class="p-2 border">${info.group}</td>
                <td class="p-2 border space-x-1">
                    <button class="bg-yellow-400 px-2 py-1 rounded" onclick="editData(${index})">Edit</button>
                    <button class="bg-red-500 text-white px-2 py-1 rounded" onclick="deleteData(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}


function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("last").value = "";
    document.getElementById("city").value = "";
    document.getElementById("day").value = "";
    document.getElementById("group").value = "";
}

// Modal ochish
function openDialog() {
    document.getElementById("dialog").showModal();
}

// Modal yopish (har ikkala Cancel va Save tugmasi uchun kerak bo'lishi mumkin)
function closeDialog() {
    document.getElementById("dialog").close();
}
