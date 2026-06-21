const { app, BrowserWindow } = require('electron');

// app controls the whole application's lifecycle 

// BrowserWindow: the class to actually create the window 

app.whenReady().then(() => {
    const win = new BrowserWindow({
        width: 600,
        height: 600
    });

    win.loadFile('index.html');
})

