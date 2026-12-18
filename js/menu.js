var foodGrid = document.getElementById("foodGrid");
var memberName = document.getElementById("memberName");
var memberNameError = document.getElementById("memberNameError");
var searchFood = document.getElementById("searchFood");
var cartCount = document.getElementById("cartCount");

var categoryButtons = document.querySelectorAll(".category-btn");
var currentCategory = "all";

var foods = [
    {
        id: 1,
        name: "Phở bò Hà Nội",
        price: 55000,
        category: "mien-bac",
        province: "Hà Nội",
        categoryText: "Hà Nội • Miền Bắc",
        image: "assets/images/pho-bo-ha-noi.jpg",
        desc: "Món phở truyền thống với nước dùng thanh ngọt, bánh phở mềm và thịt bò thái mỏng."
    },
    {
        id: 2,
        name: "Bún chả Hà Nội",
        price: 50000,
        category: "mien-bac",
        province: "Hà Nội",
        categoryText: "Hà Nội • Miền Bắc",
        image: "assets/images/bun-cha-ha-noi.jpg",
        desc: "Bún ăn cùng chả nướng, nước mắm chua ngọt, rau sống và đu đủ ngâm."
    },
    {
        id: 3,
        name: "Chả cá Lã Vọng",
        price: 75000,
        category: "mien-bac",
        province: "Hà Nội",
        categoryText: "Hà Nội • Miền Bắc",
        image: "assets/images/cha-ca-la-vong.jpg",
        desc: "Cá tẩm nghệ, thì là, hành lá, ăn cùng bún và mắm tôm."
    },
    {
        id: 4,
        name: "Bánh đa cua Hải Phòng",
        price: 50000,
        category: "mien-bac",
        province: "Hải Phòng",
        categoryText: "Hải Phòng • Miền Bắc",
        image: "assets/images/banh-da-cua-hai-phong.jpg",
        desc: "Bánh đa đỏ ăn cùng riêu cua, chả lá lốt, rau muống và nước dùng đậm vị."
    },
    {
        id: 5,
        name: "Nem cua bể Hải Phòng",
        price: 65000,
        category: "mien-bac",
        province: "Hải Phòng",
        categoryText: "Hải Phòng • Miền Bắc",
        image: "assets/images/nem-cua-be-hai-phong.png",
        desc: "Nem vuông nhân cua bể, thịt, miến, nấm, chiên giòn thơm béo."
    },
    {
        id: 6,
        name: "Chả mực Hạ Long",
        price: 70000,
        category: "mien-bac",
        province: "Quảng Ninh",
        categoryText: "Quảng Ninh • Miền Bắc",
        image: "assets/images/cha-muc-ha-long.png",
        desc: "Chả mực giã tay, chiên vàng, dai giòn và thơm mùi mực tươi."
    },
    {
        id: 7,
        name: "Thịt trâu gác bếp",
        price: 85000,
        category: "mien-bac",
        province: "Sơn La",
        categoryText: "Sơn La • Miền Bắc",
        image: "assets/images/thit-trau-gac-bep.jpg",
        desc: "Thịt trâu tẩm mắc khén, hun khói, vị đậm và thơm đặc trưng Tây Bắc."
    },
    {
        id: 8,
        name: "Cơm lam Bắc Kạn",
        price: 35000,
        category: "mien-bac",
        province: "Bắc Kạn",
        categoryText: "Bắc Kạn • Miền Bắc",
        image: "assets/images/com-lam-bac-kan.jpg",
        desc: "Gạo nếp nướng trong ống tre, thơm dẻo, ăn cùng muối vừng hoặc thịt nướng."
    },
    {
        id: 9,
        name: "Khâu nhục Lạng Sơn",
        price: 75000,
        category: "mien-bac",
        province: "Lạng Sơn",
        categoryText: "Lạng Sơn • Miền Bắc",
        image: "assets/images/khau-nhuc-lang-son.jpg",
        desc: "Thịt ba chỉ hấp mềm với gia vị đặc trưng, béo thơm và đậm đà."
    },
    {
        id: 10,
        name: "Cá kho làng Vũ Đại",
        price: 90000,
        category: "mien-bac",
        province: "Hà Nam",
        categoryText: "Hà Nam • Miền Bắc",
        image: "assets/images/ca-kho-lang-vu-dai.jpg",
        desc: "Cá kho niêu đất nhiều giờ, thịt cá chắc, vị mặn ngọt hài hòa."
    },

    /* ================= MIỀN TRUNG ================= */
    {
        id: 11,
        name: "Nem chua Thanh Hóa",
        price: 45000,
        category: "mien-trung",
        province: "Thanh Hóa",
        categoryText: "Thanh Hóa • Miền Trung",
        image: "assets/images/nem-chua-thanh-hoa.jpg",
        desc: "Nem chua vị chua nhẹ, dai giòn, ăn kèm lá đinh lăng và tương ớt."
    },
    {
        id: 12,
        name: "Chả tôm Thanh Hóa",
        price: 55000,
        category: "mien-trung",
        province: "Thanh Hóa",
        categoryText: "Thanh Hóa • Miền Trung",
        image: "assets/images/cha-tom-thanh-hoa.jpg",
        desc: "Tôm giã nhuyễn cuốn bánh phở, nướng thơm, ăn cùng nước chấm chua ngọt."
    },
    {
        id: 13,
        name: "Bánh gai Tứ Trụ",
        price: 30000,
        category: "mien-trung",
        province: "Thanh Hóa",
        categoryText: "Thanh Hóa • Miền Trung",
        image: "assets/images/banh-gai-tu-tru.jpg",
        desc: "Bánh gai nhân đậu xanh, dừa, mật mía, vị ngọt thơm truyền thống."
    },
    {
        id: 14,
        name: "Súp lươn Nghệ An",
        price: 50000,
        category: "mien-trung",
        province: "Nghệ An",
        categoryText: "Nghệ An • Miền Trung",
        image: "assets/images/sup-luon-nghe-an.jpg",
        desc: "Lươn đồng nấu cay nhẹ, ăn cùng bánh mì hoặc bánh mướt."
    },
    {
        id: 15,
        name: "Cháo canh Nghệ An",
        price: 45000,
        category: "mien-trung",
        province: "Nghệ An",
        categoryText: "Nghệ An • Miền Trung",
        image: "assets/images/chao-canh-nghe-an.jpg",
        desc: "Sợi bột mì mềm, nước dùng đậm, ăn cùng thịt, chả hoặc cá."
    },
    {
        id: 16,
        name: "Bún bò Huế",
        price: 55000,
        category: "mien-trung",
        province: "Thừa Thiên Huế",
        categoryText: "Huế • Miền Trung",
        image: "assets/images/bun-bo-hue.jpg",
        desc: "Bún bò nước dùng cay thơm, sả, mắm ruốc, giò heo và thịt bò."
    },
    {
        id: 17,
        name: "Cơm hến Huế",
        price: 45000,
        category: "mien-trung",
        province: "Thừa Thiên Huế",
        categoryText: "Huế • Miền Trung",
        image: "assets/images/com-hen-hue.jpg",
        desc: "Cơm nguội trộn hến, rau thơm, tóp mỡ, mắm ruốc và nước hến."
    },
    {
        id: 18,
        name: "Bánh bèo Huế",
        price: 40000,
        category: "mien-trung",
        province: "Thừa Thiên Huế",
        categoryText: "Huế • Miền Trung",
        image: "assets/images/banh-beo-hue.jpg",
        desc: "Bánh bèo chén nhỏ, nhân tôm cháy, mỡ hành và nước mắm ngọt."
    },
    {
        id: 19,
        name: "Mì Quảng",
        price: 52000,
        category: "mien-trung",
        province: "Quảng Nam",
        categoryText: "Quảng Nam • Miền Trung",
        image: "assets/images/mi-quang.jpg",
        desc: "Mì vàng ăn với tôm thịt, bánh tráng, đậu phộng và rau sống."
    },
    {
        id: 20,
        name: "Cao lầu Hội An",
        price: 55000,
        category: "mien-trung",
        province: "Quảng Nam",
        categoryText: "Quảng Nam • Miền Trung",
        image: "assets/images/cao-lau-hoi-an.jpg",
        desc: "Sợi cao lầu dai, thịt xá xíu, rau sống Trà Quế và nước sốt đậm vị."
    },
    {
        id: 21,
        name: "Bánh tráng cuốn thịt heo",
        price: 60000,
        category: "mien-trung",
        province: "Đà Nẵng",
        categoryText: "Đà Nẵng • Miền Trung",
        image: "assets/images/banh-trang-cuon-thit-heo.jpg",
        desc: "Thịt heo hai đầu da cuốn bánh tráng, rau sống và mắm nêm."
    },
    {
        id: 22,
        name: "Bún chả cá Đà Nẵng",
        price: 50000,
        category: "mien-trung",
        province: "Đà Nẵng",
        categoryText: "Đà Nẵng • Miền Trung",
        image: "assets/images/bun-cha-ca-da-nang.jpg",
        desc: "Bún nước trong, chả cá dai, vị thanh nhẹ và thơm."
    },
    {
        id: 23,
        name: "Nem nướng Nha Trang",
        price: 60000,
        category: "mien-trung",
        province: "Khánh Hòa",
        categoryText: "Khánh Hòa • Miền Trung",
        image: "assets/images/nem-nuong-nha-trang.jpg",
        desc: "Nem nướng cuốn rau, bánh tráng, ăn cùng nước chấm sánh béo."
    },
    {
        id: 24,
        name: "Cơm gà Phú Yên",
        price: 52000,
        category: "mien-trung",
        province: "Phú Yên",
        categoryText: "Phú Yên • Miền Trung",
        image: "assets/images/com-ga-phu-yen.jpg",
        desc: "Cơm vàng dẻo, gà xé, rau răm, hành tím và nước mắm gừng."
    },

    /* ================= TÂY NGUYÊN ================= */
    {
        id: 25,
        name: "Gà nướng cơm lam",
        price: 75000,
        category: "tay-nguyen",
        province: "Đắk Lắk",
        categoryText: "Đắk Lắk • Tây Nguyên",
        image: "assets/images/ga-nuong-com-lam.png",
        desc: "Gà nướng than ăn cùng cơm lam dẻo thơm, đậm chất núi rừng."
    },
    {
        id: 26,
        name: "Bún đỏ Buôn Ma Thuột",
        price: 50000,
        category: "tay-nguyen",
        province: "Đắk Lắk",
        categoryText: "Đắk Lắk • Tây Nguyên",
        image: "assets/images/bun-do-buon-ma-thuot.jpg",
        desc: "Bún đỏ màu điều, ăn cùng riêu cua, trứng cút, tóp mỡ và rau."
    },
    {
        id: 27,
        name: "Phở khô Gia Lai",
        price: 52000,
        category: "tay-nguyen",
        province: "Gia Lai",
        categoryText: "Gia Lai • Tây Nguyên",
        image: "assets/images/pho-kho-gia-lai.jpg",
        desc: "Phở hai tô: một tô phở khô trộn và một tô nước dùng ăn kèm."
    },
    {
        id: 28,
        name: "Bò một nắng Gia Lai",
        price: 85000,
        category: "tay-nguyen",
        province: "Gia Lai",
        categoryText: "Gia Lai • Tây Nguyên",
        image: "assets/images/bo-mot-nang-gia-lai.jpg",
        desc: "Thịt bò phơi một nắng, nướng thơm, chấm muối kiến vàng."
    },
    {
        id: 29,
        name: "Lẩu lá rừng Kon Tum",
        price: 95000,
        category: "tay-nguyen",
        province: "Kon Tum",
        categoryText: "Kon Tum • Tây Nguyên",
        image: "assets/images/lau-la-rung-kon-tum.jpg",
        desc: "Lẩu từ nhiều loại lá rừng, ăn cùng thịt, tôm và nước chấm đặc trưng."
    },
    {
        id: 30,
        name: "Bánh ướt lòng gà Đà Lạt",
        price: 55000,
        category: "tay-nguyen",
        province: "Lâm Đồng",
        categoryText: "Lâm Đồng • Tây Nguyên",
        image: "assets/images/banh-uot-long-ga-da-lat.jpg",
        desc: "Bánh ướt mềm ăn cùng lòng gà, thịt gà xé và nước mắm chua ngọt."
    },

    /* ================= MIỀN NAM ================= */
    {
        id: 31,
        name: "Cơm tấm Sài Gòn",
        price: 50000,
        category: "mien-nam",
        province: "TP. Hồ Chí Minh",
        categoryText: "TP.HCM • Miền Nam",
        image: "assets/images/com-tam-sai-gon.jpg",
        desc: "Cơm tấm sườn bì chả, mỡ hành, đồ chua và nước mắm ngọt."
    },
    {
        id: 32,
        name: "Bánh mì Sài Gòn",
        price: 30000,
        category: "mien-nam",
        province: "TP. Hồ Chí Minh",
        categoryText: "TP.HCM • Miền Nam",
        image: "assets/images/banh-mi-sai-gon.jpg",
        desc: "Bánh mì giòn, pate, chả lụa, thịt nguội, đồ chua và rau thơm."
    },
    {
        id: 33,
        name: "Hủ tiếu Nam Vang",
        price: 55000,
        category: "mien-nam",
        province: "TP. Hồ Chí Minh",
        categoryText: "TP.HCM • Miền Nam",
        image: "assets/images/hu-tieu-nam-vang.jpg",
        desc: "Hủ tiếu nước hoặc khô, tôm, thịt, gan, trứng cút và nước dùng ngọt."
    },
    {
        id: 34,
        name: "Bánh xèo miền Tây",
        price: 60000,
        category: "mien-nam",
        province: "Cần Thơ",
        categoryText: "Cần Thơ • Miền Nam",
        image: "assets/images/banh-xeo-mien-tay.jpg",
        desc: "Bánh xèo vàng giòn, nhân tôm thịt, giá, ăn cùng rau sống."
    },
    {
        id: 35,
        name: "Lẩu mắm Cần Thơ",
        price: 95000,
        category: "mien-nam",
        province: "Cần Thơ",
        categoryText: "Cần Thơ • Miền Nam",
        image: "assets/images/lau-mam-can-tho.jpg",
        desc: "Lẩu mắm đậm vị miền Tây, ăn với cá, tôm, rau đồng và bún."
    },
    {
        id: 36,
        name: "Bún cá Châu Đốc",
        price: 50000,
        category: "mien-nam",
        province: "An Giang",
        categoryText: "An Giang • Miền Nam",
        image: "assets/images/bun-ca-chau-doc.jpg",
        desc: "Bún cá vàng nghệ, cá lóc, rau sống và nước dùng thơm ngọt."
    },
    {
        id: 37,
        name: "Bánh canh Trảng Bàng",
        price: 55000,
        category: "mien-nam",
        province: "Tây Ninh",
        categoryText: "Tây Ninh • Miền Nam",
        image: "assets/images/banh-canh-trang-bang.jpg",
        desc: "Bánh canh mềm, nước dùng ngọt, thịt heo và rau sống cuốn bánh tráng."
    },
    {
        id: 38,
        name: "Bánh khọt Vũng Tàu",
        price: 55000,
        category: "mien-nam",
        province: "Bà Rịa - Vũng Tàu",
        categoryText: "Vũng Tàu • Miền Nam",
        image: "assets/images/banh-khot-vung-tau.jpg",
        desc: "Bánh khọt giòn, nhân tôm, ăn cùng rau sống và nước mắm."
    },
    {
        id: 39,
        name: "Lẩu cá đuối Vũng Tàu",
        price: 95000,
        category: "mien-nam",
        province: "Bà Rịa - Vũng Tàu",
        categoryText: "Vũng Tàu • Miền Nam",
        image: "assets/images/lau-ca-duoi-vung-tau.jpg",
        desc: "Lẩu cá đuối chua cay, măng chua, rau thơm và bún."
    },
    {
        id: 40,
        name: "Bánh pía Sóc Trăng",
        price: 35000,
        category: "mien-nam",
        province: "Sóc Trăng",
        categoryText: "Sóc Trăng • Miền Nam",
        image: "assets/images/banh-pia-soc-trang.jpg",
        desc: "Bánh pía nhân đậu xanh, sầu riêng, trứng muối thơm béo."
    }
];
    
