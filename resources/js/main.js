const NOTE_FILE = 'note.txt';

async function loadSystemInfo() {
    try {
        const user = await Neutralino.os.getEnv('USERNAME') || await Neutralino.os.getEnv('USER');
        const infoEl = document.getElementById('sys-info');
        infoEl.innerText = `User: ${user || 'Unknown'} | OS: ${NL_OS} | Arch: ${NL_ARCH}`;
    } catch (err) {
        document.getElementById('sys-info').innerText = 'Could not load system info.';
    }
}

async function saveNote() {
    const content = document.getElementById('note-input').value;
    try {
        await Neutralino.filesystem.writeFile(NOTE_FILE, content);
        await Neutralino.os.showMessageBox('Saved', 'Your note was saved locally.', 'OK', 'INFO');
        document.getElementById('status').innerText = `Saved to ${NOTE_FILE}`;
    } catch (err) {
        document.getElementById('status').innerText = 'Error saving note.';
    }
}

async function loadNote() {
    try {
        const content = await Neutralino.filesystem.readFile(NOTE_FILE);
        document.getElementById('note-input').value = content;
        document.getElementById('status').innerText = `Loaded from ${NOTE_FILE}`;
    } catch (err) {
        document.getElementById('status').innerText = 'No saved note found yet.';
    }
}

function initApp() {
    Neutralino.init();
    loadSystemInfo();
    document.getElementById('save-btn').addEventListener('click', saveNote);
    document.getElementById('load-btn').addEventListener('click', loadNote);
}

initApp();
