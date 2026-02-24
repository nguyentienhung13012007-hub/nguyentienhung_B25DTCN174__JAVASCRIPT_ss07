let choice;

const players=[];
const goals=[];

/**
 * descriptionHamf thêm thông tin cầu thủ kèm theo bàn thắng
 * @param {*}playerName tên cầu thủ  
 * @param {*}goal số bàn thắng cầu thủ  
 */
const addPlayer =(playerName, goal)=>{
    players.push(playerName);
    goals.push(goal);
};
/**
 * d@description in ra danh sách cầu thủ  và bàn thắng của họ 
 */
const showSquad=()=>{
// duyệt qua mảng bất kì do 2 mảng có số lượng bằng nhau
if(players.length===goals.length){
  for(let i=0;i<players.length;i++){
    console.log();
    console.log(`${i+1}.${players[i]}-${goals[i]} bàn`);
    
    
  }
}else{
    alert("dữ liệu khoong hợp lệ hãy kết thúc chương trình và nhập lại")
}
};

/**
 * 
 * @description hàm tính tổng bàn thắng của cả đội 
 * @returns tổng số  bàn thắng 
 */
const getTotalGoals=()=>{

    let total=0;
    for(let i=0;i<goals.length;i++){
        total+=goals[i];
    }
    return total;
};
/**
 * Tìm kiếm cầu thủ có số bàn thắng nhất
 * 
 * @param {*} goalsArray 
 * @returns Thông tin cầu thủ có số bàn thăngs lớn nhất  
 */
const findMostGoals=(goalsArray)=>{
let max=goals[0];
let maxindex=0;
    for (let i = 0; i< goals.length;i++) { 
if(goals[i]>max)
    max=goals[i];
maxindex=i;
   
    }

     return players[maxindex];


};
do {
choice=+prompt(`
            --- QUẢN LÝ ĐỘI BÓNG ---

        1. Nhập cầu thủ mới

        2. Xem danh sách đội hình

        3. Xem thành tích toàn đội

        4. Tìm Vua phá lưới

        0. Thoát
`,
);
switch (choice) {
    case 1:
//    lấy tên và số bàn thắng từ nguoiwf dùng

const playerName=prompt("Nhập tên cầu thủ");
const goal =+prompt("Nhập số bàn thắng");
// thêm tên và số bàn thắng vào mảng
players.push(playerName);
goals.push(goal);
alert("Thêm thông tin cầu thủ thành công");
        break;
    case 2:
        showSquad();
        break;
    case 3:
        // gọi hàm
        const totalGoal=getTotalGoals();
        console.log("toỏng số bàn thắng toàn đội là:",totalGoal);
        
        break;
    case 4:
        const playerMaxGoal=findMostGoals();
        console.log("cầu thủ có số bàn thắng lớn nhất là:",playerMaxGoal);
        
        break;
    case 5:
        
        break;

    default:
        alert("Lựa chọn không hợp lệ,hãy nhập lại!")
        break;
}    
} while (choice!==0);