var drinks = [
    {
        id: 101,
        name: "Cà phê sữa đá",
        price: 25000,
        category: "coffee",
        province: "Việt Nam",
        categoryText: "Cà phê",
        image: "assets/images/ca-phe-sua-da.jpg",
        desc: "Cà phê pha phin truyền thống kết hợp sữa đặc, đậm đà và thơm béo."
    },
    {
        id: 102,
        name: "Cà phê đen đá",
        price: 20000,
        category: "coffee",
        province: "Việt Nam",
        categoryText: "Cà phê",
        image: "assets/images/ca-phe-den-da.jpg",
        desc: "Cà phê nguyên chất pha phin, vị đắng nhẹ và hương thơm đặc trưng."
    },
    {
        id: 103,
        name: "Cà phê trứng Hà Nội",
        price: 35000,
        category: "coffee",
        province: "Hà Nội",
        categoryText: "Hà Nội • Cà phê",
        image: "assets/images/ca-phe-trung.jpg",
        desc: "Cà phê kết hợp lớp kem trứng béo mịn, mang hương vị đặc trưng Hà Nội."
    },
    {
        id: 104,
        name: "Bạc xỉu",
        price: 30000,
        category: "coffee",
        province: "Việt Nam",
        categoryText: "Cà phê",
        image: "assets/images/bac-xiu.jpg",
        desc: "Thức uống từ sữa tươi, sữa đặc và một lượng cà phê vừa phải."
    },
    {
        id: 105,
        name: "Cà phê cốt dừa",
        price: 40000,
        category: "coffee",
        province: "Hải Phòng",
        categoryText: "Hải Phòng • Cà phê",
        image: "assets/images/ca-phe-cot-dua.jpeg",
        desc: "Cà phê kết hợp cốt dừa béo ngậy, thơm ngon và mát lạnh."
    },

    {
        id: 106,
        name: "Trà đào cam sả",
        price: 35000,
        category: "tea",
        province: "Việt Nam",
        categoryText: "Trà",
        image: "assets/images/tra-dao-cam-sa.jpg",
        desc: "Trà đào kết hợp cam tươi và sả, mang hương vị thanh mát."
    },
    {
        id: 107,
        name: "Trà tắc mật ong",
        price: 25000,
        category: "tea",
        province: "Việt Nam",
        categoryText: "Trà",
        image: "assets/images/tra-tac-mat-ong.jpg",
        desc: "Trà tắc chua ngọt kết hợp mật ong thơm dịu."
    },
    {
        id: 108,
        name: "Trà sen",
        price: 30000,
        category: "tea",
        province: "Việt Nam",
        categoryText: "Trà",
        image: "assets/images/tra-sen.png",
        desc: "Trà ướp hương sen thanh nhẹ, mang nét truyền thống Việt Nam."
    },
    {
        id: 109,
        name: "Trà sữa trân châu",
        price: 35000,
        category: "tea",
        province: "Việt Nam",
        categoryText: "Trà",
        image: "assets/images/tra-sua-tran-chau.jpg",
        desc: "Trà sữa thơm béo kết hợp trân châu dai mềm."
        
    },
    {
        id: 110,
        name: "Trà Thái",
        price: 30000,
        category: "tea",
        province: "Thái Lan",
        categoryText: "Trà",
        image: "assets/images/tra-thai.jpg",
        desc: "Trà Thái có màu sắc bắt mắt, vị trà đậm và hương thơm đặc trưng."
    },

    {
        id: 111,
        name: "Nước ép cam",
        price: 30000,
        category: "juice",
        province: "Việt Nam",
        categoryText: "Nước ép & Sinh tố",
        image: "assets/images/nuoc-ep-cam.jpg",
        desc: "Nước cam tươi nguyên chất, vị chua ngọt tự nhiên."
    },
    {
        id: 112,
        name: "Nước ép dưa hấu",
        price: 25000,
        category: "juice",
        province: "Việt Nam",
        categoryText: "Nước ép & Sinh tố",
        image: "assets/images/nuoc-ep-dua-hau.jpg",
        desc: "Dưa hấu tươi ép lạnh, vị ngọt dịu và giải khát."
    },
    {
        id: 113,
        name: "Nước mía",
        price: 15000,
        category: "juice",
        province: "Việt Nam",
        categoryText: "Nước ép & Sinh tố",
        image: "assets/images/nuoc-mia.jpg",
        desc: "Nước mía ép tươi, ngọt thanh và thơm tự nhiên."
    },
    {
        id: 114,
        name: "Sinh tố bơ",
        price: 35000,
        category: "juice",
        province: "Việt Nam",
        categoryText: "Nước ép & Sinh tố",
        image: "assets/images/sinh-to-bo.jpg",
        desc: "Sinh tố bơ xay cùng sữa, có kết cấu sánh mịn và béo thơm."
    },
    {
        id: 115,
        name: "Sinh tố xoài",
        price: 35000,
        category: "juice",
        province: "Việt Nam",
        categoryText: "Nước ép & Sinh tố",
        image: "assets/images/sinh-to-xoai.jpg",
        desc: "Xoài chín xay nhuyễn cùng sữa, có vị ngọt thơm tự nhiên."
    },

    {
        id: 116,
        name: "Coca-Cola",
        price: 15000,
        category: "soft-drinks",
        province: "Quốc tế",
        categoryText: "Nước ngọt",
        image: "assets/images/coca-cola.jpg",
        desc: "Nước giải khát có gas với hương vị cola đặc trưng."
    },
    {
        id: 117,
        name: "Pepsi",
        price: 15000,
        category: "soft-drinks",
        province: "Quốc tế",
        categoryText: "Nước ngọt",
        image: "assets/images/pepsi.jpg",
        desc: "Nước ngọt có gas với hương vị cola sảng khoái."
    },
    {
        id: 118,
        name: "Red Bull",
        price: 18000,
        category: "soft-drinks",
        province: "Quốc tế",
        categoryText: "Nước đóng chai",
        image: "assets/images/red-bull.jpg",
        desc: "Nước tăng lực đóng lon với hương vị đặc trưng."
    },
    {
        id: 119,
        name: "Nước suối Aquafina",
        price: 10000,
        category: "soft-drinks",
        province: "Việt Nam",
        categoryText: "Nước đóng chai",
        image: "assets/images/aquafina.jpg",
        desc: "Nước uống tinh khiết đóng chai tiện lợi."
    },
    {
        id: 120,
        name: "Trà xanh Không Độ",
        price: 12000,
        category: "soft-drinks",
        province: "Việt Nam",
        categoryText: "Nước đóng chai",
        image: "assets/images/tra-xanh-khong-do.jpg",
        desc: "Trà xanh thanh mát, vị trà dịu nhẹ, thích hợp uống lạnh."
    }
];

