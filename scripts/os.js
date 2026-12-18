const osElement = document.getElementById("os");

const ua = navigator.userAgent;

if (ua.includes("Android")) {
    osElement.textContent = "Android";
}
else if (ua.includes("Windows")) {
    osElement.textContent = "Windows";
}
else if (ua.includes("Mac")) {
    osElement.textContent = "macOS";
}
else if (ua.includes("Linux")) {
    osElement.textContent = "Linux";
}
else {
    osElement.textContent = "Unknown OS";
}
