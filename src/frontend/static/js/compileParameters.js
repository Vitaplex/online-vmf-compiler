export function setupCompilerParameterSnippets() {
    const compileParams = document.querySelectorAll(".compile-parameters");
    compileParams.forEach(cp => {
        const option = cp.querySelector("datalist option");
        option.addEventListener("click", () => {
            const input = cp.querySelector("input");
            input.value += option.innerText;
        });
    });
}