function formatMoney(number) {
    return number.toLocaleString("vi-VN") + "đ";
}

function getOrders() {
    return JSON.parse(localStorage.getItem("viefood_group_order")) || [];
}

function saveOrders(orders) {
    localStorage.setItem("viefood_group_order", JSON.stringify(orders));
}

function getMembers() {
    return JSON.parse(localStorage.getItem("viefood_group_members")) || [];
}

function saveMembers(members) {
    localStorage.setItem("viefood_group_members", JSON.stringify(members));
}

function updateCartCount() {
    var orders = getOrders();
    var total = 0;

    orders.forEach(function(order) {
        total += Number(order.quantity) || 0;
    });

    cartCount.innerText = total;
}

function renderFoods() {
    foodGrid.innerHTML = "";

    var keyword = searchFood.value.trim().toLowerCase();

    var filteredFoods = foods.filter(function(food) {
        var matchCategory =
            currentCategory === "all" ||
            food.category === currentCategory;

        var matchKeyword =
            food.name.toLowerCase().includes(keyword) ||
            food.province.toLowerCase().includes(keyword) ||
            food.categoryText.toLowerCase().includes(keyword);

        return matchCategory && matchKeyword;
    });

    if (filteredFoods.length === 0) {
        foodGrid.innerHTML = `
            <div class="empty-food">
                Không tìm thấy món ăn phù hợp.
            </div>
        `;
        return;
    }

    filteredFoods.forEach(function(food) {
        foodGrid.innerHTML += `
            <div class="food-card">

                <div class="food-image">
                    <img
                        src="${food.image}"
                        alt="${food.name}"
                        onerror="this.onerror=null; this.src='assets/images/default-food.jpg';"
                    >
                </div>

                <div class="food-content">

                    <span class="food-category">
                        ${food.categoryText}
                    </span>

                    <h3>${food.name}</h3>

                    <p>${food.desc}</p>

                    <div class="food-price">
                        ${formatMoney(food.price)}
                    </div>

                    <div class="food-actions">

                        <div class="qty-box">

                            <button type="button"
                                onclick="decreaseQty(${food.id})">
                                −
                            </button>

                            <input
                                type="number"
                                id="qty-${food.id}"
                                value="1"
                                min="1"
                                step="1"
                            >

                            <button type="button"
                                onclick="increaseQty(${food.id})">
                                +
                            </button>

                        </div>

                        <button type="button"
                            class="add-cart-btn"
                            onclick="addFoodToGroup(${food.id})">
                            Thêm vào đơn
                        </button>

                    </div>

                </div>
            </div>
        `;
    });
}

