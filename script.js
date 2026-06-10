// I dont know a lot about javascript so this code is pretty bad and mostly built off of https://www.geeksforgeeks.org/javascript/sorting-algorithms-in-javascript/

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
        array.push(Math.floor(Math.random() * 350) + 10); //determines height of each bar; in pixels
    }
    renderArray();
}

function renderArray(highlighted = []) {
    const container = document.getElementById("array-container");
    container.innerHTML = ""; // wipes existing bars
    array.forEach((value, index) => { 
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${value}px`;
        if (highlighted.includes(index)) { // if this bars index was passed in as highlighted, color it blue instead
            bar.style.background = "#00b4d8";
        }
        container.appendChild(bar);
    });
}
// creates main animation 
function sleep() {
    const delay = 110 - (parseInt(document.getElementById("speed").value) * 10);
    return new Promise(resolve => setTimeout(resolve, delay)); //creates pausible timer so sort function awaits between each step
}
// bubble sort
async function bubbleSort() { // async so it can pause and wait
    if (sorting) return; //stops 2 sorts at once
    sorting = true; // locks other buttons while running
    speed = parseInt(document.getElementById("speed").value);

    for (let i = 0; i < array.length; i++) { //each pass guarantees largest unsorted value bubbles to the end
        for (let j = 0; j < array.length - i - 1; j++) {
            renderArray([j, j + 1]); // redraws and highlights the 2 bars being compared
            await sleep(); // to see comparison
            //basic swap pattern
            if (array[j] > array[j + 1]) {
                let temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;
            }

        }
    }
    sorting = false; //unlock buttons when done
    renderArray(); 
}

// merge sort
async function mergeSort() { // same as bubble sort
    if (sorting) return;
    sorting = true;
    await mergeSortHelper(0, array.length - 1); // uses recursive helper with full range of the array; seperate because merge sort calls itself recursively 
    sorting = false;
    renderArray();
}

async function mergeSortHelper(left, right) {
    if (left >= right) return; // if section has 1 or 0 elements its already sorted
    const mid = Math.floor((left + right) / 2);
    await mergeSortHelper(left, mid); //left
    await mergeSortHelper(mid + 1, right); // right
    await merge(left, mid, right); // sorts the 2 halves back together
}

async function merge(left, mid, right) {
    let leftArr = array.slice(left, mid + 1); // slice copies the left half into a temp array
    let rightArr = array.slice(mid + 1, right + 1); // same but for right
    let i = 0, j = 0, k = left; // i tracks left, j in the right, and k the main array
    // the rest is similar to bubble
    //first while compares front of both and places smaller in the main array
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
    // these dump the remaining elements from the other side straight in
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
//quicksort (same as before but with different partitioning logic)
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
    const pivot = array[high]; //always pick last element in current range as the pivot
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