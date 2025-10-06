// let current_account = {};

// localStorage.setItem('current_account', JSON.stringify(current_account));

let current_account = JSON.parse(localStorage.getItem('current_account'));

// let accounts = [
//     {
//         name: 'Smith',
//         email: 'smith.ngu@gmail.com',
//         password: 'smith123',
//         role: 'principal'
//     },
//     {
//         name: 'Peter',
//         email: 'peter.pan@gmail.com',
//         password: 'peterto',
//         role: 'teacher'
//     },
// ];

let principal = {
    tName: "Smith",
    tId: 9018242,
    tDate: "05/01/2000",
    tCity: "Hanoi",
    tPhone: "0218219421",
    tMail: "smith.ngu@gmail.com",
    tPassword: 'smith123',
    tRole: 'principal',
}

let accounts = JSON.parse(localStorage.getItem('teacher_data'));
accounts.push(principal);


// Login 2

if(Object.keys(current_account).length != 0) {
    window.location.href = '../Students/students.html';
}

const loginStatus = document.getElementById('login-status');
function login() {
    const email = document.getElementById('l-email').value.trim();
    const password = document.getElementById('l-password').value.trim();

    let acc = {};
    if(email.length != 0 && password.length != 0) {
        for(let i = 0; i < accounts.length; i++) {
            if(email == accounts[i].tMail) {
                acc = {...accounts[i]};
            }
        }
        console.log(acc);
        
        if(Object.keys(acc).length == 0) {
            show_status('Your account not in our system!', false);
        } else {
            if(password == acc.tPassword) {
                show_status('Login successfully! Directing to main page...', true);
                current_account = {
                    email: acc.tMail,
                    role: acc.tRole
                };
                localStorage.setItem('current_account', JSON.stringify(current_account));
            } else {
                show_status('Password is wrong!', false);
            }
        }
    } else {
        show_status('Please fill all inputs!', false);
    }
}

function show_status(status, bool) {
    if(bool) {
        loginStatus.innerHTML = status;
        loginStatus.style.color = '#00ff00ff';
        setTimeout(() => {loginStatus.innerHTML = ''; window.location.href = '../Students/students.html'}, 1500);
    } else {
        loginStatus.innerHTML = status;
        loginStatus.style.color = '#ff0000';
        setTimeout(() => {loginStatus.innerHTML = ''}, 2000);
    }
}