function addFoodToGroup(foodId) {
    memberNameError.innerText = "";

    var name = memberName.value.trim();

    var namePattern = /^[A-Za-zÀ-ỹ\s]+$/;

    if (name === "") {
        memberNameError.innerText =
            "Vui lòng nhập tên người đặt.";

        memberName.focus();
        return;
    }

    if (!namePattern.test(name)) {
        memberNameError.innerText =
            "Tên người đặt chỉ được chứa chữ cái.";

        memberName.focus();
        return;
    }

    var selectedFood = foods.find(function(food) {
        return food.id === foodId;
    });

    if (!selectedFood) {
        alert("Không tìm thấy món ăn.");
        return;
    }

    var qtyInput = document.getElementById("qty-" + foodId);
    var qty = Number(qtyInput.value);

    if (!Number.isInteger(qty) || qty < 1) {
        alert("Vui lòng nhập số lượng hợp lệ.");
        qtyInput.value = 1;
        return;
    }

    var orders = getOrders();

    var orderItem = {
        member: name,
        foodName: selectedFood.name,
        price: selectedFood.price,
        quantity: qty,
        total: selectedFood.price * qty
    };

    orders.push(orderItem);

    saveOrders(orders);

    var members = getMembers();

    if (!members.includes(name)) {
        members.push(name);
        saveMembers(members);
    }
    updateCartCount();

qtyInput.value = 1;

// Hiển thị thông báo và hiệu ứng pháo hoa
showAddToCartEffect(selectedFood.name);
}

