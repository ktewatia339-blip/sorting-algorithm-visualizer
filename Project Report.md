# Design and Implementation of a Web-Based Sorting Algorithm Visualizer

**Project report submitted to** [College or university]  
**Department** [Department name]  
**Programme and semester** [Programme and semester]  
**Submitted by** [Student name and roll number]  
**Under the guidance of** [Guide name and designation]  
**Academic year** [Academic year]  
**Submission date** [Date]

## Declaration

[Replace this draft with your institution’s required wording and sign it only after confirming it accurately describes your work and any assistance used.]

I, [student name], submit this report for [course or programme]. I confirm that the work and assistance described in the report are accurately represented.

**Signature** [Signature]  
**Date** [Date]

## Acknowledgement

I thank [guide name] for [specific guidance] and [department, peers, or other contributors, if applicable] for [specific support].

## Abstract

This project implements a browser-based visualizer for Bubble Sort with early stopping, Insertion Sort, and Selection Sort. It accepts comma-separated integers or generates a random array. Numbered tiles show comparisons and swaps, and a live counter records value comparisons. The original input is preserved so that the same array can be used for all three algorithms. The application consists of three static files written in HTML, CSS, and JavaScript.

## Table of contents

1. Introduction, scope, and objectives
2. Sorting algorithms
3. System design and implementation
4. Testing and results
5. Limitations and future scope
6. Conclusion
7. Viva questions

## 1. Introduction, scope, and objectives

Sorting arranges values in a defined order. The visualizer shows how three elementary algorithms reach ascending order and lets students compare how many value checks each one performs on identical input.

The project supports 1–24 JavaScript safe integers, including negatives and duplicates. It runs locally in a browser or on a static host. It stores the current input in memory for the page session.

- Animate the values being compared, the swaps, and the final sorted array.
- Count one operation for each check between two values.
- Preserve the original array and allow the user to cancel and repeat a run.

## 2. Sorting algorithms

**Bubble Sort with early stopping.** Each pass compares adjacent pairs in the unsorted portion and swaps pairs that are out of order. The largest remaining value moves to the end of that portion. If a whole pass makes zero swaps, the remaining values are already ordered and the algorithm stops. A sorted array with \(n\) elements therefore needs only \(n-1\) comparisons. The worst case uses \(n(n-1)/2\).

**Insertion Sort.** The first element starts a sorted prefix. The algorithm takes the next element as the key and swaps it left while its predecessor is larger. The sorted prefix grows by one element per iteration. Every predecessor-to-key check counts, including the final false check when a predecessor is less than or equal to the key. If the key reaches index zero, there is no predecessor to compare. The best case uses \(n-1\) comparisons and the worst uses \(n(n-1)/2\).

**Selection Sort.** The algorithm scans the unsorted suffix for its minimum and swaps it into the next position when necessary. The scan lengths depend only on array length. Every array of length \(n\) therefore uses \((n-1)+(n-2)+\cdots+1=n(n-1)/2\) comparisons. Input order can change the number of swaps.

## 3. System design and implementation

| File | Responsibility |
| --- | --- |
| `index.html` | Input fields, algorithm selector, speed slider, controls, tiles, and result area |
| `style.css` | Responsive layout, focus styles, and colors for comparisons, swaps, and sorted tiles |
| `script.js` | Input validation, original and working arrays, sorting steps, live count, and animation control |

On Start, the app validates the input and copies the original into a working array. Each algorithm is written as a generator, a function that pauses at each `yield`. The animation driver advances the generator once per timer callback. A comparison frame highlights two values and advances the counter. A change frame shows the values after a swap. Index checks and swaps add zero comparisons. The slider sets the delay when the next timer is scheduled.

Reset clears the pending timer and restores a fresh copy of the original array with the counter at zero. Choosing a different algorithm and pressing Start uses the same input unless a new input was entered or generated.

### Flowchart

```text
[Enter integers or generate an array]
                  |
               [Start]
                  |
             <Input valid?> -- No --> [Show error] --> [Edit input]
                  | Yes
                  v
       [Save original and copy it]
                  |
                  v
         [Advance selected sort] <----------------------+
                  |                                     |
            <Sort complete?> -- No --> [Show step and wait]
                  | Yes
                  v
     [Show sorted result and final count]

       [Reset at any time] --> [Cancel pending step]
                            --> [Restore original and zero count]
```

## 4. Testing and results

Enter each input once and run all three algorithms. Record the final tiles and comparison count after each run.

| Input | Expected sorted output | Expected Bubble | Expected Insertion | Expected Selection |
| --- | --- | ---: | ---: | ---: |
| 1, 2, 3, 4, 5 | 1, 2, 3, 4, 5 | 4 | 4 | 10 |
| 5, 4, 3, 2, 1 | 1, 2, 3, 4, 5 | 10 | 10 | 10 |
| 4, 2, 4, 1, 2 | 1, 2, 2, 4, 4 | 10 | 8 | 10 |
| -3, 0, -1, 2 | -3, -1, 0, 2 | 5 | 4 | 6 |

**Verified results.** Automated testing in headless Chrome matched the expected output and count in all 12 runs above. A single-element array also finished with zero comparisons for each algorithm. The checks covered invalid input, random generation, the speed control, and horizontal fit at a 320-pixel viewport. The automated Reset check restored the reverse-sorted array and the zero count after the first swap, and the state held beyond the pending step delay.

**Manual Reset check.** Enter `5, 4, 3, 2, 1`, choose Bubble Sort, set the step delay to 1000 ms, and press Start. After the first swap, press Reset while sorting is active. Expect `5, 4, 3, 2, 1`, zero comparisons, no highlighted tiles, and Start enabled. Wait longer than one step delay and confirm that the values and counter still hold.

**Additional expected results.** Empty input and malformed entries such as `1,,2` should produce an error. A single value such as `-7` should finish immediately with zero comparisons for all three algorithms.

**Student observations** [Record browser and device, date, observed counts, manual Reset result, and any differences.]

**Screenshots** [Insert a screenshot showing a comparison and a screenshot showing the completed result. Add a caption with the input and algorithm for each.]

**Published site** [Paste verified GitHub Pages URL after deployment.]

## 5. Limitations and future scope

The application caps input at 24 values to keep the tiles and animation manageable. The three algorithms illustrate elementary sorting and can require quadratic comparisons. Playback time depends on the selected delay and the number of visible steps. Future work could add pause and single-step controls or a side-by-side comparison mode.

## 6. Conclusion

The visualizer demonstrates how Bubble Sort, Insertion Sort, and Selection Sort reorder the same input. Comparing their counts shows where input order matters. A sorted array lets Bubble Sort stop after one pass, while Selection Sort still scans each remaining suffix.

## 7. Viva questions

1. **Why preserve the original array?** Each algorithm gets identical input, so the comparison counts can be compared fairly. Reset also needs the original order.
2. **Why does Bubble Sort stop early on sorted input?** The first pass makes zero swaps, which shows all adjacent pairs are in order. It stops after \(n-1\) comparisons.
3. **When does Insertion Sort count a failed check?** When the current predecessor is less than or equal to the key. Reaching index zero requires no extra value check.
4. **Why does Selection Sort make the same number of comparisons for equal-length arrays?** It scans suffixes of lengths \(n-1\) through 1 regardless of the values, so the sum is fixed.
5. **How does Reset prevent the old animation from continuing?** It clears the single pending timer, restores the array from the original copy, and resets the counter to zero.
