---
title: "GPIO、PWM、串口、系统信息和常见问题"
updated: "2026-12-21"
custom: true
---

# GPIO、PWM、串口、系统信息和常见问题

## 两种 GPIO 写法

### P0、P1 用 Arduino 写法

```cpp
pinMode(P0, INPUT);
digitalRead(P0);

pinMode(P1, OUTPUT);
digitalWrite(P1, HIGH);
```

### 其他扩展 IO 用 `eP*` 写法

```cpp
digital_read(eP3);
digital_write(eP4, LOW);
```

常用引脚对应：

| 逻辑名 | GPIO | 备注 |
|---|---:|---|
| P0 | 1 | 可用 Arduino 写法 |
| P1 | 2 | 可用 Arduino 写法 |
| P2 / P12 | 3 | 同一个 GPIO |
| P3 | 14 | 扩展 IO |
| P4 | 13 | 扩展 IO |
| P5 | 12 | 与 SCK 同 GPIO，和按键有关 |
| P6 | 11 | 扩展 IO |
| P8 | 8 | 扩展 IO |
| P9 | 9 | 扩展 IO |
| P10 | 10 | 扩展 IO |
| P11 | 2 | 与 P1 同 GPIO，和按键有关 |
| P13 | 4 | 扩展 IO |
| P14 | 5 | 扩展 IO |
| P15 | 6 | 扩展 IO |
| P16 | 7 | 扩展 IO |

固定总线：

```text
I2C: SDA=47, SCL=48
SPI: SS=40, MOSI=21, MISO=41, SCK=12
```

## PWM 和模拟输入

```cpp
int value = analogRead(P0);
analogWrite(P1, map(value, 0, 1023, 0, 255));
```

## 串口

```cpp
Serial.begin(115200);
Serial1.begin(9600, SERIAL_8N1, P0, P1);
Serial2.begin(9600, SERIAL_8N1, P0, P1);
```

发送和读取：

```cpp
Serial.println("hello");
if (Serial.available()) {
  String s = Serial.readStringUntil('\n');
  int n = Serial.parseInt();
  float f = Serial.parseFloat();
}
```

## 系统时间与 MAC

```cpp
#include "unihiker_k10.h"
#include "WiFi.h"

UNIHIKER_K10 k10;

void setup() {
  Serial.begin(115200);
  k10.begin();

  Serial.println(millis());
  Serial.println(WiFi.macAddress());
}

void loop() {
}
```

## 网络、MQTT、BLE、舵机和实验盒

Mind+ 的 K10 积木目前没有直接提供 WiFi 连接、MQTT、BLE、舵机和实验盒积木。核心板级包里有 WiFi、BLE 等通用库，可以手写 C++ 使用，但需要自己测试，并注意和摄像头、语音、音频任务的资源冲突。

## 常见问题

1. **文字不显示？**  
   写完文字要调用 `k10.canvas->updateCanvas()`。

2. **程序卡在 TF 卡？**  
   `k10.initSDFile()` 在没插卡时会一直等待，先插卡再运行。

3. **语音命令不触发？**  
   检查命令 ID 是否用了 `n + 1`，并确认中文模型已选择。

4. **AI 初始化顺序不对？**  
   按“屏幕 → AI 初始化 → 摄像头 → 画布 → AI 模式”的顺序写。

5. **P5、P11 能随便外接吗？**  
   它们和板载按键有关，外接前先确认原理图，避免冲突。

6. **函数拼写奇怪？**  
   `creatCanvas()`、`setMotinoThreshold()` 都是库里的实际拼写，照抄即可。
