"use strict";

const form = document.querySelector("#controls");
const input = document.querySelector("#array");
const algorithm = document.querySelector("#algorithm");
const speed = document.querySelector("#speed");
const delay = document.querySelector("#delay");
const start = document.querySelector("#start");
const reset = document.querySelector("#reset");
const random = document.querySelector("#random");
const error = document.querySelector("#error");
const tiles = document.querySelector("#tiles");
const count = document.querySelector("#count");
const status = document.querySelector("#status");

const MAX_ITEMS = 24;
let original = parseInput(input.value);
let working = [...original];
let comparisons = 0;
let timer = null;

function parseInput(text) {
  if (!text.trim()) throw new Error("Enter at least one integer or generate an array.");

  const tokens = text.split(",").map(token => token.trim());
  if (tokens.length > MAX_ITEMS) throw new Error("Enter at most 24 integers.");
  if (tokens.some(token => !/^[+-]?\d+$/.test(token))) {
    throw new Error("Use comma-separated integers, for example -3, 0, 2.");
  }

  const values = tokens.map(Number);
  if (!values.every(Number.isSafeInteger)) {
    throw new Error("Each integer must be between -9007199254740991 and 9007199254740991.");
  }
  return values;
}

function render(kind = "", active = []) {
  const items = working.map((value, index) => {
    const tile = document.createElement("li");
    tile.textContent = value;
    if (kind === "sorted" || active.includes(index)) tile.className = kind;
    return tile;
  });
  tiles.replaceChildren(...items);
  count.textContent = comparisons;
}

function setRunning(running) {
  start.disabled = running;
  random.disabled = running;
  input.disabled = running;
  algorithm.disabled = running;
}

function clearError() {
  error.hidden = true;
  error.textContent = "";
  input.removeAttribute("aria-invalid");
}

function restoreOriginal(message) {
  // Only one frame is pending at a time. Clearing it discards the old run.
  clearTimeout(timer);
  timer = null;
  working = [...original];
  comparisons = 0;
  input.value = original.join(", ");
  clearError();
  setRunning(false);
  render();
  status.textContent = message;
}

function swap(values, left, right) {
  [values[left], values[right]] = [values[right], values[left]];
}

// Each generator pauses to show a value check or a completed swap.
function* bubbleSort(values) {
  for (let end = values.length - 1; end > 0; end--) {
    let swapped = false;
    for (let left = 0; left < end; left++) {
      const right = left + 1;
      const outOfOrder = values[left] > values[right];
      yield { kind: "compare", positions: [left, right] };
      if (outOfOrder) {
        swap(values, left, right);
        swapped = true;
        yield { kind: "change", positions: [left, right] };
      }
    }
    if (!swapped) break;
  }
}

function* insertionSort(values) {
  for (let index = 1; index < values.length; index++) {
    // Move the key left by swapping adjacent values in the sorted prefix.
    for (let key = index; key > 0; key--) {
      const previous = key - 1;
      const outOfOrder = values[previous] > values[key];
      yield { kind: "compare", positions: [previous, key] };
      if (!outOfOrder) break;
      swap(values, previous, key);
      yield { kind: "change", positions: [previous, key] };
    }
  }
}

function* selectionSort(values) {
  for (let index = 0; index < values.length - 1; index++) {
    let smallest = index;
    for (let candidate = index + 1; candidate < values.length; candidate++) {
      const isSmaller = values[candidate] < values[smallest];
      yield { kind: "compare", positions: [smallest, candidate] };
      if (isSmaller) smallest = candidate;
    }
    if (smallest !== index) {
      swap(values, index, smallest);
      yield { kind: "change", positions: [index, smallest] };
    }
  }
}

const sorts = { bubble: bubbleSort, insertion: insertionSort, selection: selectionSort };

function advance(steps) {
  const { value: frame, done } = steps.next();
  if (done) {
    timer = null;
    setRunning(false);
    render("sorted");
    status.textContent = "Sorted result: " + working.join(", ");
    return;
  }

  if (frame.kind === "compare") comparisons++;
  render(frame.kind, frame.positions);
  timer = setTimeout(() => advance(steps), Number(speed.value));
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (start.disabled) return;

  try {
    original = parseInput(input.value);
  } catch (problem) {
    error.textContent = problem.message;
    error.hidden = false;
    input.setAttribute("aria-invalid", "true");
    input.focus();
    return;
  }

  restoreOriginal("Sorting…");
  setRunning(true);
  advance(sorts[algorithm.value](working));
});

reset.addEventListener("click", () => {
  restoreOriginal("Reset. Ready to sort.");
});

random.addEventListener("click", () => {
  original = Array.from({ length: 8 }, () => Math.floor(Math.random() * 100) - 30);
  restoreOriginal("Random array ready to sort.");
});

speed.addEventListener("input", () => {
  delay.textContent = speed.value + " ms";
});

input.addEventListener("input", clearError);
render();
