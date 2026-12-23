# 北海道建設人 紹介ショート（15秒・縦・無音）

`src/make.sh 出力.mp4` で書き出す。場面・文言・秒数は `src/main.js`（場面の開始時刻は `T`、人が現れる時刻は `POP`）。
`src/glyph.json` は Noto Serif JP（SIL OFL）の「人」「入」の輪郭。`src/glyph.py` で作り直せる。
動画・カバー・キャプションはリポジトリに含めない。

## 効果音
`python3 src/sound.py <VCSLのフォルダ> 出力.wav` で書き出す（必要: numpy, scipy, soundfile, pyloudnorm）。
素材は [VCSL](https://github.com/sgossner/VCSL)（CC0、実録音の打楽器音源）だけを使い、音の配置・音量・残響はコードで決めている。
動画への組み込み: `ffmpeg -i 映像.mp4 -i 出力.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -t 15 完成.mp4`
