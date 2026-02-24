
let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
];



function getAllPositions() {
    let uniquePositions = [];

    for (let i = 0; i < players.length; i++) {
        let position = players[i].split("-")[2];

        if (!uniquePositions.includes(position)) {
            uniquePositions.push(position);
        }
    }

    return uniquePositions;
}



function findPlayersWithLongestName() {
    let longestName = "";

    for (let i = 0; i < players.length; i++) {
        let name = players[i].split("-")[1];

        if (name.length > longestName.length) {
            longestName = name;
        }
    }

    return longestName;
}



function countPlayersStartingWithLetter(letter) {
    let count = 0;
    letter = letter.toLowerCase();

    for (let i = 0; i < players.length; i++) {
        let name = players[i].split("-")[1];

        if (name[0].toLowerCase() === letter) {
            count++;
        }
    }

    return count;
}


console.log("===== TẤT CẢ VỊ TRÍ DUY NHẤT =====");
console.log(getAllPositions());

console.log("\n===== CẦU THỦ CÓ TÊN DÀI NHẤT =====");
console.log(findPlayersWithLongestName());

console.log("\n===== SỐ CẦU THỦ BẮT ĐẦU BẰNG CHỮ 'P' =====");
console.log(countPlayersStartingWithLetter("P"));