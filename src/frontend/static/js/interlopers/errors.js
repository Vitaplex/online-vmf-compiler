import { compileErrorDefinitions } from "./errorDefinitions.js";

export const maximumLogLength = 1024 * 1024;
export const interlopersErrorPage = "https://www.interlopers.net/errors";

export function findCompileErrors(logText) {
    const matchesById = new Map();

    for (const error of compileErrorDefinitions) {
        const pattern = new RegExp(error.pattern, "gi");
        let match;
        let matchCount = 0;

        while ((match = pattern.exec(logText)) !== null && matchCount < 1000) {
            matchCount++;
            let result = matchesById.get(error.id);
            if (!result) {
                result = {
                    error,
                    firstPosition: match.index,
                    occurrences: 0,
                    examples: []
                };
                matchesById.set(error.id, result);
            }

            result.occurrences++;
            if (result.examples.length < 3) {
                result.examples.push(match[0]);
            }

            if (match.index === pattern.lastIndex) {
                pattern.lastIndex++;
            }
        }
    }

    return [...matchesById.values()].sort((first, second) => first.firstPosition - second.firstPosition);
}