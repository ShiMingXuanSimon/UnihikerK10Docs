---
title: "语音识别和语音合成"
updated: "2026-12-21"
custom: true
---

# 语音识别和语音合成

## 语音识别示例

```cpp
#include "unihiker_k10.h"
#include "asr.h"

UNIHIKER_K10 k10;
ASR asr;

void setup() {
  k10.begin();

  asr.asrInit(CONTINUOUS, CN_MODE, 6000);
  while (asr._asrState == 0) {
    delay(100);
  }

  asr.setAsrSpeed(2);
  asr.addASRCommand(1, "kai deng");  // 对应积木 ID 0
}

void loop() {
  if (asr.isWakeUp() && asr.isDetectCmdID(1)) {
    k10.rgb->brightness(5);
    k10.rgb->write(-1, 0xFFFFFF);
    asr.speak("light on");
  }
  delay(50);
}
```

## 常用函数

```cpp
asr.asrInit(CONTINUOUS, CN_MODE, 6000);
asr.asrInit(ONCE, EN_MODE, 6000);

asr.addASRCommand(1, "kai deng");
asr.isWakeUp();
asr.isDetectCmdID(1);

asr.setAsrSpeed(2);       // 0~5
asr.speak("你好");
asr.speak(123.5);
```

## 重要规则：命令 ID 要加 1

积木里的命令 ID 是 `n`，生成到 C++ 里是 `n + 1`。

例如积木 ID 是 0，代码里写：

```cpp
asr.addASRCommand(1, "kai deng");
asr.isDetectCmdID(1);
```

## 小提醒

- 中文语音识别/合成前，确认 K10 已选择中文模型。
- `asrInit()` 后要等待 `asr._asrState` 变成非 0。
- `setAsrSpeed()` 范围是 0~5。
- 语音和摄像头、音频播放可能冲突，建议分开测试。
