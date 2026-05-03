import { spawn, exec } from 'node:child_process';

// spawn starts a new unix/os process like running a shell command
// without blocking the node app
// Use exec if you just need the final result (good for short output).
// Use spawn if you need streaming output (better for large logs or long-running processes).
const subprocess = spawn('ls')

subprocess.stdout.on('data', (data) => {
    console.log(`Got chunk ${data}`)
    console.log(data.toString());
})

const ls = spawn('ls', ['-ll', '/Users/rakeshra/code/'])
ls.stdout.on('data', (data) => {
    console.log(`Got chunk ${data}`)
})

ls.on('close', (code) => {
    console.log(`process exited with code ${code}`)
})

exec(`ls -lh /users/rakeshra/code/`, (err, stdout, stderr) => {
    if (err) throw err
    console.log(`Output: ${stdout}`)
})

exec("echo 'some string' | tr ' ' /n",
    { shell: '/bin/zsh' },
    (err, stdout, stderr) => {
        if (err) {
            console.error(err)
            return
        }
        console.log(`Output: ${stdout}`)
        console.log(process.argv)
    }
)

// ✨ So in short:
// Use exec if you just need the final result (good for short output).
// spawn runs another program/process, gives you live streaming access to its output.
// Perfect when running commands from Node without waiting for the whole thing to finish before getting results.