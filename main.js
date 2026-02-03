
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  // ブラウザウィンドウを作成します。
  const mainWindow = new BrowserWindow({
    width: 400,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'), // preloadスクリプトを指定
      contextIsolation: true,
    },
    transparent: true, // ウィンドウの背景を透明に
    frame: false,      // フレームを非表示に
    alwaysOnTop: true, // 常に最前面に表示
  });

  // index.htmlをロードします。
  mainWindow.loadFile('index.html');

  // 開発者ツールを開く (デバッグ用)
  // mainWindow.webContents.openDevTools();
}

// このメソッドは、Electronの初期化が完了し、
// ブラウザウィンドウを作成する準備ができたときに呼び出されます。
app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    // macOSでは、dockアイコンがクリックされ、他に開いているウィンドウがない場合に
    // アプリケーションを再起動するのが一般的です。
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// 全てのウィンドウが閉じたときにアプリケーションを終了します。
app.on('window-all-closed', function () {
  // macOS以外では、アプリケーションとそのメニューバーを
  // 明示的に終了するのが一般的です。
  if (process.platform !== 'darwin') app.quit();
});
