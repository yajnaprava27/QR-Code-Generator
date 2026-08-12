const qrText = document.getElementById("qrText");
const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");

const downloadBtn = document.getElementById("downloadBtn");
const copyBtn = document.getElementById("copyBtn");
const shareBtn = document.getElementById("shareBtn");

const qrImage = document.getElementById("qrImage");
const message = document.getElementById("message");

// Generate Button
generateBtn.addEventListener("click", generateQRCode);

// Enter Key
qrText.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        generateQRCode();

    }

});

// Generate QR Code
function generateQRCode() {

    const text = qrText.value.trim();

    if (text === "") {

        message.textContent = "⚠ Please enter text or a URL.";
        message.style.color = "yellow";

        qrImage.style.display = "none";
        qrImage.src = "";

        return;

    }

    message.textContent = "Generating QR Code...";
    message.style.color = "white";

    qrImage.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=" +
        encodeURIComponent(text);

    qrImage.onload = function () {

        qrImage.style.display = "block";

        message.textContent =
            "✅ QR Code Generated Successfully!";

        message.style.color = "#90EE90";

    };

    qrImage.onerror = function () {

        message.textContent =
            "❌ Unable to Generate QR Code.";

        message.style.color = "red";

    };

}

// Download QR
downloadBtn.addEventListener("click", function () {

    if (qrImage.src === "") {

        alert("Generate a QR Code first.");

        return;

    }

    const link = document.createElement("a");

    link.href = qrImage.src;

    link.download = "QRCode.png";

    link.click();

});

// Copy Text
copyBtn.addEventListener("click", function () {

    const text = qrText.value.trim();

    if (text === "") {

        alert("Nothing to copy.");

        return;

    }

    navigator.clipboard.writeText(text);

    message.textContent =
        "📋 Text Copied Successfully!";

    message.style.color = "#90EE90";

});

// Share QR
shareBtn.addEventListener("click", async function () {

    const text = qrText.value.trim();

    if (text === "") {

        alert("Generate a QR Code first.");

        return;

    }

    try {

        if (navigator.share) {

            await navigator.share({

                title: "QR Code",

                text: "Scan this QR Code",

                url: text

            });

        }

        else {

            alert("Sharing is not supported on this browser.");

        }

    }

    catch (error) {

        console.log(error);

    }

});

// Clear
clearBtn.addEventListener("click", function () {

    qrText.value = "";

    qrImage.src = "";

    qrImage.style.display = "none";

    message.textContent = "";

    qrText.focus();

});