function increaseQty(id) {
    var input = document.getElementById("qty-" + id);

    if (input) {
        input.value = Math.max(1, Number(input.value) || 1) + 1;
    }
}

function decreaseQty(id) {
    var input = document.getElementById("qty-" + id);

    if (input) {
        input.value = Math.max(1, (Number(input.value) || 1) - 1);
    }
}

// LỌC THEO VÙNG MIỀN
var regionCards = document.querySelectorAll(".region-card");
var foodFilterButtons = document.querySelectorAll(".food-filter-btn");

function updateRegionActive(selectedButton) {
    regionCards.forEach(function(button) {
        button.classList.remove("active");
    });

    foodFilterButtons.forEach(function(button) {
        button.classList.remove("active");
    });

    selectedButton.classList.add("active");
}

regionCards.forEach(function(button) {
    button.addEventListener("click", function() {
        updateRegionActive(this);

        currentCategory = this.dataset.category;

        renderFoods();
    });
});

foodFilterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        updateRegionActive(this);

        currentCategory = this.dataset.category;

        renderFoods();
    });
});

// TÌM KIẾM MÓN ĂN
searchFood.addEventListener("input", function() {
    renderFoods();
});

foodTab.addEventListener("click", function() {
    foodTab.classList.add("active");
    drinkTab.classList.remove("active");

    regionBox.hidden = false;
    drinkCategoryBox.hidden = true;

    currentCategory = "all";

    updateRegionActive(foodFilterButtons[0]);

    renderFoods();
});

