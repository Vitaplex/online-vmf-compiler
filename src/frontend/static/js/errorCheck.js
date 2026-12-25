import { findCompileErrors, maximumLogLength } from "./interlopers/errors.js";

const COMPILER_OUTPUT = document.getElementById("compiler-output");
const ERROR_CHECK_RESULTS = document.getElementById("error-check-results");

export function runErrorCheck() {
    document.getElementById("error-check-details").querySelector("summary").innerText = `Compile Errors`;
    
    if (!COMPILER_OUTPUT || !ERROR_CHECK_RESULTS) {
        throw new Error("Error checker elements are missing from the page");
    }
    
    const logText = COMPILER_OUTPUT.value;
    if (!logText.trim()) {
        showMessage(ERROR_CHECK_RESULTS, "There is no compiler output to check yet.");
        return;
    }
    
    if (logText.length > maximumLogLength) {
        showMessage(ERROR_CHECK_RESULTS, "Compiler output is too large to check (limit: 1 MB).");
        return;
    }
    
    const matches = findCompileErrors(logText);
    if (matches.length === 0) {
        showMessage(ERROR_CHECK_RESULTS, "No known compile errors matched this output.");
        return;
    }
    
    renderCompileErrors(ERROR_CHECK_RESULTS, matches);
}

function showMessage(container, message) {
    const paragraph = document.createElement("p");
    paragraph.textContent = message;
    container.replaceChildren(paragraph);
}

function renderCompileErrors(container, matches) {
    document.getElementById("error-check-details").querySelector("summary").innerText = `Compile Errors (${matches.length})`;
    
    const totalOccurrences = matches.reduce((total, match) => total + match.occurrences, 0);
    const summary = document.createElement("p");
    summary.textContent = `${totalOccurrences} match${totalOccurrences === 1 ? "" : "es"} in the compiler output. Select an error for its description and solution.`;

    const resultsList = document.createElement("ol");
    resultsList.classList.add("error-check-results-list");
    matches.forEach(match => resultsList.append(createErrorResult(match)));
    
    container.replaceChildren(summary, resultsList);
}

function createErrorResult(match) {
    const result = document.createElement("li");
    result.classList.add("error-check-result");

    const category = document.createElement("p");
    category.textContent = `Category: ${match.error.category} · ${match.occurrences} match${match.occurrences === 1 ? "" : "es"}`;

    const example = document.createElement("code");
    example.textContent = match.examples[0];

    result.append(category, example);
    return result;
}
