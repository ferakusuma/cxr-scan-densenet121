// ==============================
// CXR SCAN - UPLOAD SCRIPT
// ==============================


const dropArea = document.getElementById("dropArea");
const imageInput = document.getElementById("imageInput");

let selectedFile = null;



// ==============================
// CLICK UPLOAD AREA
// ==============================


if (dropArea) {

    dropArea.addEventListener("click", () => {

        imageInput.click();

    });

}



// ==============================
// SELECT FILE
// ==============================


if (imageInput) {


    imageInput.addEventListener("change", (e) => {

        const file = e.target.files[0];

        handleFile(file);

    });


}




// ==============================
// DRAG EVENT
// ==============================


if (dropArea) {


    dropArea.addEventListener("dragover", (e) => {

        e.preventDefault();

        dropArea.style.background = "#e1edff";

    });



    dropArea.addEventListener("dragleave", () => {


        dropArea.style.background = "#f4f7ff";


    });





    dropArea.addEventListener("drop", (e) => {


        e.preventDefault();


        const file = e.dataTransfer.files[0];


        handleFile(file);


    });


}





// ==============================
// VALIDASI FILE
// ==============================


function handleFile(file) {


    if (!file) {

        return;

    }



    const allowed = [

        "image/jpeg",

        "image/jpg",

        "image/png"

    ];





    if (!allowed.includes(file.type)) {


        alert(
            "Format file harus JPG, JPEG, atau PNG"
        );


        return;


    }





    if (file.size > 10 * 1024 * 1024) {


        alert(
            "Ukuran file maksimal 10 MB"
        );


        return;


    }




    selectedFile = file;



    showPreview(file);



}





// ==============================
// PREVIEW IMAGE
// ==============================


function showPreview(file) {



    const reader = new FileReader();



    reader.onload = function (e) {



        dropArea.innerHTML = `

<img 
src="${e.target.result}"
style="
width:220px;
height:220px;
object-fit:contain;
border-radius:10px;
margin-bottom:20px;
">


<h3>${file.name}</h3>


<p>
${(file.size / 1024 / 1024).toFixed(2)} MB
</p>


<button id="analyzeBtn">
Analisis Citra
</button>


`;



        const btn = document.getElementById("analyzeBtn");



        btn.addEventListener("click", () => {


            startAnalysis();


        });



    };



    reader.readAsDataURL(file);



}





// ==============================
// ANALYSIS PROCESS
// ==============================


function startAnalysis() {


    if (!selectedFile) {


        alert(
            "Silahkan pilih citra terlebih dahulu"
        );


        return;


    }





    // Simpan gambar sementara

    const reader = new FileReader();



    reader.onload = function (e) {



        localStorage.setItem(
            "cxrImage",
            e.target.result
        );



        localStorage.setItem(
            "cxrFileName",
            selectedFile.name
        );




        // pindah halaman hasil

        window.location.href = "result.html";



    };



    reader.readAsDataURL(selectedFile);



}