drinkTab.addEventListener("click", function() {
    drinkTab.classList.add("active");
    foodTab.classList.remove("active");

    regionBox.hidden = true;
    drinkCategoryBox.hidden = false;

    document.querySelectorAll(".drink-category-btn").forEach(function(button) {
        button.classList.remove("active");
    });

    renderDrinks();
});

// LỌC DANH MỤC NƯỚC GIẢI KHÁT
var drinkCategoryButtons = document.querySelectorAll(".drink-category-btn");

drinkCategoryButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        drinkCategoryButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

        renderDrinks();
    });
});

// TÌM KIẾM THEO TAB HIỆN TẠI
searchFood.addEventListener("input", function() {
    if (drinkTab.classList.contains("active")) {
        renderDrinks();
    } else {
        renderFoods();
    }
});


function renderDrinks() {
    foodGrid.innerHTML = "";

    var keyword = searchFood.value.trim().toLowerCase();

    var drinkButtons = document.querySelectorAll(".drink-category-btn");
    var activeDrinkButton = document.querySelector(".drink-category-btn.active");

    var filteredDrinks = drinks.filter(function(drink) {
        var matchCategory = !activeDrinkButton ||
            drink.category === activeDrinkButton.dataset.category;

        var matchKeyword =
            drink.name.toLowerCase().includes(keyword) ||
            drink.province.toLowerCase().includes(keyword) ||
            drink.categoryText.toLowerCase().includes(keyword);

        return matchCategory && matchKeyword;
    });

    if (filteredDrinks.length === 0) {
        foodGrid.innerHTML = `
            <div class="empty-food">
                Không tìm thấy thức uống phù hợp.
            </div>
        `;
        return;
    }

    filteredDrinks.forEach(function(drink) {
        foodGrid.innerHTML += `
            <div class="food-card">

                <div class="food-image">
                    <img
                        src="${drink.image}"
                        alt="${drink.name}"
                        onerror="this.onerror=null; this.src='assets/images/default-food.jpg';"
                    >
                </div>

                <div class="food-content">

                    <span class="food-category">
                        ${drink.categoryText}
                    </span>

                    <h3>${drink.name}</h3>

                    <p>${drink.desc}</p>

                    <div class="food-price">
                        ${formatMoney(drink.price)}
                    </div>

                    <div class="food-actions">

                        <div class="qty-box">

                            <button type="button"
                                onclick="decreaseQty(${drink.id})">
                                −
                            </button>

                            <input
                                type="number"
                                id="qty-${drink.id}"
                                value="1"
                                min="1"
                                step="1"
                            >

                            <button type="button"
                                onclick="increaseQty(${drink.id})">
                                +
                            </button>

                        </div>

                        <button type="button"
                            class="add-cart-btn"
                            onclick="addDrinkToGroup(${drink.id})">
                            Thêm vào đơn
                        </button>

                    </div>
                </div>
            </div>
        `;
    });
}

