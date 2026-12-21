---
title: "音乐、TF 卡音频和录音"
updated: "2026-12-21"
custom: true
---

# 音乐、TF 卡音频和录音

## 内置音乐和蜂鸣音

`Music` 是独立对象：

```cpp
#include "unihiker_k10.h"

UNIHIKER_K10 k10;
Music music;

void setup() {
  k10.begin();
  music.playMusic(BIRTHDAY);
  delay(1000);
  music.playTone(440, 4000);  // 频率 440，节拍 4000
}

void loop() {
}
```

常用函数：

```cpp
music.playMusic(BIRTHDAY);
music.playMusic(BIRTHDAY, OnceInBackground);
music.playTone(440, 4000);
music.stopPlayTone();
```

内置曲目包括：

```cpp
DADADADUM, ENTERTAINER, PRELUDE, ODE, NYAN, RINGTONE,
FUNK, BLUES, BIRTHDAY, WEDDING, FUNERAL, PUNCHLINE,
BADDY, CHASE, BA_DING, WAWAWAWAA, JUMP_UP, JUMP_DOWN,
POWER_UP, POWER_DOWN
```

播放选项：`Once`、`Forever`、`OnceInBackground`、`ForeverInBackground`。

## TF 卡播放和录音

```cpp
k10.initSDFile();  // 没插卡会一直等待
music.playTFCardAudio("S:/audio/test.wav");
music.recordSaveToTFCard("S:/audio/rec.wav", 5);
music.stopPlayAudio();
```

## 小提醒

- TF 卡路径要加 `S:/` 前缀。
- `k10.initSDFile()` 在没有 TF 卡时会一直等待，程序会卡住。
- 音频文件格式、采样率、录音时长单位，建议先用官方例程确认。
- 播放音乐、录音、语音识别和摄像头可能同时占用音频/内存资源，先分开测试。
