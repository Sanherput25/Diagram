
// DATA GAMBAR DIAGRAM
const dataDiagram = {

    pengunjung: [
        {
            nama: "UML Class Diagram (Pengunjung)",
            gambar: "assets/UML class diagram pengunjung.png"
        },
        {
            nama: "UML Sequence Diagram (Pengunjung)",
            gambar: "assets/UML sequence diagram pengunjung.png"
        },
        {
            nama: "Use Case (Pengunjung)",
            gambar: "assets/USE CASE diagram pengunjung.png"
        },
        {
            nama: "Flowchart (Pengunjung)",
            gambar: "assets/Flowchart pengunjung.png"
        }
    ],

    gabungan: [
        {
            nama: "UML Class Diagram (Pengunjung dan Tim Resort)",
            gambar: "assets/UML class diagram pengunjung n tim resort.png"
        },
        {
            nama: "UML Sequence Diagram (Pengunjung dan Tim Resort)",
            gambar: "assets/UML sequence diagram pengunjung n tim resort.png"
        },
        {
            nama: "Use Case (Pengunjung dan Tim Resort)",
            gambar: "assets/USE CASE diagram pengunjung n tim resort.png"
        },
        {
            nama: "Flowchart (Pengunjung dan Tim Resort)",
            gambar: "assets/Flowchart pengunjung n tim resort.png"
        }
    ]

};


// MEMILIH KATEGORI
function pilihKategori(kategori, tombol) {

    const semuaTombol = document.querySelectorAll(".tombol");

    semuaTombol.forEach(function(item) {
        item.classList.remove("aktif");
    });

    tombol.classList.add("aktif");

    const judul = document.getElementById("judulKategori");
    const deskripsi = document.getElementById("deskripsiKategori");

    if (kategori === "pengunjung") {

        judul.textContent = "Diagram Khusus Pengunjung";

        deskripsi.textContent =
            "Berikut adalah 4 diagram khusus untuk pengunjung.";

    } else {

        judul.textContent = "Diagram Pengunjung dan Tim Resort";

        deskripsi.textContent =
            "Berikut adalah 4 diagram untuk pengunjung dan tim resort.";

    }

    tampilkanDiagram(kategori);

}


// MENAMPILKAN GAMBAR
function tampilkanDiagram(kategori) {

    const tempatDiagram = document.getElementById("daftarDiagram");

    tempatDiagram.innerHTML = "";

    const daftar = dataDiagram[kategori];

    daftar.forEach(function(diagram) {

        const kartu = document.createElement("div");

        kartu.className = "diagram-card";

        const gambar = document.createElement("img");

        gambar.src = diagram.gambar;
        gambar.alt = diagram.nama;

        const judul = document.createElement("h3");

        judul.textContent = diagram.nama;

        kartu.appendChild(gambar);
        kartu.appendChild(judul);

        kartu.onclick = function() {
            bukaGambar(diagram.gambar);
        };

        tempatDiagram.appendChild(kartu);

    });

}


// MEMBUKA GAMBAR
function bukaGambar(gambar) {

    const modal = document.getElementById("modal");

    const gambarBesar = document.getElementById("gambarBesar");

    gambarBesar.src = gambar;

    tingkatZoom = 1;

    gambarBesar.style.transform = "scale(1)";

    modal.classList.add("tampil");

}


// MENUTUP GAMBAR
function tutupGambar() {

    document.getElementById("modal").classList.remove("tampil");

}


// ZOOM GAMBAR
let tingkatZoom = 1;

function ubahZoom(nilai) {

    tingkatZoom += nilai;

    if (tingkatZoom < 0.4) {
        tingkatZoom = 0.4;
    }

    if (tingkatZoom > 3) {
        tingkatZoom = 3;
    }

    document.getElementById("gambarBesar").style.transform =
        "scale(" + tingkatZoom + ")";

}


// TOMBOL ESC UNTUK MENUTUP GAMBAR
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        tutupGambar();
    }

});


// TAMPILKAN KATEGORI PERTAMA
tampilkanDiagram("pengunjung");
