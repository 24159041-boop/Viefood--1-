// main.js - Leaflet Pro-Vip

// Dùng Map Tiles của CartoDB (trông "sạch" và phù hợp tone màu hơn)
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}.png').addTo(map);

// Bạn có thể thêm Icon tùy chỉnh cho Marker (Marker cam)
var orangeIcon = L.icon({
    iconUrl: 'assets/images/marker-orange.png', // Chuẩn bị ảnh marker cam
    iconSize: [38, 50], 
    iconAnchor: [19, 50],
    popupAnchor: [0, -50]
});

L.marker([10.762622, 106.660172], {icon: orangeIcon}).addTo(map).bindPopup("VIEFOOD tại TP.HCM");
