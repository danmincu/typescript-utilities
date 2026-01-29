
export function printLastStackFunctions(log: import("winston").Logger, functions_count: number) {
    const err = new Error();
    const stack = err.stack?.split('\n').slice(2, 2 + functions_count);
    if (stack) {
        const functions = stack.map(line => {
            // Match: "at [async] FunctionName (file:line:col)" or "at [async] FunctionName (file:line)"
            const match = line.match(/at (?:async )?(.+?) \((.+)\)/);
            if (match) {
                const fnName = match[1];
                const location = match[2];
                // Extract just filename:line from the full path
                const locMatch = location.match(/([^/\\]+:\d+):\d+$/) || location.match(/([^/\\]+:\d+)$/);
                const shortLocation = locMatch ? locMatch[1] : location;
                return `${fnName}(), ${shortLocation}`;
            }
            // Fallback for anonymous or different format
            const simpleMatch = line.match(/at (.+)/);
            return simpleMatch ? simpleMatch[1].trim() : 'unknown';
        });

        log.error(`Last ${functions_count} functions in stack:`);
        functions.forEach((fn, i) => log.error(`  ${i + 1}. ${fn}`));
    }
}
