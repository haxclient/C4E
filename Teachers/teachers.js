// const teachersData = [
//     {
//         name: "Samanta",
//         id: 14198883,
//         date: "01/05/2021",
//         city: "My",
//         phone: "0248295839",
//         mail: "samanta@mail.net",
//         password: 'samanta555',
//         role: 'teacher',
//         grade: "A2",
//     },
//     {
//         name: "William",
//         id: 10010609,
//         date: "05/01/2010",
//         city: "Hanoi",
//         phone: "0218219421",
//         mail: "william@gmail.com",
//         password: 'william00',
//         role: 'teacher',
//         grade: "A1",
//     },
//     {
//         name: "Peter",
//         id: 12434563,
//         date: "07/01/2011",
//         city: "America",
//         phone: "0218213241",
//         mail: "peter.pan@gmail.com",
//         password: 'peterto',
//         role: 'teacher',
//         grade: "A1",
//     },
// ];

// localStorage.setItem('teacher_data', JSON.stringify(teachersData));

let teachersData = JSON.parse(localStorage.getItem('teacher_data'));

let logged = false;
let role = '';

let current_account = JSON.parse(localStorage.getItem('current_account'));

if(Object.keys(current_account).length == 0) {
    window.location.href = '../Validate/login.html';
} else {
    logged = true;
    role = current_account.role;
}

