// I dont know a lot about javascript so this code is pretty bad

let array = [];
let speed = 5;
let size = 40;
let sorting = false;

// this creates a fresh array
function generateArray() {
    if (sorting) return;
    array = [];
    size = parseInt(document.getElementById("size").value);
    for (let i = 0; i < size; i++) {
        array.push(Math.floor(Math.random() * 350) + 10);
    }
    renderArray();
}
// renders the array
function renderArray(highlighted = []) {
    const container = document.getElementById("array-container");
    container.innerHTML = "";
    array.forEach((value, index) => {
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${value}px`;
        if (highlighted.includes(index)) {
            bar.style.background = "#00b4d8";
        }
        container.appendChild(bar);
    });
}
// creates main animation 
function sleep() {
    const delay = 110 - (parseInt(document.getElementById("speed").value) * 10);
    return new Promise(resolve => setTimeout(resolve, delay));
}

async function bubbleSort() {
    if (sorting) return;
    sorting = true;
    speed = parseInt(document.getElementById("speed").value);

    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            renderArray([j, j + 1]);
            await sleep();
            if (array[j] > array[j + 1]) {
                let temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;
            }
        }
    }
    sorting = false;
    renderArray();
}

async function mergeSort() {
    if (sorting) return;
    sorting = true;
    await mergeSortHelper(0, array.length - 1);
    sorting = false;
    renderArray();
}

async function mergeSortHelper(left, right) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    await mergeSortHelper(left, mid);
    await mergeSortHelper(mid + 1, right);
    await merge(left, mid, right);
}

async function merge(left, mid, right) {
    let leftArr = array.slice(left, mid + 1);
    let rightArr = array.slice(mid + 1, right + 1);
    let i = 0, j = 0, k = left;

    while (i < leftArr.length && j < rightArr.length) {
        renderArray([k]);
        await sleep();
        if (leftArr[i] <= rightArr[j]) {
            array[k] = leftArr[i];
            i++;
        } else {
            array[k] = rightArr[j];
            j++;
        }
        k++;
    }

    while (i < leftArr.length) {
        renderArray([k]);
        await sleep();
        array[k] = leftArr[i];
        i++;
        k++;
    }

    while (j < rightArr.length) {
        renderArray([k]);
        await sleep();
        array[k] = rightArr[j];
        j++;
        k++;
    }
}

async function quickSort() {
    if (sorting) return;
    sorting = true;
    await quickSortHelper(0, array.length - 1);
    sorting = false;
    renderArray();
}

async function quickSortHelper(low, high) {
    if (low >= high) return;
    const pivotIndex = await partition(low, high);
    await quickSortHelper(low, pivotIndex - 1);
    await quickSortHelper(pivotIndex + 1, high);
}

async function partition(low, high) {
    const pivot = array[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        renderArray([j, high]);
        await sleep();
        if (array[j] <= pivot) {
            i++;
            let temp = array[i];
            array[i] = array[j];
            array[j] = temp;
        }
    }

    let temp = array[i + 1];
    array[i + 1] = array[high];
    array[high] = temp;

    return i + 1;
}

// finally
generateArray();