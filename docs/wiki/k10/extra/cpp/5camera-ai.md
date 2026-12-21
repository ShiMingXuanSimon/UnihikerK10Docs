---
title: "摄像头、拍照和 AI 视觉"
updated: "2026-12-21"
custom: true
---

# 摄像头、拍照和 AI 视觉

## 初始化顺序

推荐顺序：

```cpp
k10.begin();
k10.initScreen(screen_dir);
ai.initAi();
k10.initBgCamerImage();
k10.setBgCamerImage(false);
k10.creatCanvas();
ai.switchAiMode(ai.NoMode);
k10.setBgCamerImage(true);
ai.switchAiMode(ai.Face);
```

## 人脸检测示例

```cpp
#include <Arduino.h>
#include "unihiker_k10.h"
#include "AIRecognition.h"

UNIHIKER_K10 k10;
uint8_t screen_dir = 2;
AIRecognition ai;

void setup() {
  Serial.begin(115200);

  k10.begin();
  k10.initScreen(screen_dir);
  ai.initAi();
  k10.initBgCamerImage();
  k10.setBgCamerImage(false);
  k10.creatCanvas();
  ai.switchAiMode(ai.NoMode);
  k10.setBgCamerImage(true);
  ai.switchAiMode(ai.Face);
}

void loop() {
  if (ai.isDetectContent(AIRecognition::Face)) {
    Serial.printf("人脸中心: %d,%d\n",
                  ai.getFaceData(AIRecognition::CenterX),
                  ai.getFaceData(AIRecognition::CenterY));
  }
  delay(200);
}
```

## 常用 AI 函数

```cpp
ai.switchAiMode(ai.Face);
ai.switchAiMode(ai.Cat);
ai.switchAiMode(ai.Move);
ai.switchAiMode(ai.Code);
ai.switchAiMode(ai.NoMode);

ai.isDetectContent(AIRecognition::Face);
ai.getFaceData(AIRecognition::CenterX);
ai.getCatData(AIRecognition::CenterX);

ai.sendFaceCmd(ENROLL);
ai.sendFaceCmd(RECOGNIZE);
ai.sendFaceCmd(DELETE, id);
ai.sendFaceCmd(DELETEALL);

ai.getRecognitionID();
ai.isRecognized();
ai.getQrCodeContent();
ai.setMotinoThreshold(阈值);  // 拼写就是 Motino
```

## 拍照保存到 TF 卡

```cpp
k10.initBgCamerImage();
k10.setBgCamerImage(false);
k10.initSDFile();
k10.photoSaveToTFCard("S:/photo.jpg");
```

显示二维码：

```cpp
k10.canvasDrawCode("https://example.com");
k10.clearCode();
```

## 小提醒

- `setMotinoThreshold()` 的拼写是 `Motino`，不要改成 `Motion`。
- 拍照和读 TF 卡前要初始化 SD 卡；没插卡会卡住。
- 摄像头、AI 和语音都比较占内存，先跑最小例子，再逐步加功能。
