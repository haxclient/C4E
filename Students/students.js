const studentsData = [
    {
        name: "Samanta William",
        id: 14198883,
        date: "30/10/2026",
        parent: "Mana William",
        city: "My",
        phone: "0248295839",
        mail: "example@mail.net",
        password: 'samanta2',
        role: 'student',
        grade: "A2",
    },
    {
        name: "Vu dep trai",
        id: 10010609,
        date: "30/02/2030",
        parent: "Me Lien",
        city: "Hanoi",
        phone: "0333726536",
        mail: "vudeptrai@gmail.com",
        password: 'vu09',
        role: 'student',
        grade: "A1",
    },
];

let logged = false;
let role = '';

let current_account = JSON.parse(localStorage.getItem('current_account'));

if(Object.keys(current_account).length == 0) {
    window.location.href = '../Validate/login.html';
} else {
    logged = true;
    role = current_account.role;
}

function display_students_list() {
    const studentsList = document.getElementById("lists-list");
    if (logged == true) {
        if (role == "principal" || role == 'teacher') {
            studentsList.innerHTML = "";

            if(studentsData.length != 0) {
                for (let i = 0; i < studentsData.length; i++) {
                    let gradeColor = "";
                    if (studentsData[i].grade == "A1") {
                        gradeColor = "#00ffc3ff";
                    } else if (studentsData[i].grade == "A2") {
                        gradeColor = "#d270ff";
                    } else if (studentsData[i].grade == "A3") {
                        gradeColor = "#ff7070ff";
                    } else if (studentsData[i].grade == "A4") {
                        gradeColor = "#f1ff70ff";
                    } else if (studentsData[i].grade == "A5") {
                        gradeColor = "#7070ffff";
                    }
                    
                    studentsList.innerHTML += `
                        <div class="lists-items">
                            <div style="width: 5%; display: flex; justify-content: center;"><input type="checkbox" name="check"></div>
                            <div style="width: 15%; font-weight: bold; color: #5a5897ff;"><div class="avt"></div>${studentsData[i].name}</div>
                            <div style="width: 13%;" class="lists-id" id="id-${studentsData[i].id}" onClick="copyStudentInformation('${studentsData[i].id}', 'id', ${studentsData[i].id})">#${studentsData[i].id}</div>
                            <div style="width: 12%; color: #A098AE; font-size: 13px;">${studentsData[i].date}</div>
                            <div style="width: 15%; font-size: 15px;">${studentsData[i].parent}</div>
                            <div style="width: 13%; font-size: 15px;">${studentsData[i].city}</div>
                            <div style="width: 13%;" class="lists-contact"><button onClick="copyStudentInformation('${studentsData[i].phone}', 'phone', '${studentsData[i].id}')" id="phone-${studentsData[i].id}"><i class="fa-solid fa-phone"></i></button><button onClick="copyStudentInformation('${studentsData[i].mail}', 'mail', '${studentsData[i].id}')" id="mail-${studentsData[i].id}"><i class="fa-solid fa-envelope"></i></button></div>
                            <div style="width: 8%;"><p class="lists-grade" style="background-color: ${gradeColor}; user-select: none;">${studentsData[i].grade}</p></div>
                            <div style="width: 6%; display: flex; justify-content: center; align-items: end;" class="lists-action"><button onClick="students_action(${studentsData[i].id})"><i class="fa-solid fa-bars"></i></button></div>
                        </div>
                    `;
                }
            } else {
                studentsList.innerHTML = "No student!";
                studentsList.style.display = "flex";
                studentsList.style.justifyContent = "center";
                studentsList.style.alignItems = "center";
                studentsList.style.paddingTop = "10px";
                studentsList.style.color = "#A098AE";
            }
    } else {
        studentsList.innerHTML = "You are not principal!";
        studentsList.style.display = "flex";
        studentsList.style.justifyContent = "center";
        studentsList.style.alignItems = "center";
        studentsList.style.paddingTop = "10px";
        studentsList.style.color = "#A098AE";
    }
    } else {
        studentsList.innerHTML = "You need to login to see students list!";
        studentsList.style.display = "flex";
        studentsList.style.justifyContent = "center";
        studentsList.style.alignItems = "center";
        studentsList.style.paddingTop = "10px";
        studentsList.style.color = "#A098AE";
    }
}

const popup = document.getElementById("popup");
popup.style.display = "none";

let addMenuOpened = false;
let addSuccess = false;

function openAddMenu() {
    if(role != 'principal') {
        alert('You are not principal');
        return;
    }

    if (addMenuOpened == false) {
        addMenuOpened = true;
        popup.style.display = "block";
        popup.classList.remove("disappear-menu");
        popup.classList.add("appear-menu");
        } else {
        if (!addSuccess) {
            popup.classList.remove("appear-menu");
            popup.classList.add("disappear-menu");
            setTimeout(() => {
            popup.style.display = "none";
            }, 100);
            addMenuOpened = false;
        }
    }
}

