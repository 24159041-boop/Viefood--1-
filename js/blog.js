
/* =========================================
   VIEFOOD - BLOG ẨM THỰC VIỆT NAM
   Lấy đầy đủ món ăn từ menu.js
========================================= */

/* =========================================
   1. DỮ LIỆU BLOG
========================================= */

// Chọn món trực tiếp từ mảng foods trong menu.js
// Không tạo thêm món ăn ngoài thực đơn.

const blogFoods = [
    {
        id: 1,
        title: "Phở bò Hà Nội",
        category: "Ẩm thực miền Bắc",
        region: "mien-bac",
        image: "assets/images/pho-bo-ha-noi.jpg",
        description: "Phở bò Hà Nội là món ăn truyền thống nổi tiếng với nước dùng trong, thơm mùi quế hồi và thịt bò mềm.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Phở bò Hà Nội là một trong những món ăn tiêu biểu của ẩm thực miền Bắc. Món ăn nổi bật với nước dùng được ninh từ xương bò, kết hợp cùng bánh phở mềm và thịt bò.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Xương bò, thịt bò, bánh phở, hành, gừng, quế, hồi và các loại rau thơm.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước dùng thanh ngọt, thơm mùi gia vị truyền thống, kết hợp với bánh phở mềm tạo nên hương vị đặc trưng.</p>
        `
    },
    {
        id: 2,
        title: "Bún chả Hà Nội",
        category: "Ẩm thực miền Bắc",
        region: "mien-bac",
        image: "assets/images/bun-cha-ha-noi.jpg",
        description: "Bún chả Hà Nội hấp dẫn với thịt nướng thơm, bún tươi và nước chấm chua ngọt.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bún chả là món ăn quen thuộc của người Hà Nội, gồm bún tươi, chả thịt nướng và nước mắm pha.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Thịt lợn, bún tươi, nước mắm, đu đủ xanh, cà rốt và rau sống.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Thịt nướng thơm, nước chấm hài hòa giữa vị chua, ngọt và mặn.</p>
        `
    },
    {
        id: 3,
        title: "Chả cá Lã Vọng",
        category: "Ẩm thực miền Bắc",
        region: "mien-bac",
        image: "assets/images/cha-ca-la-vong.jpg",
        description: "Món cá ướp nghệ, nướng và chiên cùng thì là, hành lá, mang hương vị Hà Nội đặc trưng.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Chả cá Lã Vọng là đặc sản nổi tiếng của Hà Nội, được chế biến từ cá tẩm ướp gia vị rồi nướng và chiên nóng.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Cá, nghệ, riềng, mẻ, thì là, hành lá và mắm tôm.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Cá béo thơm, kết hợp với thì là, hành lá và mắm tôm tạo nên hương vị đặc biệt.</p>
        `
    },
    {
        id: 4,
        title: "Bánh đa cua Hải Phòng",
        category: "Ẩm thực miền Bắc",
        region: "mien-bac",
        image: "assets/images/banh-da-cua-hai-phong.jpg",
        description: "Đặc sản Hải Phòng với sợi bánh đa đỏ, riêu cua và nước dùng đậm đà.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bánh đa cua là món ăn đặc trưng của Hải Phòng, nổi bật với sợi bánh đa đỏ và phần nước dùng cua thơm ngon.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Bánh đa đỏ, cua đồng, cà chua, rau muống, chả lá lốt và gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước dùng ngọt từ cua, kết hợp cùng các loại topping tạo nên món ăn hấp dẫn.</p>
        `
    },
    {
        id: 5,
        title: "Nem cua bể Hải Phòng",
        category: "Ẩm thực miền Bắc",
        region: "mien-bac",
        image: "assets/images/nem-cua-be-hai-phong.png",
        description: "Nem cua bể nổi bật với lớp vỏ giòn rụm và nhân hải sản đầy đặn.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Nem cua bể là món đặc sản Hải Phòng, thường được gói thành hình vuông và chiên vàng giòn.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Thịt cua, tôm, thịt lợn, miến, mộc nhĩ, trứng và bánh đa nem.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Lớp vỏ giòn bên ngoài kết hợp với phần nhân mềm, thơm và đậm vị.</p>
        `
    },
    {
        id: 6,
        title: "Chả mực Hạ Long",
        category: "Ẩm thực miền Bắc",
        region: "mien-bac",
        image: "assets/images/cha-muc-ha-long.png",
        description: "Chả mực Hạ Long có độ dai giòn tự nhiên, thơm vị mực tươi.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Chả mực Hạ Long là đặc sản nổi tiếng của Quảng Ninh, được chế biến từ mực tươi giã hoặc xay rồi chiên vàng.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Mực tươi, hành, tiêu, nước mắm và gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Chả mực có độ giòn dai, vị ngọt tự nhiên và mùi thơm hấp dẫn.</p>
        `
    },
    {
        id: 7,
        title: "Thịt trâu gác bếp",
        category: "Ẩm thực miền Bắc",
        region: "mien-bac",
        image: "assets/images/thit-trau-gac-bep.jpg",
        description: "Đặc sản vùng núi Tây Bắc với thịt trâu hun khói và gia vị mắc khén.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Thịt trâu gác bếp là món ăn truyền thống của đồng bào vùng Tây Bắc, được tẩm ướp rồi hun khói để bảo quản.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Thịt trâu, mắc khén, hạt dổi, ớt, gừng và các gia vị địa phương.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Thịt có vị đậm đà, mùi khói đặc trưng và hương thơm của gia vị núi rừng.</p>
        `
    },
    {
        id: 8,
        title: "Cơm lam Bắc Kạn",
        category: "Ẩm thực miền Bắc",
        region: "mien-bac",
        image: "assets/images/com-lam-bac-kan.jpg",
        description: "Cơm lam được nấu trong ống tre, có hương thơm tự nhiên của nếp và tre.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Cơm lam là món ăn truyền thống của nhiều cộng đồng vùng núi phía Bắc, được nấu trong ống tre hoặc nứa.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Gạo nếp, ống tre hoặc nứa, nước và lá chuối.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Cơm dẻo thơm, có mùi tre nứa tự nhiên và thường được ăn cùng muối vừng hoặc món nướng.</p>
        `
    },
    {
        id: 9,
        title: "Khâu nhục Lạng Sơn",
        category: "Ẩm thực miền Bắc",
        region: "mien-bac",
        image: "assets/images/khau-nhuc-lang-son.jpg",
        description: "Món thịt ba chỉ hấp mềm cùng gia vị, có hương vị đậm đà đặc trưng.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Khâu nhục là món ăn đặc sản thường xuất hiện trong những dịp lễ, Tết và tiệc truyền thống ở Lạng Sơn.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Thịt ba chỉ, khoai môn, rau cải muối và các loại gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Thịt được chế biến mềm, béo và thấm đều gia vị.</p>
        `
    },
    {
        id: 10,
        title: "Cá kho làng Vũ Đại",
        category: "Ẩm thực miền Bắc",
        region: "mien-bac",
        image: "assets/images/ca-kho-lang-vu-dai.jpg",
        description: "Món cá kho truyền thống với màu nâu đẹp mắt và hương vị đậm đà.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Cá kho làng Vũ Đại là đặc sản nổi tiếng của Hà Nam, được kho trong niêu đất với thời gian dài.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Cá trắm, riềng, gừng, nước mắm, nước hàng và các gia vị truyền thống.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Cá săn chắc, thấm gia vị, có vị mặn ngọt hài hòa.</p>
        `
    },

    // MIỀN TRUNG
    {
        id: 11,
        title: "Nem chua Thanh Hóa",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/nem-chua-thanh-hoa.jpg",
        description: "Nem chua Thanh Hóa có vị chua nhẹ, cay thơm và độ giòn đặc trưng.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Nem chua Thanh Hóa là đặc sản nổi tiếng, được làm từ thịt lợn lên men tự nhiên.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Thịt lợn, bì lợn, thính gạo, tỏi, ớt và lá gói.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nem có vị chua dịu, cay nhẹ và mùi thơm đặc trưng.</p>
        `
    },
    {
        id: 12,
        title: "Chả tôm Thanh Hóa",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/cha-tom-thanh-hoa.jpg",
        description: "Chả tôm nướng vàng, thơm ngọt vị tôm và thường ăn kèm rau sống.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Chả tôm là món ăn nổi tiếng của Thanh Hóa, thường được nướng trên than cho đến khi vàng thơm.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Tôm tươi, thịt ba chỉ, bánh phở hoặc bánh đa nem và gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nhân tôm ngọt thơm, lớp vỏ bên ngoài vàng giòn.</p>
        `
    },
    {
        id: 13,
        title: "Bánh gai Tứ Trụ",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/banh-gai-tu-tru.jpg",
        description: "Bánh gai truyền thống với lớp vỏ dẻo thơm và nhân đậu xanh ngọt bùi.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bánh gai Tứ Trụ là đặc sản truyền thống của Thanh Hóa, có màu đen đặc trưng từ lá gai.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Lá gai, bột nếp, đậu xanh, dừa và đường.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Vỏ bánh dẻo thơm, nhân bánh ngọt bùi và béo nhẹ.</p>
        `
    },
    {
        id: 14,
        title: "Súp lươn Nghệ An",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/sup-luon-nghe-an.jpg",
        description: "Súp lươn Nghệ An nổi bật với vị cay nồng và phần thịt lươn đậm đà.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Súp lươn là món ăn đặc sản của Nghệ An, thường được dùng nóng cùng bánh mì hoặc bánh mướt.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Lươn, nghệ, hành, tiêu, ớt và các loại gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước súp nóng, thơm mùi nghệ và có vị cay đặc trưng.</p>
        `
    },
    {
        id: 15,
        title: "Cháo canh Nghệ An",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/chao-canh-nghe-an.jpg",
        description: "Món cháo canh với sợi bột mềm dai và nước dùng nóng hổi.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Cháo canh là món ăn dân dã quen thuộc ở Nghệ An, thường được ăn vào bữa sáng hoặc những ngày se lạnh.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Sợi bột mì hoặc bột lọc, xương, thịt và các loại gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước dùng đậm đà, sợi bánh mềm dai và dễ ăn.</p>
        `
    },
    {
        id: 16,
        title: "Bún bò Huế",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/bun-bo-hue.jpg",
        description: "Bún bò Huế nổi tiếng với nước dùng đậm đà, thơm sả và vị cay đặc trưng.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bún bò Huế là món ăn tiêu biểu của cố đô Huế, được yêu thích bởi hương vị đậm đà và nước dùng thơm mùi sả.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Bún, thịt bò, giò heo, sả, mắm ruốc, ớt và rau sống.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước dùng thơm, đậm vị, có vị cay nhẹ và mùi mắm ruốc đặc trưng.</p>
        `
    },
    {
        id: 17,
        title: "Cơm hến Huế",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/com-hen-hue.jpg",
        description: "Cơm hến kết hợp hến xào, rau sống, tóp mỡ và mắm ruốc.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Cơm hến là món ăn dân dã đặc trưng của Huế, kết hợp nhiều nguyên liệu tạo nên hương vị phong phú.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Cơm nguội, hến, rau thơm, bắp chuối, đậu phộng, tóp mỡ và mắm ruốc.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Món ăn có vị cay, mặn, béo và giòn hòa quyện trong cùng một phần cơm.</p>
        `
    },
    {
        id: 18,
        title: "Bánh bèo Huế",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/banh-beo-hue.jpg",
        description: "Bánh bèo nhỏ xinh với nhân tôm, tóp mỡ và nước mắm pha.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bánh bèo Huế là món ăn truyền thống thường được đựng trong những chén nhỏ.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Bột gạo, tôm, tóp mỡ, hành phi và nước mắm.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Bánh mềm mịn, ăn cùng nhân tôm và nước mắm đậm đà.</p>
        `
    },
    {
        id: 19,
        title: "Mì Quảng",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/mi-quang.jpg",
        description: "Mì Quảng có sợi mì bản lớn, nước dùng ít và phần topping phong phú.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Mì Quảng là món ăn đặc trưng của Quảng Nam, thường được ăn cùng bánh tráng nướng và rau sống.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Sợi mì, thịt, tôm, trứng cút, đậu phộng, rau sống và bánh tráng.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước dùng đậm vị nhưng không quá nhiều, kết hợp cùng rau sống tạo nên nét riêng.</p>
        `
    },
    {
        id: 20,
        title: "Cao lầu Hội An",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/cao-lau-hoi-an.jpg",
        description: "Cao lầu Hội An nổi bật với sợi mì dai, thịt xá xíu và rau sống.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Cao lầu là món ăn gắn liền với phố cổ Hội An, có cách chế biến và hương vị riêng biệt.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Sợi cao lầu, thịt xá xíu, rau sống, tóp mỡ và nước sốt.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Sợi mì dai, thịt thơm và nước sốt đậm đà.</p>
        `
    },
    {
        id: 21,
        title: "Bánh tráng cuốn thịt heo",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/banh-trang-cuon-thit-heo.jpg",
        description: "Món cuốn Đà Nẵng kết hợp thịt heo, rau sống, bánh tráng và mắm nêm.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bánh tráng cuốn thịt heo là món ăn nổi tiếng của Đà Nẵng, được thưởng thức bằng cách cuốn các nguyên liệu cùng nhau.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Thịt heo, bánh tráng, bánh phở, rau sống và mắm nêm.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Vị ngọt của thịt, độ tươi của rau và mắm nêm đậm đà tạo nên sự hài hòa.</p>
        `
    },
    {
        id: 22,
        title: "Bún chả cá Đà Nẵng",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/bun-cha-ca-da-nang.jpg",
        description: "Bún chả cá Đà Nẵng có nước dùng thanh ngọt và chả cá thơm dai.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bún chả cá là món ăn quen thuộc của người dân Đà Nẵng, thường được dùng vào bữa sáng.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Bún, chả cá, cá, cà chua, bí đỏ, thơm và rau sống.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước dùng thanh ngọt, chả cá dai thơm và có vị chua nhẹ.</p>
        `
    },
    {
        id: 23,
        title: "Nem nướng Nha Trang",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/nem-nuong-nha-trang.jpg",
        description: "Nem nướng Nha Trang ăn cùng bánh tráng, rau sống và nước chấm đặc biệt.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Nem nướng Nha Trang là món ăn nổi tiếng, thường được cuốn cùng nhiều loại rau và bánh tráng.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Thịt heo xay, bánh tráng, rau sống, đồ chua và nước chấm.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nem nướng thơm, ăn cùng nước chấm sánh béo và rau tươi.</p>
        `
    },
    {
        id: 24,
        title: "Cơm gà Phú Yên",
        category: "Ẩm thực miền Trung",
        region: "mien-trung",
        image: "assets/images/com-ga-phu-yen.jpg",
        description: "Cơm gà Phú Yên kết hợp cơm vàng thơm và thịt gà mềm ngọt.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Cơm gà Phú Yên là món ăn được nhiều người yêu thích với phần cơm nấu từ nước luộc gà.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Gạo, thịt gà, hành, rau răm và các loại gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Cơm thơm, hạt tơi, thịt gà mềm và nước chấm đậm vị.</p>
        `
    },

    // TÂY NGUYÊN
    {
        id: 25,
        title: "Gà nướng cơm lam",
        category: "Ẩm thực Tây Nguyên",
        region: "tay-nguyen",
        image: "assets/images/ga-nuong-com-lam.png",
        description: "Gà nướng thơm lừng ăn cùng cơm lam dẻo thơm, mang đậm hương vị núi rừng.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Gà nướng cơm lam là món ăn tiêu biểu của ẩm thực Tây Nguyên, thường xuất hiện trong các dịp lễ hội và sinh hoạt cộng đồng.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Gà, gạo nếp, ống tre, muối, ớt và các loại gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Gà nướng có lớp da vàng thơm, thịt mềm và cơm lam dẻo.</p>
        `
    },
    {
        id: 26,
        title: "Bún đỏ Buôn Ma Thuột",
        category: "Ẩm thực Tây Nguyên",
        region: "tay-nguyen",
        image: "assets/images/bun-do-buon-ma-thuot.jpg",
        description: "Bún đỏ Buôn Ma Thuột có sợi bún lớn, nước dùng đậm đà và màu sắc hấp dẫn.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bún đỏ là món ăn đặc trưng của Buôn Ma Thuột, Đắk Lắk, được biết đến với màu sắc bắt mắt.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Bún sợi lớn, cua đồng, trứng cút, rau và các loại gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước dùng đậm đà, sợi bún dai và phần topping phong phú.</p>
        `
    },
    {
        id: 27,
        title: "Phở khô Gia Lai",
        category: "Ẩm thực Tây Nguyên",
        region: "tay-nguyen",
        image: "assets/images/pho-kho-gia-lai.jpg",
        description: "Phở khô Gia Lai gồm một tô phở trộn và một tô nước dùng riêng.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Phở khô Gia Lai, còn được gọi là phở hai tô, là món ăn nổi tiếng của vùng đất Tây Nguyên.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Bánh phở khô, thịt bò hoặc thịt gà, hành phi, rau thơm và nước dùng.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Phần phở trộn đậm đà kết hợp với tô nước dùng nóng tạo nên cách thưởng thức độc đáo.</p>
        `
    },
    {
        id: 28,
        title: "Bò một nắng Gia Lai",
        category: "Ẩm thực Tây Nguyên",
        region: "tay-nguyen",
        image: "assets/images/bo-mot-nang-gia-lai.jpg",
        description: "Thịt bò được tẩm ướp và phơi một nắng, thường ăn kèm muối kiến vàng.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bò một nắng là đặc sản của Gia Lai, thường được chế biến bằng cách tẩm ướp thịt bò rồi phơi dưới nắng.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Thịt bò, sả, ớt, tiêu, muối và gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Thịt bò dai mềm, đậm vị và thường được nướng trước khi thưởng thức.</p>
        `
    },
    {
        id: 29,
        title: "Lẩu lá rừng Kon Tum",
        category: "Ẩm thực Tây Nguyên",
        region: "tay-nguyen",
        image: "assets/images/lau-la-rung-kon-tum.jpg",
        description: "Món lẩu đặc trưng kết hợp nhiều loại lá rừng và nguyên liệu địa phương.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Lẩu lá rừng là món ăn mang nét riêng của ẩm thực Tây Nguyên, sử dụng nhiều loại lá và rau rừng.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Các loại lá rừng ăn được, thịt, cá và gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước lẩu có hương vị tự nhiên của rau lá và nguyên liệu địa phương.</p>
        `
    },
    {
        id: 30,
        title: "Bánh ướt lòng gà Đà Lạt",
        category: "Ẩm thực Tây Nguyên",
        region: "tay-nguyen",
        image: "assets/images/banh-uot-long-ga-da-lat.jpg",
        description: "Bánh ướt mềm ăn cùng lòng gà, thịt gà và nước mắm pha.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bánh ướt lòng gà là món ăn nổi tiếng của Đà Lạt, kết hợp bánh ướt với thịt gà và lòng gà.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Bánh ướt, thịt gà, lòng gà, hành phi, rau thơm và nước mắm.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Bánh mềm, thịt gà ngọt và nước mắm chua ngọt hài hòa.</p>
        `
    },

    // MIỀN NAM
    {
        id: 31,
        title: "Cơm tấm Sài Gòn",
        category: "Ẩm thực miền Nam",
        region: "mien-nam",
        image: "assets/images/com-tam-sai-gon.jpg",
        description: "Cơm tấm Sài Gòn nổi tiếng với sườn nướng, bì, chả và nước mắm.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Cơm tấm là món ăn quen thuộc tại TP. Hồ Chí Minh, thường được ăn vào bữa sáng, trưa hoặc tối.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Gạo tấm, sườn nướng, bì, chả trứng, mỡ hành và nước mắm.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Cơm thơm, sườn nướng đậm đà và nước mắm chua ngọt tạo nên hương vị đặc trưng.</p>
        `
    },
    {
        id: 32,
        title: "Bánh mì Sài Gòn",
        category: "Ẩm thực miền Nam",
        region: "mien-nam",
        image: "assets/images/banh-mi-sai-gon.jpg",
        description: "Bánh mì giòn rụm với nhiều loại nhân và rau ăn kèm.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bánh mì Sài Gòn là món ăn đường phố phổ biến, được yêu thích bởi sự tiện lợi và đa dạng nguyên liệu.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Bánh mì, thịt, pate, chả, dưa leo, rau thơm, đồ chua và nước sốt.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Vỏ bánh giòn, nhân đa dạng và các loại nước sốt tạo nên hương vị hấp dẫn.</p>
        `
    },
    {
        id: 33,
        title: "Hủ tiếu Nam Vang",
        category: "Ẩm thực miền Nam",
        region: "mien-nam",
        image: "assets/images/hu-tieu-nam-vang.jpg",
        description: "Hủ tiếu Nam Vang có nước dùng thanh ngọt cùng nhiều loại topping.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Hủ tiếu Nam Vang là món ăn phổ biến ở miền Nam, có sự giao thoa trong cách chế biến và thưởng thức.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Hủ tiếu, tôm, thịt, gan, trứng cút, hành phi và rau ăn kèm.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước dùng thanh ngọt, kết hợp nhiều loại topping tạo nên món ăn phong phú.</p>
        `
    },
    {
        id: 34,
        title: "Bánh xèo miền Tây",
        category: "Ẩm thực miền Nam",
        region: "mien-nam",
        image: "assets/images/banh-xeo-mien-tay.jpg",
        description: "Bánh xèo vàng giòn với nhân tôm thịt, ăn kèm rau sống và nước chấm.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bánh xèo miền Tây là món ăn dân dã nổi tiếng với kích thước lớn, lớp vỏ vàng giòn và nhân phong phú.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Bột gạo, nước cốt dừa, tôm, thịt, giá đỗ và rau sống.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Vỏ bánh giòn, nhân ngọt thơm và ăn cùng rau sống, nước mắm chua ngọt.</p>
        `
    },
    {
        id: 35,
        title: "Lẩu mắm Cần Thơ",
        category: "Ẩm thực miền Nam",
        region: "mien-nam",
        image: "assets/images/lau-mam-can-tho.jpg",
        description: "Lẩu mắm đậm đà với nhiều loại cá, hải sản và rau đặc trưng miền Tây.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Lẩu mắm là món ăn đặc trưng của miền Tây Nam Bộ, thường được thưởng thức trong những bữa ăn sum họp.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Mắm cá, cá, tôm, mực, thịt và nhiều loại rau đồng.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước lẩu có mùi thơm đặc trưng của mắm, vị đậm đà và nhiều loại rau ăn kèm.</p>
        `
    },
    {
        id: 36,
        title: "Bún cá Châu Đốc",
        category: "Ẩm thực miền Nam",
        region: "mien-nam",
        image: "assets/images/bun-ca-chau-doc.jpg",
        description: "Bún cá Châu Đốc có nước dùng vàng thơm, cá mềm và rau ăn kèm phong phú.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bún cá Châu Đốc là món ăn nổi tiếng của An Giang, mang hương vị đặc trưng của vùng sông nước.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Cá lóc, bún, nghệ, sả, ngải bún và rau ăn kèm.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước dùng thơm, có màu vàng đặc trưng và vị ngọt tự nhiên từ cá.</p>
        `
    },
    {
        id: 37,
        title: "Bánh canh Trảng Bàng",
        category: "Ẩm thực miền Nam",
        region: "mien-nam",
        image: "assets/images/banh-canh-trang-bang.jpg",
        description: "Bánh canh Trảng Bàng có sợi bánh mềm dai và nước dùng đậm đà.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bánh canh Trảng Bàng là đặc sản Tây Ninh, được nhiều người biết đến với nước dùng nóng và sợi bánh canh đặc trưng.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Bánh canh, giò heo, thịt heo, hành lá và gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước dùng ngọt thanh, sợi bánh dai mềm và thịt được nấu chín mềm.</p>
        `
    },
    {
        id: 38,
        title: "Bánh khọt Vũng Tàu",
        category: "Ẩm thực miền Nam",
        region: "mien-nam",
        image: "assets/images/banh-khot-vung-tau.jpg",
        description: "Bánh khọt nhỏ giòn, phủ tôm và ăn cùng rau sống, nước mắm.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bánh khọt là món ăn nổi tiếng của Vũng Tàu, được đổ trong khuôn nhỏ và chiên đến khi vàng giòn.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Bột gạo, tôm, hành lá, nước cốt dừa và rau sống.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Bánh có lớp đáy giòn, phần trên mềm và thơm vị tôm.</p>
        `
    },
    {
        id: 39,
        title: "Lẩu cá đuối Vũng Tàu",
        category: "Ẩm thực miền Nam",
        region: "mien-nam",
        image: "assets/images/lau-ca-duoi-vung-tau.jpg",
        description: "Lẩu cá đuối nổi bật với vị chua thanh, cá mềm và rau ăn kèm.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Lẩu cá đuối là món ăn được nhiều người yêu thích khi đến Vũng Tàu.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Cá đuối, măng chua, cà chua, rau ăn lẩu và gia vị.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Nước lẩu chua thanh, kết hợp với thịt cá đuối mềm và các loại rau.</p>
        `
    },
    {
        id: 40,
        title: "Bánh pía Sóc Trăng",
        category: "Ẩm thực miền Nam",
        region: "mien-nam",
        image: "assets/images/banh-pia-soc-trang.jpg",
        description: "Bánh pía Sóc Trăng có nhiều lớp vỏ mỏng cùng nhân đậu xanh và sầu riêng.",
        content: `
            <h3>Giới thiệu món ăn</h3>
            <p>Bánh pía là đặc sản nổi tiếng của Sóc Trăng, thường được dùng làm quà biếu.</p>
            <h3>Nguyên liệu chính</h3>
            <p>Bột mì, đậu xanh, sầu riêng, đường và lòng đỏ trứng muối.</p>
            <h3>Đặc trưng hương vị</h3>
            <p>Vỏ bánh nhiều lớp mềm, nhân ngọt bùi và thơm mùi sầu riêng.</p>
        `
    }
];
    
/* =========================================
   1A. NỘI DUNG CHI TIẾT 40 MÓN ĂN
   Giới thiệu - Nguyên liệu - Cách chế biến
   - Địa chỉ thưởng thức
========================================= */

const blogDetails = {
    1: {
        intro: "Phở bò Hà Nội là biểu tượng của ẩm thực Thủ đô. Món ăn hình thành từ văn hóa ẩm thực miền Bắc, nổi bật bởi nước dùng trong, vị ngọt tự nhiên từ xương bò và hương thơm của các loại gia vị truyền thống.",
        ingredients: "500g bánh phở; 500g xương bò; 300g thịt bò; 1 củ gừng; 2 củ hành tây; quế, hồi, thảo quả; hành lá, rau mùi; nước mắm và gia vị.",
        recipe: "1. Rửa sạch xương bò, chần qua nước sôi. 2. Nướng gừng và hành tây cho thơm. 3. Ninh xương với nước trong khoảng 3–4 giờ, thêm quế, hồi và thảo quả. 4. Nêm nước dùng vừa ăn. 5. Trụng bánh phở, xếp thịt bò thái mỏng lên trên. 6. Chan nước dùng nóng và thêm hành lá, rau thơm.",
        address: "Hà Nội: Khu phố cổ, đặc biệt các tuyến phố Bát Đàn, Lý Quốc Sư và khu vực Hoàn Kiếm."
    },
    2: {
        intro: "Bún chả là món ăn truyền thống của Hà Nội, gắn liền với văn hóa ẩm thực đường phố. Điểm đặc biệt nằm ở thịt lợn được nướng trên than hoa, ăn cùng bún tươi, rau sống và nước mắm chua ngọt.",
        ingredients: "500g thịt ba chỉ; 300g thịt nạc vai xay; 500g bún tươi; tỏi, hành khô; nước mắm; đường; giấm; đu đủ xanh; cà rốt; rau sống.",
        recipe: "1. Thái thịt ba chỉ thành lát mỏng, ướp thịt xay với hành, tỏi, nước mắm và gia vị. 2. Viên thịt xay thành miếng nhỏ. 3. Ướp khoảng 30 phút. 4. Nướng thịt trên than hoa đến khi vàng thơm. 5. Pha nước mắm với đường, giấm, nước và tỏi. 6. Thêm đu đủ, cà rốt ngâm chua. 7. Dùng cùng bún và rau sống.",
        address: "Hà Nội: Khu phố cổ, khu vực phố Hàng Mành, Hàng Quạt và các tuyến phố ẩm thực quanh Hoàn Kiếm."
    },
    3: {
        intro: "Chả cá Lã Vọng là đặc sản lâu đời của Hà Nội. Món ăn nổi bật với cá được tẩm ướp nghệ, riềng, mẻ rồi nướng và chiên cùng hành lá, thì là. Đây là nét đặc sắc trong văn hóa thưởng thức món ăn miền Bắc.",
        ingredients: "600g cá lăng; 1 củ riềng; nghệ; mẻ; mắm tôm; thì là; hành lá; đậu phộng rang; bún tươi; rau thơm.",
        recipe: "1. Làm sạch cá, cắt thành miếng vừa ăn. 2. Giã riềng, nghệ, trộn cùng mẻ, mắm tôm và gia vị. 3. Ướp cá khoảng 30–45 phút. 4. Nướng cá đến khi chín vàng. 5. Đun nóng chảo với dầu ăn, cho cá vào đảo nhẹ. 6. Thêm hành lá và thì là. 7. Ăn nóng cùng bún, đậu phộng và mắm tôm.",
        address: "Hà Nội: Khu phố Chả Cá, quận Hoàn Kiếm và khu vực phố cổ."
    },
    4: {
        intro: "Bánh đa cua là món ăn đặc trưng của Hải Phòng. Món ăn gây ấn tượng bởi sợi bánh đa đỏ, nước dùng nấu từ cua đồng, riêu cua béo thơm và các loại rau ăn kèm.",
        ingredients: "500g bánh đa đỏ; 500g cua đồng; cà chua; hành khô; rau muống; rau rút; chả lá lốt; gia vị; hành lá.",
        recipe: "1. Rửa cua, tách mai và xay hoặc giã phần thân cua. 2. Lọc cua lấy nước. 3. Đun nhỏ lửa để riêu cua nổi lên rồi vớt riêng. 4. Phi hành, xào cà chua rồi cho vào nồi nước cua. 5. Nêm gia vị vừa ăn. 6. Luộc rau và trụng bánh đa. 7. Xếp bánh đa, riêu cua, chả và rau vào bát rồi chan nước dùng.",
        address: "Hải Phòng: Khu vực chợ Cát Bi, chợ Đổ và các tuyến phố ẩm thực trung tâm thành phố."
    },
    5: {
        intro: "Nem cua bể là đặc sản nổi tiếng của Hải Phòng. Khác với nem cuốn dài thông thường, món ăn được gói thành hình vuông, bên trong có nhân cua, tôm và thịt, sau đó chiên vàng giòn.",
        ingredients: "200g thịt cua; 150g tôm; 200g thịt lợn; miến; mộc nhĩ; nấm hương; trứng gà; bánh đa nem; cà rốt; giá đỗ; gia vị.",
        recipe: "1. Luộc và gỡ lấy thịt cua, làm sạch tôm. 2. Ngâm miến, mộc nhĩ và nấm hương rồi thái nhỏ. 3. Trộn các nguyên liệu cùng thịt xay và trứng. 4. Nêm gia vị. 5. Gói nhân thành hình vuông bằng bánh đa nem. 6. Chiên nem hai lần ở nhiệt độ phù hợp để vỏ giòn và nhân chín. 7. Dùng cùng bún, rau sống và nước chấm.",
        address: "Hải Phòng: Khu vực phố Cầu Đất, chợ Cố Đạo và trung tâm thành phố."
    },
    6: {
        intro: "Chả mực Hạ Long là đặc sản nổi tiếng của Quảng Ninh. Món ăn được làm từ mực tươi giã hoặc xay, giữ lại độ giòn dai tự nhiên và vị ngọt đặc trưng của hải sản vùng biển.",
        ingredients: "500g mực mai tươi; 100g tôm hoặc thịt tùy công thức; hành tím; tỏi; tiêu; nước mắm; thì là; dầu ăn.",
        recipe: "1. Làm sạch mực, để ráo và thái miếng. 2. Giã hoặc xay mực vừa phải để giữ độ dai. 3. Trộn với hành, tỏi, tiêu và nước mắm. 4. Quết hỗn hợp đến khi kết dính. 5. Nặn thành miếng dẹt. 6. Chiên vàng hai mặt. 7. Thưởng thức cùng xôi, bánh cuốn hoặc cơm nóng.",
        address: "Quảng Ninh: Khu vực chợ Hạ Long 1, chợ Hạ Long 2 và các khu ẩm thực tại thành phố Hạ Long."
    },
    7: {
        intro: "Thịt trâu gác bếp là đặc sản của đồng bào vùng Tây Bắc. Phương pháp hun khói truyền thống giúp thịt có hương thơm đặc trưng, kết hợp với mắc khén và hạt dổi tạo nên hương vị núi rừng.",
        ingredients: "1kg thịt trâu; gừng; tỏi; ớt; mắc khén; hạt dổi; muối; gia vị; lá chuối hoặc que tre để chế biến.",
        recipe: "1. Chọn thịt trâu nạc, bỏ gân và thái thành dải dài. 2. Giã gừng, tỏi, ớt, mắc khén và hạt dổi. 3. Ướp thịt với hỗn hợp gia vị. 4. Xiên hoặc treo thịt lên giàn. 5. Hun khói bằng nhiệt vừa và kiểm soát vệ sinh, độ chín. 6. Khi ăn, hấp hoặc nướng lại cho mềm rồi xé sợi.",
        address: "Điện Biên, Sơn La, Lai Châu: Các khu chợ địa phương và khu vực bán đặc sản Tây Bắc tại trung tâm thành phố."
    },
    8: {
        intro: "Cơm lam là món ăn truyền thống của nhiều dân tộc vùng núi phía Bắc. Gạo nếp được cho vào ống tre hoặc nứa rồi nướng chín, tạo nên hương thơm tự nhiên và độ dẻo đặc trưng.",
        ingredients: "500g gạo nếp; ống tre hoặc nứa non; nước sạch; lá chuối; muối vừng hoặc muối lạc ăn kèm.",
        recipe: "1. Vo sạch gạo nếp và ngâm khoảng 4–6 giờ. 2. Để ráo gạo. 3. Lót lá chuối ở đầu ống tre, cho gạo vào khoảng 2/3 ống. 4. Thêm nước vừa đủ. 5. Bịt đầu ống bằng lá chuối. 6. Nướng đều trên than, thường xuyên xoay ống. 7. Khi cơm chín, để nguội bớt, tách vỏ tre và thưởng thức.",
        address: "Bắc Kạn: Khu vực chợ Đức Xuân và các điểm bán đặc sản địa phương; ngoài ra cơm lam còn phổ biến tại các khu du lịch cộng đồng vùng núi."
    },
    9: {
        intro: "Khâu nhục là món ăn có ảnh hưởng từ văn hóa ẩm thực của cộng đồng người Hoa và người Tày ở Lạng Sơn. Món ăn được chế biến cầu kỳ với thịt ba chỉ, khoai môn và các loại gia vị, sau đó hấp lâu cho mềm.",
        ingredients: "1kg thịt ba chỉ; khoai môn; rau cải muối; ngũ vị hương; hành; tỏi; xì dầu; dầu hào; gia vị.",
        recipe: "1. Luộc sơ thịt ba chỉ, dùng tăm châm phần da. 2. Chiên phần da cho vàng rồi ngâm nước để tạo độ phồng. 3. Cắt thịt thành miếng vừa ăn. 4. Chiên sơ khoai môn. 5. Pha nước sốt với gia vị, hành tỏi và rau cải muối. 6. Xếp thịt và khoai vào bát, chan sốt. 7. Hấp cách thủy khoảng 2–3 giờ đến khi thịt mềm.",
        address: "Lạng Sơn: Khu vực chợ Đông Kinh, chợ Giếng Vuông và các khu ẩm thực đặc sản địa phương."
    },
    10: {
        intro: "Cá kho làng Vũ Đại là đặc sản truyền thống của Hà Nam, nổi tiếng với cách kho cá trong niêu đất trong thời gian dài. Cá săn chắc, thấm gia vị và có màu nâu cánh gián đẹp mắt.",
        ingredients: "1kg cá trắm; riềng; gừng; hành; nước mắm; nước hàng; tiêu; ớt; thịt ba chỉ; niêu đất.",
        recipe: "1. Làm sạch cá và cắt khúc. 2. Thái riềng, gừng và thịt ba chỉ. 3. Lót riềng dưới đáy niêu. 4. Xếp cá, thịt và gia vị vào niêu. 5. Thêm nước mắm, nước hàng và nước dùng. 6. Kho nhỏ lửa nhiều giờ, kiểm tra lượng nước để cá không bị cháy. 7. Khi cá săn chắc và thấm gia vị thì hoàn thành.",
        address: "Hà Nam: Khu vực làng Vũ Đại, xã Hòa Hậu, huyện Lý Nhân và các cơ sở đặc sản địa phương."
    },

    11: {
        intro: "Nem chua Thanh Hóa là món đặc sản nổi tiếng của xứ Thanh. Món ăn được chế biến từ thịt lợn và bì, kết hợp với thính và quá trình lên men tự nhiên, tạo vị chua nhẹ và mùi thơm đặc trưng.",
        ingredients: "500g thịt lợn nạc tươi; 150g bì lợn đã làm sạch; thính gạo; tỏi; ớt; lá đinh lăng hoặc lá ổi; lá chuối; gia vị.",
        recipe: "1. Làm sạch và thái nhỏ bì lợn. 2. Xay thịt nạc trong điều kiện vệ sinh. 3. Trộn thịt, bì, thính và gia vị. 4. Gói thành từng chiếc cùng tỏi, ớt và lá. 5. Để lên men trong điều kiện nhiệt độ và thời gian được kiểm soát theo công thức an toàn. 6. Chỉ sử dụng khi nem đạt độ chua phù hợp và bảo đảm an toàn thực phẩm.",
        address: "Thanh Hóa: Khu vực chợ Vườn Hoa, chợ Đông Thành và các cửa hàng đặc sản tại thành phố Thanh Hóa."
    },
    12: {
        intro: "Chả tôm Thanh Hóa là món ăn đường phố được nhiều người yêu thích. Phần nhân tôm được giã nhuyễn hoặc xay cùng thịt, gói trong bánh phở rồi nướng vàng trên than.",
        ingredients: "300g tôm tươi; 150g thịt ba chỉ; bánh phở hoặc bánh đa nem; hành khô; tiêu; nước mắm; rau sống.",
        recipe: "1. Rửa sạch tôm, bóc vỏ và bỏ chỉ đen. 2. Băm hoặc xay tôm cùng thịt ba chỉ. 3. Nêm hành, tiêu và nước mắm. 4. Trải bánh phở, cho nhân vào rồi cuộn lại. 5. Nướng trên than hoặc áp chảo đến khi vàng đều. 6. Dùng nóng với rau sống và nước chấm.",
        address: "Thanh Hóa: Khu vực phố Nhà Thờ, phố Đào Duy Từ và các tuyến phố ẩm thực trung tâm."
    },
    13: {
        intro: "Bánh gai Tứ Trụ là đặc sản truyền thống của Thanh Hóa. Bánh có màu đen tự nhiên từ lá gai, lớp vỏ dẻo thơm từ gạo nếp và phần nhân đậu xanh ngọt bùi.",
        ingredients: "300g bột nếp; lá gai; 200g đậu xanh; dừa nạo; đường; dầu ăn; mè rang; lá chuối.",
        recipe: "1. Luộc lá gai, bỏ gân cứng rồi xay nhuyễn. 2. Trộn lá gai với bột nếp và đường để tạo vỏ bánh. 3. Hấp đậu xanh, nghiền nhuyễn rồi trộn với đường và dừa. 4. Chia vỏ và nhân thành phần bằng nhau. 5. Bọc nhân bằng vỏ bánh. 6. Gói bằng lá chuối và hấp đến khi bánh chín dẻo.",
        address: "Thanh Hóa: Khu vực làng Mía, xã Thọ Diên, huyện Thọ Xuân và các điểm bán đặc sản bánh gai Tứ Trụ."
    },
    14: {
        intro: "Súp lươn Nghệ An là món ăn đặc trưng của xứ Nghệ. Món ăn nổi bật với thịt lươn mềm, màu vàng của nghệ, vị cay nồng của ớt và nước dùng thơm béo.",
        ingredients: "500g lươn; nghệ tươi; hành tăm; hành lá; rau răm; ớt; tiêu; nước dùng; bánh mì hoặc bánh mướt.",
        recipe: "1. Làm sạch lươn bằng muối và chanh, rửa kỹ. 2. Luộc hoặc hấp lươn rồi gỡ thịt. 3. Phi thơm hành tăm và nghệ. 4. Cho lươn vào xào nhẹ cùng gia vị. 5. Thêm nước dùng và nấu nhỏ lửa. 6. Nêm vị cay vừa ăn, thêm hành lá và rau răm. 7. Dùng nóng cùng bánh mì hoặc bánh mướt.",
        address: "Nghệ An: Khu vực chợ Vinh, đường Đặng Thái Thân và các tuyến phố ẩm thực tại thành phố Vinh."
    },
    15: {
        intro: "Cháo canh Nghệ An là món ăn dân dã của người dân xứ Nghệ. Khác với cháo thông thường, món ăn sử dụng sợi bột mềm dai, kết hợp với nước dùng xương và thịt.",
        ingredients: "300g bột mì hoặc bột lọc; 500g xương heo; 200g thịt; hành lá; hành khô; tiêu; gia vị.",
        recipe: "1. Nhào bột với nước đến khi tạo thành khối dẻo. 2. Cán mỏng và cắt thành sợi. 3. Ninh xương để lấy nước dùng. 4. Xào thịt với hành và gia vị. 5. Cho sợi bột vào nồi nước dùng đang sôi. 6. Nấu đến khi sợi chín và nước hơi sánh. 7. Thêm thịt, hành lá và tiêu.",
        address: "Nghệ An: Khu vực thành phố Vinh, chợ Vinh và các quán ăn truyền thống tại các huyện trong tỉnh."
    },
    16: {
        intro: "Bún bò Huế là món ăn tiêu biểu của cố đô Huế. Món ăn nổi tiếng với nước dùng ninh từ xương, hương thơm của sả, mắm ruốc và vị cay đặc trưng.",
        ingredients: "500g bún sợi lớn; 500g xương bò; 300g thịt bò; 300g giò heo; sả; mắm ruốc Huế; ớt; hành; rau sống.",
        recipe: "1. Chần xương bò và giò heo qua nước sôi. 2. Ninh xương để lấy nước ngọt. 3. Đập dập sả, cho vào nồi nước dùng. 4. Hòa mắm ruốc với nước, lọc bỏ cặn rồi thêm vào nồi. 5. Luộc thịt bò và giò heo đến khi chín. 6. Nêm nước dùng với gia vị và sa tế. 7. Trụng bún, xếp thịt rồi chan nước dùng.",
        address: "Huế: Khu vực đường Nguyễn Công Trứ, Bà Triệu, Lý Thường Kiệt và các khu ẩm thực trung tâm."
    },
    17: {
        intro: "Cơm hến là món ăn dân dã nổi tiếng của Huế, gắn liền với đời sống người dân vùng sông Hương. Sự kết hợp giữa hến xào, cơm nguội, rau sống, tóp mỡ và mắm ruốc tạo nên hương vị phong phú.",
        ingredients: "300g hến; 2 bát cơm nguội; rau thơm; bắp chuối; giá đỗ; đậu phộng; tóp mỡ; ớt; mắm ruốc; hành khô.",
        recipe: "1. Ngâm và rửa sạch hến, luộc lấy thịt và nước luộc. 2. Xào hến với hành và gia vị. 3. Chuẩn bị rau sống, bắp chuối thái mỏng. 4. Rang đậu phộng và làm tóp mỡ. 5. Cho cơm vào bát. 6. Xếp hến, rau, đậu phộng và tóp mỡ lên trên. 7. Thêm mắm ruốc và chan một ít nước hến nóng.",
        address: "Huế: Khu vực cồn Hến, phường Vỹ Dạ và các tuyến phố ẩm thực gần sông Hương."
    },
    18: {
        intro: "Bánh bèo Huế là món ăn truyền thống được đựng trong những chiếc chén nhỏ. Bánh làm từ bột gạo, có bề mặt mềm mịn, ăn cùng tôm chấy, tóp mỡ và nước mắm.",
        ingredients: "200g bột gạo; 30g bột năng; 250g tôm tươi; hành lá; tóp mỡ; nước mắm; đường; ớt.",
        recipe: "1. Trộn bột gạo và bột năng với nước, để bột nghỉ. 2. Đổ bột vào chén nhỏ và hấp khoảng 5–7 phút. 3. Hấp hoặc luộc tôm rồi giã nhỏ. 4. Rang tôm với chút dầu để làm tôm chấy. 5. Phi hành và chuẩn bị tóp mỡ. 6. Rắc nhân lên bánh. 7. Dùng cùng nước mắm pha.",
        address: "Huế: Khu vực đường Nguyễn Bỉnh Khiêm, Phan Đình Phùng và các khu ẩm thực truyền thống."
    },
    19: {
        intro: "Mì Quảng là món ăn đặc trưng của Quảng Nam và Đà Nẵng. Món ăn có sợi mì bản lớn, nước dùng ít nhưng đậm vị, thường kết hợp với tôm, thịt, trứng cút, rau sống và bánh tráng.",
        ingredients: "300g mì Quảng; 200g tôm; 200g thịt heo; trứng cút; đậu phộng; bánh tráng; nghệ; hành; rau sống; gia vị.",
        recipe: "1. Rửa sạch tôm và thịt, thái thịt thành miếng. 2. Ướp với nghệ, hành và gia vị. 3. Xào thịt và tôm cho săn. 4. Thêm nước dùng và nấu đến khi nguyên liệu chín. 5. Luộc trứng cút. 6. Trụng mì, xếp rau sống và topping lên trên. 7. Chan một lượng nước dùng vừa đủ, thêm đậu phộng và bánh tráng.",
        address: "Quảng Nam và Đà Nẵng: Khu phố cổ Hội An, khu vực chợ Cồn và các tuyến phố ẩm thực Đà Nẵng."
    },
    20: {
        intro: "Cao lầu là món ăn gắn liền với phố cổ Hội An. Món ăn nổi bật bởi sợi mì vàng dai, thịt xá xíu, rau sống và phần nước sốt đậm đà.",
        ingredients: "300g sợi cao lầu; 300g thịt heo; ngũ vị hương; xì dầu; tỏi; rau sống; tóp mỡ; giá đỗ; gia vị.",
        recipe: "1. Rửa sạch thịt heo và thái thành miếng lớn. 2. Ướp thịt với xì dầu, ngũ vị hương, tỏi và gia vị. 3. Kho hoặc áp chảo thịt đến khi chín mềm. 4. Thái thịt thành lát mỏng. 5. Trụng sợi cao lầu và giá. 6. Xếp mì, rau sống, thịt xá xíu vào bát. 7. Rưới nước sốt và thêm tóp mỡ.",
        address: "Quảng Nam: Khu phố cổ Hội An, đặc biệt các khu vực đường Thái Phiên, Trần Phú và chợ Hội An."
    },
    21: {
        intro: "Bánh tráng cuốn thịt heo là món ăn nổi tiếng của Đà Nẵng. Điểm đặc biệt là thịt heo luộc có cả phần nạc và mỡ, cuốn cùng bánh tráng, rau sống và mắm nêm.",
        ingredients: "500g thịt heo ba chỉ; bánh tráng; bánh phở; dưa leo; chuối chát; khế; xà lách; rau thơm; mắm nêm; dứa; tỏi; ớt.",
        recipe: "1. Rửa sạch thịt heo và luộc cùng chút muối, hành. 2. Để nguội rồi thái lát mỏng. 3. Rửa sạch các loại rau, thái dưa leo và khế. 4. Pha mắm nêm với dứa băm, tỏi, ớt và đường. 5. Trải bánh tráng, thêm bánh phở, thịt và rau. 6. Cuốn chặt tay. 7. Chấm với mắm nêm.",
        address: "Đà Nẵng: Khu vực đường Trưng Nữ Vương, Duy Tân và các tuyến phố ẩm thực trung tâm."
    },
    22: {
        intro: "Bún chả cá Đà Nẵng là món ăn quen thuộc của người dân thành phố biển. Nước dùng được nấu từ cá và rau củ, có vị thanh ngọt, ăn cùng chả cá dai thơm.",
        ingredients: "500g bún; 300g chả cá; cá biển; cà chua; bí đỏ; thơm; hành; rau sống; hành lá; gia vị.",
        recipe: "1. Làm sạch cá và luộc lấy nước dùng. 2. Lọc bỏ xương, giữ phần thịt cá. 3. Xào cà chua và thơm với hành. 4. Cho vào nồi nước dùng, thêm bí đỏ. 5. Nấu đến khi rau củ mềm. 6. Thêm chả cá và nêm gia vị. 7. Trụng bún, xếp chả cá rồi chan nước dùng.",
        address: "Đà Nẵng: Khu vực đường Nguyễn Chí Thanh, Hùng Vương và chợ Hàn."
    },
    23: {
        intro: "Nem nướng Nha Trang là món ăn nổi tiếng của Khánh Hòa. Nem được làm từ thịt heo xay, nướng thơm trên than và cuốn với bánh tráng, rau sống, đồ chua cùng nước chấm sánh đặc.",
        ingredients: "500g thịt heo xay; tỏi; hành; tiêu; nước mắm; bánh tráng; bánh hỏi hoặc bún; rau sống; đồ chua; đậu phộng.",
        recipe: "1. Ướp thịt xay với tỏi, hành, tiêu và nước mắm. 2. Quết thịt cho dai. 3. Nặn thành thanh dài quanh que tre. 4. Nướng trên than đến khi chín vàng. 5. Chuẩn bị rau sống và đồ chua. 6. Pha nước chấm từ hỗn hợp tương, đậu phộng và gia vị. 7. Cuốn nem cùng bánh tráng và rau.",
        address: "Khánh Hòa: Khu vực đường Lê Lợi, Nguyễn Thị Minh Khai và chợ Đầm, thành phố Nha Trang."
    },
    24: {
        intro: "Cơm gà Phú Yên là món ăn quen thuộc của vùng đất miền Trung. Cơm thường được nấu bằng nước luộc gà, có màu vàng đẹp mắt và ăn kèm thịt gà xé, rau răm cùng nước mắm.",
        ingredients: "300g gạo; 1 con gà nhỏ; nghệ; tỏi; hành; rau răm; dưa leo; nước mắm; chanh; gia vị.",
        recipe: "1. Làm sạch gà, luộc cùng gừng và hành. 2. Giữ lại nước luộc gà. 3. Phi thơm tỏi, cho gạo vào rang sơ. 4. Nấu cơm bằng nước luộc gà, thêm chút nghệ. 5. Xé hoặc chặt thịt gà. 6. Pha nước mắm chua ngọt. 7. Dọn cơm cùng gà, rau răm và dưa leo.",
        address: "Phú Yên: Khu vực chợ Tuy Hòa và các tuyến đường ẩm thực trung tâm thành phố Tuy Hòa."
    },

    25: {
        intro: "Gà nướng cơm lam là món ăn tiêu biểu của Tây Nguyên, gắn với văn hóa ẩm thực của các dân tộc bản địa. Gà được tẩm ướp gia vị rồi nướng trên than, dùng cùng cơm nếp nấu trong ống tre.",
        ingredients: "1 con gà ta; 500g gạo nếp; ống tre; sả; tỏi; ớt; mật ong; muối; tiêu; lá chanh.",
        recipe: "1. Làm sạch gà, để ráo. 2. Giã sả, tỏi, ớt và gia vị để ướp gà khoảng 1 giờ. 3. Nướng gà trên than, trở đều để chín từ trong ra ngoài. 4. Ngâm gạo nếp và cho vào ống tre cùng nước. 5. Nướng ống tre đến khi cơm chín. 6. Chặt gà thành miếng. 7. Dùng với cơm lam và muối chấm.",
        address: "Đắk Lắk, Gia Lai, Kon Tum: Khu vực các buôn làng du lịch cộng đồng và khu ẩm thực đặc sản Tây Nguyên."
    },
    26: {
        intro: "Bún đỏ Buôn Ma Thuột là món ăn đặc trưng của Đắk Lắk. Món ăn có sợi bún lớn, nước dùng màu đỏ cam từ gia vị và phần topping gồm riêu cua, trứng cút cùng rau ăn kèm.",
        ingredients: "500g bún sợi lớn; 300g cua đồng; trứng cút; cà chua; hành khô; dầu điều; hành lá; rau cần; gia vị.",
        recipe: "1. Sơ chế cua và lọc lấy nước. 2. Nấu riêu cua đến khi nổi thành mảng. 3. Phi hành với dầu điều, xào cà chua. 4. Cho cà chua vào nồi nước cua. 5. Nêm gia vị vừa ăn. 6. Luộc trứng cút. 7. Trụng bún, xếp riêu cua và trứng lên trên, chan nước dùng nóng.",
        address: "Đắk Lắk: Khu vực chợ Buôn Ma Thuột, đường Phan Chu Trinh và trung tâm thành phố Buôn Ma Thuột."
    },
    27: {
        intro: "Phở khô Gia Lai còn được gọi là phở hai tô. Điểm độc đáo là một tô phở trộn với thịt và gia vị, một tô nước dùng nóng riêng, tạo nên cách thưởng thức khác biệt.",
        ingredients: "300g bánh phở khô; 300g thịt bò hoặc thịt gà; xương heo; hành phi; giá đỗ; rau thơm; tương đen; hành lá; gia vị.",
        recipe: "1. Ninh xương heo để lấy nước dùng. 2. Luộc hoặc xào thịt bò, thịt gà tùy khẩu vị. 3. Trụng bánh phở khô cho mềm. 4. Trộn bánh phở với tương và gia vị. 5. Thêm thịt, giá, hành phi và rau thơm. 6. Nêm nước dùng riêng và đun nóng. 7. Dọn thành hai tô riêng biệt.",
        address: "Gia Lai: Khu vực chợ Pleiku, đường Nguyễn Tất Thành và trung tâm thành phố Pleiku."
    },
    28: {
        intro: "Bò một nắng là đặc sản nổi tiếng của Gia Lai, đặc biệt gắn với văn hóa ẩm thực của người dân vùng núi. Thịt bò được tẩm ướp, phơi nắng vừa đủ rồi nướng lại khi thưởng thức.",
        ingredients: "1kg thịt bò nạc; sả; tỏi; ớt; tiêu; muối; đường; nước mắm; muối kiến vàng dùng kèm nếu có.",
        recipe: "1. Chọn thịt bò tươi, thái thành miếng dài. 2. Ướp với sả, tỏi, ớt, tiêu và gia vị. 3. Phơi dưới nắng sạch trong thời gian phù hợp, bảo đảm vệ sinh và kiểm soát nhiệt độ. 4. Bảo quản lạnh hoặc đông lạnh. 5. Khi ăn, nướng hoặc áp chảo đến khi chín. 6. Xé thành miếng vừa ăn. 7. Chấm cùng muối kiến vàng.",
        address: "Gia Lai: Khu vực các cửa hàng đặc sản tại Pleiku và các điểm bán đặc sản địa phương ở huyện Krông Pa."
    },
    29: {
        intro: "Lẩu lá rừng là món ăn mang nét riêng của văn hóa ẩm thực Tây Nguyên. Món ăn kết hợp nhiều loại lá rừng ăn được với thịt, cá và nước dùng, tạo nên hương vị tự nhiên.",
        ingredients: "Các loại lá rừng ăn được và có nguồn gốc rõ ràng; 300g thịt; 300g cá hoặc tôm; sả; ớt; hành; nấm; gia vị; nước dùng.",
        recipe: "1. Chọn lá rừng đã được xác định an toàn, rửa sạch. 2. Sơ chế thịt, cá hoặc tôm. 3. Nấu nước dùng với sả, hành và gia vị. 4. Thêm thịt hoặc cá vào nồi. 5. Khi nước sôi, lần lượt cho các loại lá phù hợp vào. 6. Nêm lại gia vị. 7. Thưởng thức nóng cùng cơm hoặc bún.",
        address: "Kon Tum: Khu vực chợ Kon Tum, các điểm du lịch cộng đồng và nhà hàng phục vụ ẩm thực dân tộc tại địa phương."
    },
    30: {
        intro: "Bánh ướt lòng gà là món ăn nổi tiếng của Đà Lạt. Bánh ướt mềm kết hợp cùng thịt gà, lòng gà, rau thơm và nước mắm chua ngọt, tạo nên món ăn hấp dẫn.",
        ingredients: "300g bánh ướt; 300g thịt gà; 200g lòng gà; hành phi; rau răm; hành tây; nước mắm; chanh; ớt; gia vị.",
        recipe: "1. Làm sạch gà và lòng gà. 2. Luộc gà với gừng và muối đến khi chín. 3. Luộc lòng gà riêng để bảo đảm chín kỹ. 4. Xé thịt gà và thái lòng. 5. Pha nước mắm chua ngọt. 6. Xếp bánh ướt ra đĩa, thêm thịt, lòng, hành phi và rau răm. 7. Rưới nước mắm và thưởng thức.",
        address: "Lâm Đồng: Khu vực chợ Đà Lạt, đường Tăng Bạt Hổ và các tuyến phố ẩm thực trung tâm."
    },

    31: {
        intro: "Cơm tấm Sài Gòn là món ăn quen thuộc của người dân TP. Hồ Chí Minh. Món ăn nổi bật với hạt cơm tấm nhỏ, sườn nướng, bì, chả trứng, mỡ hành và nước mắm pha.",
        ingredients: "300g gạo tấm; 500g sườn heo; bì heo; trứng gà; thịt xay; bún tàu; mộc nhĩ; hành lá; nước mắm; mật ong; gia vị.",
        recipe: "1. Ngâm gạo tấm rồi nấu chín. 2. Ướp sườn với tỏi, hành, mật ong và nước mắm. 3. Nướng sườn đến khi chín vàng. 4. Trộn thịt xay, trứng và mộc nhĩ để hấp chả trứng. 5. Chuẩn bị bì và mỡ hành. 6. Pha nước mắm chua ngọt. 7. Dọn cơm cùng sườn, bì, chả và đồ chua.",
        address: "TP. Hồ Chí Minh: Khu vực đường Nguyễn Trãi, Võ Văn Tần, Cách Mạng Tháng Tám và các khu ẩm thực quận 1, quận 3."
    },
    32: {
        intro: "Bánh mì Sài Gòn là món ăn đường phố nổi tiếng của Việt Nam. Món ăn có lớp vỏ giòn, ruột mềm và phần nhân đa dạng như thịt, pate, chả, rau thơm, đồ chua và nước sốt.",
        ingredients: "Bánh mì; pate; thịt nguội hoặc thịt nướng; chả lụa; dưa leo; đồ chua; ngò; ớt; nước sốt; bơ.",
        recipe: "1. Chuẩn bị bánh mì nóng giòn. 2. Làm nóng nhân thịt nếu cần. 3. Bổ dọc bánh mì nhưng không tách rời hoàn toàn. 4. Phết pate và bơ. 5. Xếp thịt, chả, dưa leo và đồ chua. 6. Thêm ngò, ớt và nước sốt. 7. Dùng ngay khi bánh còn giòn.",
        address: "TP. Hồ Chí Minh: Khu vực đường Huỳnh Thúc Kháng, Nguyễn Thị Minh Khai, Bùi Viện và các tuyến phố ẩm thực."
    },
    33: {
        intro: "Hủ tiếu Nam Vang là món ăn có nguồn gốc từ Phnom Penh, Campuchia, sau đó phát triển và trở nên phổ biến tại miền Nam Việt Nam. Món ăn có nước dùng thanh ngọt cùng tôm, thịt, gan và trứng cút.",
        ingredients: "300g hủ tiếu; 300g xương heo; 200g thịt nạc; tôm; gan heo; trứng cút; hành phi; hẹ; giá đỗ; rau cần.",
        recipe: "1. Ninh xương heo lấy nước dùng. 2. Luộc thịt, gan và tôm đến khi chín. 3. Thái thịt và gan thành lát. 4. Luộc trứng cút. 5. Trụng hủ tiếu và giá. 6. Xếp tôm, thịt, gan và trứng lên trên. 7. Chan nước dùng nóng, thêm hành phi và hẹ.",
        address: "TP. Hồ Chí Minh: Khu vực đường Nguyễn Thượng Hiền, Võ Văn Tần và các khu ẩm thực người Hoa tại quận 5."
    },
    34: {
        intro: "Bánh xèo miền Tây là món ăn dân dã nổi tiếng của vùng Đồng bằng sông Cửu Long. Bánh có kích thước lớn, vỏ vàng giòn, nhân tôm thịt và giá đỗ, ăn cùng nhiều loại rau sống.",
        ingredients: "300g bột gạo; nước cốt dừa; bột nghệ; 200g tôm; 200g thịt ba chỉ; giá đỗ; hành lá; rau cải; rau thơm; nước mắm.",
        recipe: "1. Pha bột gạo với nước, nước cốt dừa và nghệ. 2. Ướp tôm, thịt với gia vị. 3. Phi hành, xào sơ nhân. 4. Làm nóng chảo và cho dầu ăn. 5. Đổ bột thành lớp mỏng, thêm nhân và giá. 6. Đậy nắp đến khi bánh chín, sau đó mở nắp để vỏ giòn. 7. Gập đôi bánh và ăn cùng rau sống, nước mắm.",
        address: "Cần Thơ và miền Tây: Khu vực chợ Cái Khế, chợ Ninh Kiều và các khu ẩm thực địa phương."
    },
    35: {
        intro: "Lẩu mắm là món ăn tiêu biểu của miền Tây Nam Bộ. Nước lẩu được nấu từ mắm cá, kết hợp với nhiều loại cá, tôm, mực và rau đồng, tạo nên hương vị đậm đà đặc trưng.",
        ingredients: "300g mắm cá; 500g cá; 200g tôm; mực; thịt ba chỉ; cà tím; sả; ớt; rau muống; bông súng; rau đắng và các loại rau ăn lẩu.",
        recipe: "1. Nấu mắm với nước cho tan, lọc lấy phần nước. 2. Phi thơm sả và tỏi. 3. Cho nước mắm đã lọc vào nồi, thêm nước dùng. 4. Nêm đường và gia vị để cân bằng vị mặn. 5. Cho thịt ba chỉ và cà tím vào. 6. Khi ăn, nhúng cá, tôm, mực và rau. 7. Dùng nóng cùng bún tươi.",
        address: "Cần Thơ: Khu vực bến Ninh Kiều, đường 30 Tháng 4 và các tuyến phố ẩm thực miền Tây."
    },
    36: {
        intro: "Bún cá Châu Đốc là đặc sản của An Giang, mang đậm hương vị vùng sông nước miền Tây. Nước dùng có màu vàng từ nghệ, thơm mùi ngải bún và vị ngọt tự nhiên của cá.",
        ingredients: "500g cá lóc; 500g bún; ngải bún; nghệ; sả; mắm cá; rau muống bào; bắp chuối; rau thơm; gia vị.",
        recipe: "1. Làm sạch cá lóc và luộc chín. 2. Gỡ lấy thịt cá, giữ nước luộc làm nước dùng. 3. Giã ngải bún, nghệ và sả. 4. Nấu hỗn hợp gia vị với nước dùng. 5. Thêm thịt cá và nêm vừa ăn. 6. Trụng bún, xếp cá lên trên. 7. Chan nước dùng và dùng cùng rau sống.",
        address: "An Giang: Khu vực chợ Châu Đốc, trung tâm thành phố Châu Đốc và các tuyến phố ẩm thực địa phương."
    },
    37: {
        intro: "Bánh canh Trảng Bàng là đặc sản của Tây Ninh. Món ăn được yêu thích bởi sợi bánh canh mềm dai, nước dùng ninh từ xương và thịt heo, thường dùng nóng với rau sống.",
        ingredients: "500g bánh canh; 500g xương heo; 300g giò heo; thịt nạc; hành tím; hành lá; tiêu; rau sống; gia vị.",
        recipe: "1. Rửa sạch xương và giò heo, chần qua nước sôi. 2. Ninh xương để lấy nước dùng. 3. Luộc giò heo đến khi chín mềm. 4. Nêm nước dùng với muối, nước mắm và gia vị. 5. Trụng bánh canh. 6. Xếp bánh, thịt và giò heo vào tô. 7. Chan nước dùng nóng, thêm hành lá và tiêu.",
        address: "Tây Ninh: Khu vực thị trấn Trảng Bàng, các tuyến đường trung tâm và khu vực chợ Trảng Bàng."
    },
    38: {
        intro: "Bánh khọt Vũng Tàu là món ăn nổi tiếng của thành phố biển. Bánh có kích thước nhỏ, lớp đáy giòn, phần trên mềm và thường được phủ tôm tươi, hành lá, ăn cùng rau sống.",
        ingredients: "300g bột gạo; 50g bột năng; 200g tôm; nước cốt dừa; hành lá; bột nghệ; rau sống; đu đủ xanh; nước mắm.",
        recipe: "1. Pha bột gạo, bột năng với nước và nước cốt dừa. 2. Làm sạch tôm, ướp gia vị. 3. Làm nóng khuôn bánh khọt và thoa dầu. 4. Đổ bột vào từng khuôn nhỏ. 5. Thêm tôm lên trên. 6. Đậy nắp, nướng hoặc chiên đến khi đáy bánh vàng giòn. 7. Dùng cùng rau sống, đồ chua và nước mắm.",
        address: "Bà Rịa – Vũng Tàu: Khu vực đường Hoàng Hoa Thám, Nguyễn Trường Tộ và chợ Vũng Tàu."
    },
    39: {
        intro: "Lẩu cá đuối là món ăn đặc trưng của Vũng Tàu. Nước lẩu có vị chua thanh từ măng chua, kết hợp với thịt cá đuối mềm và các loại rau ăn kèm.",
        ingredients: "700g cá đuối; 300g măng chua; cà chua; thơm; sả; me; rau muống; bạc hà; rau ngổ; hành; ớt; gia vị.",
        recipe: "1. Làm sạch cá đuối, loại bỏ phần nhớt và khử mùi bằng muối, giấm. 2. Cắt cá thành miếng vừa ăn. 3. Phi thơm sả và hành. 4. Xào cà chua, thơm và măng chua. 5. Thêm nước, me và gia vị. 6. Khi nước sôi, cho cá vào nấu chín. 7. Thưởng thức nóng với rau và bún.",
        address: "Bà Rịa – Vũng Tàu: Khu vực đường Trương Công Định, Nguyễn Trường Tộ và trung tâm thành phố Vũng Tàu."
    },
    40: {
        intro: "Bánh pía Sóc Trăng là đặc sản nổi tiếng của miền Tây Nam Bộ, có ảnh hưởng từ văn hóa ẩm thực người Hoa và cộng đồng người Khmer. Bánh có nhiều lớp vỏ mỏng, nhân đậu xanh, sầu riêng và thường có trứng muối.",
        ingredients: "300g bột mì; 150g đậu xanh; 100g sầu riêng; đường; dầu ăn; lòng đỏ trứng muối; bột năng; muối.",
        recipe: "1. Ngâm và hấp chín đậu xanh. 2. Nghiền đậu xanh với đường, trộn cùng sầu riêng để làm nhân. 3. Chuẩn bị phần bột vỏ và bột dầu. 4. Cán, gấp và cuộn bột nhiều lần để tạo lớp vỏ. 5. Bọc nhân đậu xanh và trứng muối. 6. Tạo hình bánh. 7. Nướng ở nhiệt độ phù hợp đến khi bánh vàng và chín đều.",
        address: "Sóc Trăng: Khu vực thành phố Sóc Trăng, các cơ sở sản xuất bánh pía truyền thống tại xã Phú Tâm và các cửa hàng đặc sản địa phương."
    }
};

/* =========================================
   10. DỮ LIỆU MAGAZINE
========================================= */

// Món ăn nổi bật lấy trực tiếp từ 40 món hiện có
const featuredFoodId = 16;

// Câu chuyện văn hóa theo vùng miền
const regionStories = {
    "mien-bac": {
        title: "Nét tinh tế trong ẩm thực miền Bắc",
        description: "Ẩm thực miền Bắc nổi bật với sự hài hòa, thanh nhẹ và chú trọng hương vị tự nhiên. Từ bát phở Hà Nội đến những món ăn dân dã, mỗi món đều phản ánh nét văn hóa lâu đời.",
        culture: "Bữa cơm gia đình, cách chế biến truyền thống và sự cân bằng gia vị là những nét đặc trưng trong văn hóa ẩm thực miền Bắc."
    },

    "mien-trung": {
        title: "Hương vị đậm đà của miền Trung",
        description: "Ẩm thực miền Trung gây ấn tượng bởi sự phong phú, cách sử dụng gia vị đặc trưng và sự kết hợp tinh tế giữa các nguyên liệu địa phương.",
        culture: "Ẩm thực Huế, Đà Nẵng và các tỉnh miền Trung lưu giữ nhiều nét văn hóa cung đình, dân gian và đời sống vùng biển."
    },

    "tay-nguyen": {
        title: "Ẩm thực núi rừng Tây Nguyên",
        description: "Ẩm thực Tây Nguyên gắn liền với thiên nhiên, nguyên liệu địa phương, các món nướng và cách chế biến truyền thống.",
        culture: "Cơm lam, gà nướng và những món ăn từ sản vật núi rừng thể hiện nét sinh hoạt cộng đồng đặc trưng."
    },

    "mien-nam": {
        title: "Sự phóng khoáng trong ẩm thực miền Nam",
        description: "Ẩm thực miền Nam mang nét phong phú, gần gũi với thiên nhiên sông nước và có sự kết hợp đa dạng giữa vị chua, ngọt, mặn.",
        culture: "Các món ăn miền Nam thường gắn với sản vật miệt vườn, văn hóa chợ nổi và những bữa cơm sum họp."
    }
};

// Nội dung bí quyết nhà bếp
const kitchenTips = [
    {
        icon: "fa-carrot",
        title: "Chọn nguyên liệu tươi",
        description: "Ưu tiên rau củ có màu sắc tự nhiên, không dập nát. Thịt và cá cần có mùi đặc trưng tự nhiên, không có dấu hiệu ôi hỏng.",
        category: "NGUYÊN LIỆU"
    },
    {
        icon: "fa-fire-burner",
        title: "Kiểm soát nhiệt độ",
        description: "Điều chỉnh lửa phù hợp với từng món. Ninh nước dùng nên duy trì lửa nhỏ để nguyên liệu tiết ra vị ngọt tự nhiên.",
        category: "CHẾ BIẾN"
    },
    {
        icon: "fa-mortar-pestle",
        title: "Nêm nếm gia vị",
        description: "Nên nêm gia vị từng chút một và nếm thử trong quá trình nấu để giữ được sự cân bằng hương vị.",
        category: "NÊM NẾM"
    },
    {
        icon: "fa-utensils",
        title: "Trình bày món ăn",
        description: "Sắp xếp món ăn hài hòa, kết hợp màu sắc tự nhiên của rau thơm và nguyên liệu để tăng tính hấp dẫn.",
        category: "TRÌNH BÀY"
    }
];


/* =========================================
   11. QUẢN LÝ MÓN ĂN YÊU THÍCH
========================================= */

const BLOG_FAVORITE_KEY = "viefood_blog_favorites";

function getBlogFavorites() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(BLOG_FAVORITE_KEY)
        );

        return Array.isArray(saved)
            ? saved.map(Number)
            : [];
    } catch (error) {
        return [];
    }
}

let favoriteBlogs = getBlogFavorites();

let showFavoritesOnly = false;

function saveBlogFavorites() {
    localStorage.setItem(
        BLOG_FAVORITE_KEY,
        JSON.stringify(favoriteBlogs)
    );

    updateFavoriteCount();
}

function isBlogFavorite(blogId) {
    return favoriteBlogs.includes(Number(blogId));
}

function toggleBlogFavorite(blogId) {
    blogId = Number(blogId);

    if (isBlogFavorite(blogId)) {
        favoriteBlogs = favoriteBlogs.filter(function(id) {
            return id !== blogId;
        });
    } else {
        favoriteBlogs.push(blogId);
    }

    saveBlogFavorites();
    renderBlogs();
}

function updateFavoriteCount() {
    const favoriteCount = document.getElementById("favoriteCount");

    if (favoriteCount) {
        favoriteCount.innerText = favoriteBlogs.length;
    }

    const favoriteButton = document.getElementById(
        "blogFavoriteFilter"
    );

    if (favoriteButton) {
        favoriteButton.classList.toggle(
            "active",
            showFavoritesOnly
        );
    }
}

/* =========================================
   12. HIỂN THỊ MÓN ĂN NỔI BẬT
========================================= */

function renderFeaturedFood() {
    const featuredContainer = document.getElementById(
        "featuredFood"
    );

    if (!featuredContainer) return;

    const food = blogFoods.find(function(item) {
        return item.id === featuredFoodId;
    });

    if (!food) return;

    featuredContainer.innerHTML = `
        <div class="featured-card">

            <div class="featured-image">
                <img src="${food.image}"
                     alt="${food.title}"
                     onerror="this.src='assets/images/no-image.png'">

                <span class="featured-label">
                    <i class="fa-solid fa-star"></i>
                    MÓN ĂN ĐƯỢC GIỚI THIỆU
                </span>
            </div>

            <div class="featured-content">
                <span class="featured-category">
                    ${food.category}
                </span>

                <h3>${food.title}</h3>

                <p>${food.description}</p>

                <button class="featured-read-btn"
                        data-featured-id="${food.id}">
                    Khám phá món ăn
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
            </div>

        </div>
    `;
}


/* =========================================
   13. HIỂN THỊ CÂU CHUYỆN ẨM THỰC
========================================= */

function renderMagazineStories() {
    const storyGrid = document.getElementById("storyGrid");

    if (!storyGrid) return;

    const storyImages = {
        "mien-bac": "assets/images/pho-bo-ha-noi.jpg",
        "mien-trung": "assets/images/bun-bo-hue.jpg",
        "tay-nguyen": "assets/images/ga-nuong-com-lam.png",
        "mien-nam": "assets/images/com-tam-sai-gon.jpg"
    };

    const regions = [
        "mien-bac",
        "mien-trung",
        "tay-nguyen",
        "mien-nam"
    ];

    storyGrid.innerHTML = "";

    regions.forEach(function(region) {
        const story = regionStories[region];

        const card = document.createElement("article");

        card.className = "story-card";

        card.innerHTML = `
            <div class="story-image">
                <img src="${storyImages[region]}"
                     alt="${story.title}"
                     onerror="this.src='assets/images/no-image.png'">
            </div>

            <div class="story-content">
                <span class="story-label">
                    FOOD & CULTURE
                </span>

                <h3>${story.title}</h3>

                <p>${story.description}</p>

                <button class="story-read-btn"
                        data-story-region="${region}">
                    Đọc câu chuyện
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
            </div>
        `;

        storyGrid.appendChild(card);
    });
}


/* =========================================
   14. HIỂN THỊ BÍ QUYẾT NHÀ BẾP
========================================= */

function renderKitchenTips() {
    const tipsGrid = document.getElementById("tipsGrid");

    if (!tipsGrid) return;

    tipsGrid.innerHTML = "";

    kitchenTips.forEach(function(tip) {
        const card = document.createElement("article");

        card.className = "tip-card";

        card.innerHTML = `
            <div class="tip-icon">
                <i class="fa-solid ${tip.icon}"></i>
            </div>

            <span class="tip-category">
                ${tip.category}
            </span>

            <h3>${tip.title}</h3>

            <p>${tip.description}</p>
        `;

        tipsGrid.appendChild(card);
    });
}

/* =========================================
   2. BIẾN VÀ PHẦN TỬ HTML
========================================= */

let currentRegion = "all";

const blogGrid = document.getElementById("blogGrid");
const blogSearch = document.getElementById("blogSearch");
const blogEmpty = document.getElementById("blogEmpty");

const blogModal = document.getElementById("blogModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");

/* =========================================
   15. HIỂN THỊ DANH SÁCH BLOG
========================================= */

function renderBlogs() {
    if (!blogGrid) return;

    const keyword = blogSearch
        ? blogSearch.value.toLowerCase().trim()
        : "";

    const filteredBlogs = blogFoods.filter(function(blog) {

        const matchRegion =
            currentRegion === "all" ||
            blog.region === currentRegion;

        const matchKeyword =
            blog.title.toLowerCase().includes(keyword) ||
            blog.category.toLowerCase().includes(keyword) ||
            blog.description.toLowerCase().includes(keyword);

        const matchFavorite =
            !showFavoritesOnly ||
            isBlogFavorite(blog.id);

        return matchRegion && matchKeyword && matchFavorite;
    });

    blogGrid.innerHTML = "";

    filteredBlogs.forEach(function(blog) {

        const blogCard = document.createElement("div");

        blogCard.className = "blog-card";

        const favorite = isBlogFavorite(blog.id);

        blogCard.innerHTML = `
            <div class="blog-image">

                <img src="${blog.image}"
                     alt="${blog.title}"
                     onerror="this.src='assets/images/no-image.png'">

                <button type="button"
                        class="blog-favorite-btn ${favorite ? "active" : ""}"
                        data-favorite-id="${blog.id}"
                        aria-label="Lưu món ăn yêu thích">

                    <i class="${favorite ? "fa-solid" : "fa-regular"} fa-heart"></i>

                </button>

            </div>

            <div class="blog-content">

                <span class="blog-category">
                    ${blog.category}
                </span>

                <h3 class="blog-title">
                    ${blog.title}
                </h3>

                <p class="blog-description">
                    ${blog.description}
                </p>

                <button class="blog-read-more"
                        data-id="${blog.id}">
                    Đọc thêm
                    <i class="fa-solid fa-arrow-right"></i>
                </button>

            </div>
        `;

        blogGrid.appendChild(blogCard);
    });

    if (blogEmpty) {
        blogEmpty.style.display =
            filteredBlogs.length === 0 ? "block" : "none";
    }

    updateFavoriteCount();
}
/* =========================================
   4. TÌM KIẾM BLOG
========================================= */

function setupBlogSearch() {
    if (!blogSearch) return;

    blogSearch.addEventListener("input", function() {
        renderBlogs();
    });
}


/* =========================================
   5. LỌC BLOG THEO VÙNG
========================================= */

function setupBlogFilters() {
    const filterButtons = document.querySelectorAll(".blog-filter-btn");

    filterButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            filterButtons.forEach(function(item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            currentRegion = button.dataset.region || "all";
            showFavoritesOnly = false;

document.querySelectorAll(".magazine-region-btn")
    .forEach(function(item) {
        item.classList.remove("active");
    });

updateFavoriteCount();

            renderBlogs();
        });
    });
}

/* =========================================
   6. MỞ CHI TIẾT BLOG - 40 MÓN ĂN
========================================= */

function openBlog(blogId) {

    // Tìm món ăn theo ID
    const blog = blogFoods.find(function(item) {
        return Number(item.id) === Number(blogId);
    });

    // Lấy nội dung chi tiết của món ăn
    const detail = blogDetails[Number(blogId)];

    // Kiểm tra dữ liệu
    if (!blog) {
        console.error("Không tìm thấy món ăn:", blogId);
        return;
    }

    if (!blogModal || !modalText || !modalTitle) {
        console.error("Không tìm thấy các phần tử modal trong HTML.");
        return;
    }

    // Hiển thị tiêu đề
    modalTitle.innerText = blog.title;

    // Hiển thị nội dung chi tiết
    modalText.innerHTML = `
        <div class="blog-detail">

            <div class="blog-detail-image">
                <img
                    src="${blog.image}"
                    alt="${blog.title}"
                    onerror="this.src='assets/images/no-image.png'"
                >
            </div>

            <div class="blog-detail-intro">
                <h3>
                    <i class="fa-solid fa-book-open"></i>
                    Giới thiệu món ăn
                </h3>

                <p>
                    ${detail ? detail.intro : blog.description}
                </p>
            </div>

            <div class="blog-detail-section">
                <h3>
                    <i class="fa-solid fa-carrot"></i>
                    Nguyên liệu chuẩn bị
                </h3>

                <p>
                    ${detail
                        ? detail.ingredients
                        : "Đang cập nhật nguyên liệu."}
                </p>
            </div>

            <div class="blog-detail-section">
                <h3>
                    <i class="fa-solid fa-utensils"></i>
                    Cách chế biến
                </h3>

                <p>
                    ${detail
                        ? detail.recipe
                        : "Đang cập nhật cách chế biến."}
                </p>
            </div>

            <div class="blog-detail-address">
                <h3>
                    <i class="fa-solid fa-location-dot"></i>
                    Địa điểm thưởng thức
                </h3>

                <p>
                    ${detail
                        ? detail.address
                        : "Đang cập nhật địa điểm."}
                </p>
            </div>

        </div>
    `;

    // Hiển thị modal
    blogModal.style.display = "flex";

    // Khóa cuộn trang phía sau
    document.body.style.overflow = "hidden";
}

/* =========================================
   7. ĐÓNG CHI TIẾT BLOG
========================================= */

function closeBlog() {
    if (!blogModal) return;

    blogModal.style.display = "none";
    document.body.style.overflow = "";
}

/* =========================================
   20. SỰ KIỆN BLOG
========================================= */

function setupBlogEvents() {

    if (blogGrid) {

        blogGrid.addEventListener("click", function(event) {

            // Nút yêu thích
            const favoriteButton = event.target.closest(
                ".blog-favorite-btn"
            );

            if (favoriteButton) {
                toggleBlogFavorite(
                    favoriteButton.dataset.favoriteId
                );

                return;
            }

            // Nút đọc thêm
            const readButton = event.target.closest(
                ".blog-read-more"
            );

            if (readButton) {
                openBlog(readButton.dataset.id);
            }
        });
    }

    if (closeModal) {
        closeModal.addEventListener("click", closeBlog);
    }

    if (blogModal) {
        blogModal.addEventListener("click", function(event) {

            if (event.target === blogModal) {
                closeBlog();
            }
        });
    }

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {
            closeBlog();
        }
    });
}

/* =========================================
   21. KHỞI CHẠY VIEFOOD MAGAZINE
========================================= */

document.addEventListener("DOMContentLoaded", function() {

    // Blog 40 món ăn
    renderBlogs();

    // Tìm kiếm và lọc cũ
    setupBlogSearch();
    setupBlogFilters();

    // Sự kiện Blog
    setupBlogEvents();

    // Magazine
    renderFeaturedFood();
    renderMagazineStories();
    renderKitchenTips();

    // Chức năng mới
    setupMagazineRegions();
    setupFavoriteFilter();
    setupMagazineEvents();

    // Cập nhật số lượng yêu thích
    updateFavoriteCount();

    console.log(
        "VIEFOOD MAGAZINE: Đã tải " +
        blogFoods.length +
        " món ăn."
    );
});

/* =========================================
   16. KHÁM PHÁ VÙNG MIỀN
========================================= */

function setupMagazineRegions() {
    const regionButtons = document.querySelectorAll(
        ".magazine-region-btn"
    );

    regionButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            currentRegion = button.dataset.region;

            showFavoritesOnly = false;

            if (blogSearch) {
                blogSearch.value = "";
            }

            // Đồng bộ với bộ lọc vùng miền cũ
            document.querySelectorAll(".blog-filter-btn")
                .forEach(function(item) {

                    item.classList.toggle(
                        "active",
                        item.dataset.region === currentRegion
                    );
                });

            regionButtons.forEach(function(item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            updateFavoriteCount();
            renderBlogs();

            const blogSection = document.getElementById("blogGrid");

            if (blogSection) {
                blogSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    const resetButton = document.getElementById("resetRegion");

    if (resetButton) {
        resetButton.addEventListener("click", function() {

            currentRegion = "all";
            showFavoritesOnly = false;

            if (blogSearch) {
                blogSearch.value = "";
            }

            regionButtons.forEach(function(button) {
                button.classList.remove("active");
            });

            document.querySelectorAll(".blog-filter-btn")
                .forEach(function(button) {
                    button.classList.toggle(
                        "active",
                        (button.dataset.region || "all") === "all"
                    );
                });

            updateFavoriteCount();
            renderBlogs();

            const blogSection = document.getElementById("blogGrid");

            if (blogSection) {
                blogSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    }
}


/* =========================================
   17. LỌC MÓN ĂN YÊU THÍCH
========================================= */

function setupFavoriteFilter() {
    const favoriteButton = document.getElementById(
        "blogFavoriteFilter"
    );

    if (!favoriteButton) return;

    favoriteButton.addEventListener("click", function() {

        showFavoritesOnly = !showFavoritesOnly;

        currentRegion = "all";

        if (blogSearch) {
            blogSearch.value = "";
        }

        document.querySelectorAll(".blog-filter-btn")
            .forEach(function(button) {
                button.classList.toggle(
                    "active",
                    (button.dataset.region || "all") === "all"
                );
            });

        document.querySelectorAll(".magazine-region-btn")
            .forEach(function(button) {
                button.classList.remove("active");
            });

        updateFavoriteCount();
        renderBlogs();

        if (blogGrid) {
            blogGrid.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
}


/* =========================================
   18. ĐỌC CÂU CHUYỆN VÙNG MIỀN
========================================= */

function openRegionStory(region) {

    const story = regionStories[region];

    if (!story || !blogModal) return;

    if (modalTitle) {
        modalTitle.innerText = story.title;
    }

    if (modalText) {
        modalText.innerHTML = `
            <div class="region-story-detail">

                <h3>
                    <i class="fa-solid fa-book-open"></i>
                    Câu chuyện ẩm thực
                </h3>

                <p>${story.description}</p>

                <h3>
                    <i class="fa-solid fa-landmark"></i>
                    Văn hóa địa phương
                </h3>

                <p>${story.culture}</p>

                <h3>
                    <i class="fa-solid fa-utensils"></i>
                    Khám phá đặc sản
                </h3>

                <p>Hãy khám phá những món ăn đặc trưng của vùng miền này trong bộ sưu tập 40 món ăn VIEFOOD.</p>

                <button type="button"
                        class="story-explore-btn"
                        data-explore-region="${region}">
                    Khám phá các món ăn
                    <i class="fa-solid fa-arrow-right"></i>
                </button>

            </div>
        `;
    }

    blogModal.style.display = "flex";
    document.body.style.overflow = "hidden";
}


/* =========================================
   19. SỰ KIỆN MAGAZINE
========================================= */

function setupMagazineEvents() {

    // Món ăn nổi bật
    const featuredContainer = document.getElementById(
        "featuredFood"
    );

    if (featuredContainer) {
        featuredContainer.addEventListener("click", function(event) {

            const button = event.target.closest("[data-featured-id]");

            if (button) {
                openBlog(button.dataset.featuredId);
            }
        });
    }

    // Câu chuyện vùng miền
    const storyGrid = document.getElementById("storyGrid");

    if (storyGrid) {
        storyGrid.addEventListener("click", function(event) {

            const button = event.target.closest("[data-story-region]");

            if (button) {
                openRegionStory(button.dataset.storyRegion);
            }
        });
    }

    // Khám phá món ăn từ câu chuyện
    if (modalText) {
        modalText.addEventListener("click", function(event) {

            const button = event.target.closest(
                "[data-explore-region]"
            );

            if (!button) return;

            const region = button.dataset.exploreRegion;

            closeBlog();

            currentRegion = region;
            showFavoritesOnly = false;

            if (blogSearch) {
                blogSearch.value = "";
            }

            document.querySelectorAll(".blog-filter-btn")
                .forEach(function(item) {
                    item.classList.toggle(
                        "active",
                        item.dataset.region === region
                    );
                });

            document.querySelectorAll(".magazine-region-btn")
                .forEach(function(item) {
                    item.classList.toggle(
                        "active",
                        item.dataset.region === region
                    );
                });

            updateFavoriteCount();
            renderBlogs();

            if (blogGrid) {
                blogGrid.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    }
}
