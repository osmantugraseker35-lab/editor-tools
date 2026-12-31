const vscode = require('vscode');
const path = require('node:path');
const fs = require('node:fs');

exports.activate = context => {
  for (const tool of ['gerisar','defter','kilit','sapma']) {
    context.subscriptions.push(vscode.commands.registerCommand('ots.' + tool, async () => {
      const doc = vscode.window.activeTextEditor?.document;
      if (!vscode.workspace.isTrusted || doc?.uri.scheme !== 'file') {
        return vscode.window.showErrorMessage('Güvenilen bir çalışma alanında yerel dosya açın.');
      }
      if (doc.isDirty && !await doc.save()) return;
      const file = doc.uri.fsPath;
      const folder = vscode.workspace.getWorkspaceFolder(doc.uri);
      const cwd = path.dirname(file);
      const args = [context.asAbsolutePath('run.mjs'),tool,file];
      if (tool === 'sapma') {
        const picked = await vscode.window.showOpenDialog({title:'Önceki JSON dosyası',defaultUri:vscode.Uri.file(cwd),filters:{JSON:['json']}});
        if (!picked?.length || picked[0].scheme !== 'file') return;
        args.push(picked[0].fsPath);
      }
      const env = {};
      const configured = vscode.workspace.getConfiguration('ots').get('python');
      const local = path.join(folder?.uri.fsPath || cwd,'.venv',process.platform === 'win32'?'Scripts/python.exe':'bin/python');
      if (configured || fs.existsSync(local)) env.OTS_PYTHON = configured || local;
      const proc = new vscode.ProcessExecution('node',args,{cwd,env});
      const task = new vscode.Task({type:'ots',tool},folder || vscode.TaskScope.Global,tool,'OTS',proc,[]);
      task.presentationOptions = {reveal:vscode.TaskRevealKind.Always,focus:tool === 'gerisar',panel:vscode.TaskPanelKind.New};
      await vscode.tasks.executeTask(task);
    }));
  }
};