function display_teachers_list() {
    const teachersList = document.getElementById("lists-list");
    if (logged == true) {
        if (role == "principal") {
            teachersList.innerHTML = "";

            if(teachersData.length != 0) {
                for (let i = 0; i < teachersData.length; i++) {
                    let gradeColor = "";
                    if (teachersData[i].grade == "A1") {
                        gradeColor = "#00ffc3ff";
                    } else if (teachersData[i].grade == "A2") {
                        gradeColor = "#d270ff";
                    } else if (teachersData[i].grade == "A3") {
                        gradeColor = "#ff7070ff";
                    } else if (teachersData[i].grade == "A4") {
                        gradeColor = "#f1ff70ff";
                    } else if (teachersData[i].grade == "A5") {
                        gradeColor = "#7070ffff";
                    }
                    
                    teachersList.innerHTML += `
                        <div class="lists-items">
                            <div style="width: 5%; display: flex; justify-content: center;"><input type="checkbox" name="check"></div>
                            <div style="width: 17%; font-weight: bold; color: #5a5897ff;"><div class="avt"></div>${teachersData[i].name}</div>
                            <div style="width: 15%;" class="lists-id" id="id-${teachersData[i].id}" onClick="copyTeacherInformation('${teachersData[i].id}', 'id', ${teachersData[i].id})">#${teachersData[i].id}</div>
                            <div style="width: 14%; color: #A098AE; font-size: 13px;">${teachersData[i].date}</div>
                            <div style="width: 16%; font-size: 15px;">${teachersData[i].city}</div>
                            <div style="width: 15%;" class="lists-contact"><button onClick="copyTeacherInformation('${teachersData[i].phone}', 'phone', '${teachersData[i].id}')" id="phone-${teachersData[i].id}"><i class="fa-solid fa-phone"></i></button><button onClick="copyTeacherInformation('${teachersData[i].mail}', 'mail', '${teachersData[i].id}')" id="mail-${teachersData[i].id}"><i class="fa-solid fa-envelope"></i></button></div>
                            <div style="width: 10%;"><p class="lists-grade" style="background-color: ${gradeColor}; user-select: none;">${teachersData[i].grade}</p></div>
                            <div style="width: 6%; display: flex; justify-content: center; align-items: end;" class="lists-action"><button onClick="teachers_action(${teachersData[i].id})"><i class="fa-solid fa-bars"></i></button></div>
                        </div>
                    `;
                }
            } else {
                teachersList.innerHTML = "No teachers!";
                teachersList.style.display = "flex";
                teachersList.style.justifyContent = "center";
                teachersList.style.alignItems = "center";
                teachersList.style.paddingTop = "10px";
                teachersList.style.color = "#A098AE";
            }
    } else {
        teachersList.innerHTML = "You are not principal!";
        teachersList.style.display = "flex";
        teachersList.style.justifyContent = "center";
        teachersList.style.alignItems = "center";
        teachersList.style.paddingTop = "10px";
        teachersList.style.color = "#A098AE";
    }
    } else {
        teachersList.innerHTML = "You need to login to see teachers list!";
        teachersList.style.display = "flex";
        teachersList.style.justifyContent = "center";
        teachersList.style.alignItems = "center";
        teachersList.style.paddingTop = "10px";
        teachersList.style.color = "#A098AE";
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

function copyTeacherInformation(content, type, id) {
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

const teachersActionMenu = document.getElementById("lists-action-menu");
teachersActionMenu.innerHTML = "";
const teachersActionMenuBg = document.getElementById("lists-action-menu-bg");
teachersActionMenuBg.style.display = "none";

let actionMenuActived = false;

function teachers_action(id) {
    if (!actionMenuActived) {
    teachersActionMenu.innerHTML = `
            <button id="remove-lists" onClick="removeTeacherById(${id})"><i class="fa-solid fa-trash"></i> Remove</button>
            <button id="information-lists" onClick="openTeacherInformation(${id})"><i class="fa-solid fa-circle-info"></i> Information</button>
            <button id="cancel-lists" onClick="close_teachers_action()"><i class="fa-solid fa-xmark"></i> Cancel</button>
        `;
    teachersActionMenuBg.style.display = "block";
    actionMenuActived = !actionMenuActived;
    console.log(`Opened teachers ${id} action menu!`);
    }
}

function close_teachers_action() {
    teachersActionMenu.innerHTML = "";
    teachersActionMenuBg.style.display = "none";
    actionMenuActived = !actionMenuActived;
    console.log("Closed");
}

function removeTeacherById(id) {
    for (let i = 0; i < teachersData.length; i++) {
        if (teachersData[i].id == id) {
            teachersData.splice(i, 1);
            close_teachers_action();
            display_teachers_list();
        } else {
            console.log("Not found");
        }
    }
}

function check_from_data(name, grade) {
    for (let i = 0; i < teachersData.length; i++) {
        if (
            String(name) == String(teachersData[i].name) &&
            String(grade) == String(teachersData[i].grade)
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

function add_teacher() {
    if (!addMenuOpened || !canAdd) return;
    if(role != 'principal') {
        alert('You are not principal!');
        return;
    }
    const aName = document.getElementById("addName").value.trim();
    const aCity = document.getElementById("addCity").value.trim();
    const aEmail = document.getElementById("addEmail").value.trim();
    const aPhone = document.getElementById("addPhone").value.trim();
    const aPassword = document.getElementById("addPassword").value.trim();
    const aRole = document.getElementById("addRole").value;
    const aGrade = document.getElementById("addGrade").value;

    const now = new Date();

    const year = now.getFullYear();
    const month = now.getMonth();
    const dayOfMonth = now.getDate();

    const aDate = `${dayOfMonth}/${month + 1}/${year}`;

    console.log(aGrade);

    if (
        aName == "" ||
        aCity == "" ||
        aEmail == "" ||
        aPhone == "" ||
        aPassword == ""
    ) {
        display_add_status("Please fill all input!", false);
        return;
    }

    if (check_from_data(aName, aGrade) == false) {
        display_add_status("This teacher is already in this class!", false);
        return;
    }
    teachersData.push({
        name: aName,
        id: 230583254,
        date: aDate,
        city: aCity,
        phone: String(aPhone),
        mail: aEmail,
        password: aPassword,
        role: aRole,
        grade: aGrade,
    });
    canAdd = false;
    display_teachers_list();
    console.log(teachersData);

    display_add_status("Add teacher successfully!", true);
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

display_teachers_list();
