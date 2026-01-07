<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">


<?php
$data = [];
$file = fopen("pariwisata_jabodetabek.csv", "r");
$header = fgetcsv($file, 0, ";");

while (($row = fgetcsv($file, 0, ";")) !== false) {
    $data[] = [
        "nama" => $row[0],
        "lat" => (float)$row[1],
        "lng" => (float)$row[2],
        "kota" => $row[3]
    ];
}
fclose($file);
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>SIG Pariwisata Jabodetabek</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Leaflet -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>

    <link rel="stylesheet" href="css/style.css">

    
</head>
<body>

<header class="header">
    <div class="topbar">
        <h1>SIG Pariwisata Jabodetabek</h1>
        <span>Sistem Informasi Geografis Sebaran Pariwisata Wilayah Jabodetabek</span>
    </div>

    <div class="header-right">
        <img
            src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Logo_Pesona_Indonesia_%28Kementerian_Pariwisata%29.png"
            alt="Pesona Indonesia"
            class="logo-pesona">
    </div>
</header>

    <body>


</header>

<div class="layout">
    <aside class="sidebar">
        <h2>📍 Lokasi Wisata</h2>
        <p>Klik untuk melihat lokasi pada peta</p>

        <input type="text" id="search" placeholder="Cari wisata...">
        <div class="filter">
    <label for="filterKota"><b>Filter Kota</b></label>
    <select id="filterKota">
        <option value="all">Semua Kota</option>
        <option value="Jakarta">Jakarta</option>
        <option value="Bogor">Bogor</option>
        <option value="Depok">Depok</option>
        <option value="Tangerang">Tangerang</option>
        <option value="Bekasi">Bekasi</option>
    </select>
</div>

        <ul id="listWisata"></ul>
        <div class="stat">
            <h3>📊 Statistik</h3>
            <p>Total Lokasi: <b><?= count($data) ?></b></p>
        </div>

    </aside>

    <main class="content">
        <div id="map"></div>
    </main>

</div>

<footer>
    © 2026 SIG Pariwisata Jabodetabek
    Dikembangkan oleh: Ayesha Salsabila | Dhea Marsella | Ginanti Nuraeni
</footer>

<script>
const dataWisata = <?= json_encode($data); ?>;
</script>

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script src="js/map.js"></script>

</body>
</html>