function addDrinkToGroup(drinkId) {
    memberNameError.innerText = "";

    var name = memberName.value.trim();

    var namePattern = /^[A-Za-zÀ-ỹ\s]+$/;

    if (name === "") {
        memberNameError.innerText = "Vui lòng nhập tên người đặt.";
        memberName.focus();
        return;
    }

    if (!namePattern.test(name)) {
        memberNameError.innerText = "Tên người đặt chỉ được chứa chữ cái.";
        memberName.focus();
        return;
    }

    var selectedDrink = drinks.find(function(drink) {
        return drink.id === drinkId;
    });

    if (!selectedDrink) {
        alert("Không tìm thấy thức uống.");
        return;
    }

    var qtyInput = document.getElementById("qty-" + drinkId);
    var qty = Number(qtyInput.value);

    if (!Number.isInteger(qty) || qty < 1) {
        alert("Vui lòng nhập số lượng hợp lệ.");
        qtyInput.value = 1;
        return;
    }

    var orders = getOrders();

    orders.push({
        member: name,
        foodName: selectedDrink.name,
        price: selectedDrink.price,
        quantity: qty,
        total: selectedDrink.price * qty
    });

    saveOrders(orders);

    var members = getMembers();

    if (!members.includes(name)) {
        members.push(name);
        saveMembers(members);
    }
    updateCartCount();

qtyInput.value = 1;

// Hiển thị thông báo và hiệu ứng pháo hoa
showAddToCartEffect(selectedDrink.name);
}
/* =========================================
   VIEFOOD - HIỆU ỨNG THÊM MÓN VÀO ĐƠN NHÓM
========================================= */

