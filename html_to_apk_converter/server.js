const express = require('express');
const multer = require('multer');
const { exec } = require('child_process');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(express.static('public'));

app.post('/upload', upload.single('project'), (req, res) => {
  exec('cordova create apkapp', (err) => {
    if (err) return res.send('Error creating Cordova app');

    exec('cd apkapp && cordova platform add android', () => {
      exec('cd apkapp && cordova build android', () => {
        res.send('APK Generated Successfully');
      });
    });
  });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
