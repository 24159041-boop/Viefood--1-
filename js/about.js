const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeToggle.innerHTML="☀️";
    }else{
        themeToggle.innerHTML="🌙";
    }

});
function showMember(id){

    const data = {
        anh:{
            name:"Phạm Việt Anh",
            info:"MSSV: 24126010 - Vai trò: Front-end Developer."
        },

        ngan:{
            name:"Lê Thị Thanh Ngân",
            info:"MSSV: 24159041 - Vai trò: Thiết kế giao diện và nội dung."
        },

        thanh:{
            name:"Lê Hữu Thanh",
            info:"MSSV: 24126202 - Vai trò: Xử lý dữ liệu."
        },

        dai:{
            name:"Phạm Nguyễn Thuỵ Chương Đài",
            info:"MSSV: 24126038 - Vai trò: Phân tích hệ thống."
        },

        chau:{
            name:"Trần Bảo Châu",
            info:"MSSV: 24126024 - Vai trò: Kiểm thử và tài liệu."
        }
    };

    document.getElementById("memberName").innerHTML =
        data[id].name;

    document.getElementById("memberInfo").innerHTML =
        data[id].info;

    document.getElementById("memberModal").style.display =
        "block";
}

function closeModal(){
    document.getElementById("memberModal").style.display =
        "none";
}
function showMember(id){

    const data = {

        anh:{
            name:"Phạm Việt Anh",
            info:"MSSV: 24126010 <br> Vai trò: Front-end Developer <br> Phụ trách xây dựng giao diện website VieFood."
        },

        ngan:{
            name:"Lê Thị Thanh Ngân",
            info:"MSSV: 24159041 <br> Vai trò: UI/UX Designer <br> Phụ trách thiết kế giao diện và nội dung."
        },

        thanh:{
            name:"Lê Hữu Thanh",
            info:"MSSV: 24126202 <br> Vai trò: Database Developer <br> Phụ trách xử lý dữ liệu."
        },

        dai:{
            name:"Phạm Nguyễn Thuỵ Chương Đài",
            info:"MSSV: 24126038 <br> Vai trò: System Analyst <br> Phân tích yêu cầu hệ thống."
        },

        chau:{
            name:"Trần Bảo Châu",
            info:"MSSV: 24126024 <br> Vai trò: Tester <br> Kiểm thử và hoàn thiện tài liệu."
        }

    };

    document.getElementById("memberName").innerHTML =
        data[id].name;

    document.getElementById("memberInfo").innerHTML =
        data[id].info;

    document.getElementById("memberModal").style.display =
        "block";
}
