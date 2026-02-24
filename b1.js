
let playerIds = [];
let playerPositions = [];

const positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];


let n = +prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng? ");

while (isNaN(n) || n <= 0) {
    n = +prompt("Vui lòng nhập số nguyên dương hợp lệ: ");
}


for (let i = 0; i < n; i++) {
    console.log(`Nhập cầu thủ ${i + 1}:`);

    let id;
    while (true) {
        id = prompt("Mã cầu thủ: ");

        if (playerIds.includes(id)) {
            console.log("Mã cầu thủ đã tồn tại! Nhập lại.");
        } else if (!id) {
            console.log("Mã không hợp lệ! Nhập lại.");
        } else {
            break;
        }
    }

    playerIds.push(id);

    let posChoice;
    while (true) {
        posChoice = +prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo): ");

        if (posChoice >= 1 && posChoice <= 4) {
            break;
        } else {
            console.log("Lựa chọn không hợp lệ! Nhập lại.");
        }
    }

    playerPositions.push(positions[posChoice - 1]);
}

function printTeamRoster() {
    console.log(`\nĐội bóng hiện tại (${playerIds.length} cầu thủ):`);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. ${playerIds[i]} - ${playerPositions[i]}`);
    }
}


function findPlayersByPosition(position) {
    let resultIndexes = [];

    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            resultIndexes.push(i);
        }
    }

    return resultIndexes;
}


let searchChoice = +prompt(
    "Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn , 2: Hậu vệ ,3: Tiền vệ, 4: Tiền đạo): "
);

while (searchChoice < 1 || searchChoice > 4) {
    searchChoice = +prompt("Nhập lại (1-4): ");
}

let searchPosition = positions[searchChoice - 1];


printTeamRoster();

let foundIndexes = findPlayersByPosition(searchPosition);

console.log(`\nSố cầu thủ ở vị trí ${searchPosition}: ${foundIndexes.length}`);
console.log(
    `Các chỉ số cầu thủ ở vị trí ${searchPosition}: ${
        foundIndexes.length > 0 ? foundIndexes.join(", ") : "Không có"
    }`
);