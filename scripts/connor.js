import path from 'node:path'
import fs from 'node:fs'
import { z } from 'zod'
import _ from 'lodash'
import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'

class AutomationContext {
    #dirtyPaths = []

    async terminate() {}

    resolveFile(file) {
        // Now we have this as a getter we can do great things like track in context and enforce cleanup and tracking which
        // files were used in a run
        this.#dirtyPaths.push(file)

        return path.join(global.__adc_automation__.codeJail, file)
    }

    loadFile(file) {
        const path = this.resolveFile(file)

        return fs.readFileSync(path)
    }
}

const ArglessScript = {}

// NOTE: We probably have shared cli args like --env etc. I would argue they would be better as env variables, like
// log levels etc also which is why I've omitted them here
//
// We also nest the script input on a key and not a single object because something we can layer in here would be things
// like setting a max time the script is allowed to run etc and we want to allow for that without changing callsites
// later.
const script = function ({ input = ArglessScript } = {}) {
    const ctx = new AutomationContext()

    if (input !== ArglessScript) {
        const schema = z.object(input)
        // NOTE: yargs is so overkill for what we need here
        const argv = yargs(hideBin(process.argv)).argv

        // Transform string booleans to actual booleans for zod validation
        Object.keys(argv).forEach(key => {
            if (argv[key] === 'false' || argv[key] === 'true') {
                argv[key] = argv[key] === 'true'
            }
        })

        // NOTE: safeParse might be better here to give us a chance to output a pretty error message
        ctx.args = schema.parse(argv)
    }

    return async (executor, terminator = _.noop) => {
        await executor(ctx)

        // We can run explicit terminator from the script, and then any implicit terminators defined
        // in the automation context (if we created files on the file system, this would have all the knowledge to clean
        // that up  downstream open file handles to other services like external databases, record the script run etc)
        await terminator()
        await ctx.terminate()
    }
}

export { script }