let startCount = false;
let instanceTimer = null;

let secVal = 30;
let minVal = 0;
let hourVal = 0;

const DEFAULT_INTERVAL = 1000;

document.getElementById("hour").value = hourVal;
document.getElementById("min").value = minVal;
document.getElementById("sec").value = secVal;

const btnPlay = document.getElementById("btn-play");
const btnClear = document.getElementById("btn-clear");

btnPlay.addEventListener("click", () => {
	if (startCount) {
		startCount = false;
		btnPlay.textContent = "Play";
		clearInterval(instanceTimer);
		return;
	}

	startCount = true;
	btnPlay.textContent = "Pause";
	play();
	return;
});

btnClear.addEventListener("click", () => {
	pause();

	hourVal = 0;
	minVal = 0;
	secVal = 30;

	document.getElementById("hour").value = hourVal;
	document.getElementById("min").value = minVal;
	document.getElementById("sec").value = secVal;
});

function run() {
	hourVal = Math.max(
		0,
		Number.parseInt(document.getElementById("hour").value, 10) || 0,
	);
	minVal = Math.max(
		0,
		Number.parseInt(document.getElementById("min").value, 10) || 0,
	);
	secVal = Math.max(
		0,
		Number.parseInt(document.getElementById("sec").value, 10) || 0,
	);

	if (secVal === 0) {
		if (minVal === 0) {
			if (hourVal === 0) {
				startCount = false;
				clearInterval(instanceTimer);
				return;
			}
			hourVal--;
			minVal = 59;
		} else {
			minVal--;
		}
		secVal = 59;
	} else {
		secVal--;
	}

	document.getElementById("sec").value = secVal.toString().padStart(2, "0");
	document.getElementById("min").value = minVal.toString().padStart(2, "0");
	document.getElementById("hour").value = hourVal.toString().padStart(2, "0");
}

function play() {
	instanceTimer = setInterval(run, DEFAULT_INTERVAL);
}

function pause() {
	startCount = false;
	btnPlay.textContent = "Play";

	if (instanceTimer) {
		clearInterval(instanceTimer);
		instanceTimer = null;
	}
}