function showAddToCartEffect(foodName) {

    // Xóa thông báo cũ nếu có
    var oldToast = document.querySelector(".viefood-toast");

    if (oldToast) {
        oldToast.remove();
    }

    // Tạo thông báo
    var toast = document.createElement("div");

    toast.className = "viefood-toast";

    toast.innerHTML = `
        <span class="viefood-toast-icon">🎉</span>
        <span class="viefood-toast-message">
            Đã thêm ${foodName} vào đơn nhóm!
        </span>
    `;

    document.body.appendChild(toast);

    // Hiển thị thông báo
    requestAnimationFrame(function() {
        toast.classList.add("show");
    });

    // Tạo canvas pháo hoa
    var canvas = document.createElement("canvas");

    canvas.className = "viefood-fireworks";

    document.body.appendChild(canvas);

    var ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    var particles = [];

    // Tạo pháo hoa
    function createFirework(x, y) {

        var colors = [
            "#ff5e14",
            "#ffcc00",
            "#ff4081",
            "#00c8ff",
            "#a855f7",
            "#ff8c42"
        ];

        for (var i = 0; i < 45; i++) {

            var angle = Math.PI * 2 * i / 45;
            var speed = Math.random() * 5 + 2;

            particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                color: colors[
                    Math.floor(Math.random() * colors.length)
                ],
                size: Math.random() * 4 + 2
            });
        }
    }

    // Bắn pháo hoa tại nhiều vị trí
    createFirework(
        canvas.width * 0.25,
        canvas.height * 0.35
    );

    createFirework(
        canvas.width * 0.75,
        canvas.height * 0.3
    );

    createFirework(
        canvas.width * 0.5,
        canvas.height * 0.2
    );

    // Chạy hiệu ứng
    var animation;

    function animateFireworks() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(function(particle) {

            particle.x += particle.vx;
            particle.y += particle.vy;

            particle.vy += 0.04;

            particle.life -= 0.012;

            ctx.globalAlpha = Math.max(0, particle.life);

            ctx.fillStyle = particle.color;

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fill();
        });

        ctx.globalAlpha = 1;

        particles = particles.filter(function(particle) {
            return particle.life > 0;
        });

        if (particles.length > 0) {
            animation = requestAnimationFrame(animateFireworks);
        } else {
            cancelAnimationFrame(animation);
            canvas.remove();
        }
    }

    animateFireworks();

    // Tự động ẩn thông báo sau 3 giây
    setTimeout(function() {

        toast.classList.remove("show");

        setTimeout(function() {
            toast.remove();
        }, 400);

    }, 3000);
}