function copyStudentInformation(content, type, id) {
    if (type == "id") {
        navigator.clipboard.writeText(id);
        const divId = document.getElementById(`${type}-${id}`);
        divId.innerText = "Copied!";
        setTimeout(() => {
            divId.innerText = `#${id}`;
        }, 2000);
    } else if (type == "mail") {
        navigator.clipboard.writeText(content);
        const mailButton = document.getElementById(`${type}-${id}`);
        mailButton.style.color = "#77f196";
        mailButton.style.backgroundColor = "#c0fec3";
        setTimeout(() => {
            mailButton.style.color = "#77ACF1";
            mailButton.style.backgroundColor = "#C0FEFC";
        }, 2000);
    } else if (type == "phone") {
        navigator.clipboard.writeText(content);
        const phoneButton = document.getElementById(`${type}-${id}`);
        phoneButton.style.color = "#77f196";
        phoneButton.style.backgroundColor = "#c0fec3";
        setTimeout(() => {
            phoneButton.style.color = "#77ACF1";
            phoneButton.style.backgroundColor = "#C0FEFC";
        }, 2000);
    }
}

const studentsActionMenu = document.getElementById("lists-action-menu");
studentsActionMenu.innerHTML = "";
const studentsActionMenuBg = document.getElementById("lists-action-menu-bg");
studentsActionMenuBg.style.display = "none";

let actionMenuActived = false;

function students_action(id) {
    if (!actionMenuActived) {
    studentsActionMenu.innerHTML = `
            <button id="remove-lists" onClick="removeStudentById(${id})"><i class="fa-solid fa-trash"></i> Remove</button>
            <button id="information-lists" onClick="openStudentInformation(${id})"><i class="fa-solid fa-circle-info"></i> Information</button>
            <button id="cancel-lists" onClick="close_students_action()"><i class="fa-solid fa-xmark"></i> Cancel</button>
        `;
    studentsActionMenuBg.style.display = "block";
    actionMenuActived = !actionMenuActived;
    console.log(`Opened students ${id} action menu!`);
    }
}

function close_students_action() {
    studentsActionMenu.innerHTML = "";
    studentsActionMenuBg.style.display = "none";
    actionMenuActived = !actionMenuActived;
    console.log("Closed");
}

function removeStudentById(id) {
    for (let i = 0; i < studentsData.length; i++) {
    if (studentsData[i].id == id) {
        studentsData.splice(i, 1);
        close_students_action();
        display_students_list();
    } else {
        console.log("Not found");
    }
    }
}

function checkFromData(name, phone, grade) {
    for (let i = 0; i < studentsData.length; i++) {
        if (
            String(name) == String(studentsData[i].name) &&
            String(phone) == String(studentsData[i].phone) &&
            String(grade) == String(studentsData[i].grade)
        ) {
            return false;
        }
    }
    return true;
}

const addStatus = document.getElementById("add-status");
addStatus.innerHTML = "";

let canAdd = true;


const now = new Date();

function add_student() {
    if (!addMenuOpened || !canAdd) return;
    const aName = document.getElementById("addName").value.trim();
    const aParent = document.getElementById("addParent").value.trim();
    const aCity = document.getElementById("addCity").value.trim();
    const aEmail = document.getElementById("addEmail").value.trim();
    const aPhone = document.getElementById("addPhone").value.trim();
    const aGrade = document.getElementById("addGrade").value;

    const now = new Date();

    const year = now.getFullYear();
    const month = now.getMonth();
    const dayOfMonth = now.getDate();

    const aDate = `${dayOfMonth}/${month + 1}/${year}`;

    console.log(aGrade);

    if (
        aName == "" ||
        aParent == "" ||
        aCity == "" ||
        aEmail == "" ||
        aPhone == ""
    ) {
        display_add_status("Please fill all input!", false);
        return;
    }

    if (checkFromData(aName, aPhone, aGrade) == false) {
        display_add_status("This student is already in this class!", false);
        return;
    }
    studentsData.push({
        name: aName,
        id: 230583254,
        date: aDate,
        parent: aParent,
        city: aCity,
        phone: String(aPhone),
        mail: aEmail,
        grade: aGrade,
    });
    canAdd = false;
    display_students_list();
    console.log(studentsData);

    display_add_status("Add student successfully!", true);
    setTimeout(() => {
    canAdd = true;
    }, 2000);
}

function display_add_status(content, status) {
    if (!addStatus) return;
    addStatus.innerHTML = content;
    addStatus.style.color = status ? "#00ff00ff" : "#ff0000";
    setTimeout(() => {
        addStatus.innerHTML = "";
    }, 2000);
}

function change_account() {
    current_account = {};
    localStorage.setItem('current_account', JSON.stringify(current_account));
    window.location.href = '../Validate/login.html';
}

function create_account() {
    if(role != 'principal') {
        alert('You are not principal!');
    } else {
        window.location.href = '../Validate/register.html';
    }
}

display_students_list();
