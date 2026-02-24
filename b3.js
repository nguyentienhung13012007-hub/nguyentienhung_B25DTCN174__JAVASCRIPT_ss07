
let players = [];

const positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];


function printTeamRoster() {
    console.log("\n===== DANH SÁCH ĐỘI BÓNG =====");

    if (players.length === 0) {
        console.log("Chưa có cầu thủ nào.");
        return;
    }

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-"); 
        let id = parts[0];
        let name = parts[1];
        let position = parts[2];

        console.log(`${i + 1}. Mã: ${id} | Tên: ${name} | Vị trí: ${position}`);
    }
}


function pushPlayer(id, name, position) {
    let playerString = `${id}-${name}-${position}`;
    players.push(playerString);
}


let n = +prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng? ");

while (isNaN(n) || n <= 0) {
    n = +prompt("Vui lòng nhập số nguyên dương hợp lệ: ");
}

for (let i = 0; i < n; i++) {

    console.log(`\nNhập cầu thủ ${i + 1}:`);

    
    let id;
    while (true) {
        id = prompt("Nhập mã cầu thủ: ");

        if (!id) {
            console.log("Mã không được để trống!");
            continue;
        }

        
        let isDuplicate = false;
        for (let j = 0; j < players.length; j++) {
            let existingId = players[j].split("-")[0];
            if (existingId === id) {
                isDuplicate = true;
                break;
            }
        }

        if (isDuplicate) {
            console.log("Mã cầu thủ đã tồn tại! Nhập lại.");
        } else {
            break;
        }
    }

 
    let name;
    while (true) {
        name = prompt("Nhập tên cầu thủ: ");
        if (!name) {
            console.log("Tên không được để trống!");
        } else {
            break;
        }
    }

   
    let posChoice;
    while (true) {
        posChoice = +prompt("Chọn vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo): ");

        if (posChoice >= 1 && posChoice <= 4) {
            break;
        } else {
            console.log("Lựa chọn không hợp lệ!");
        }
    }

    let position = positions[posChoice - 1];


    pushPlayer(id, name, position);
}


printTeamRoster();