---
title: "按键、温湿度、光照、加速度和姿态"
updated: "2026-12-21"
custom: true
---

# 按键、温湿度、光照、加速度和姿态

## 按键

```cpp
if (k10.buttonA->isPressed()) {
  Serial.println("A 按下");
}

k10.buttonA->setPressedCallback([]() {
  Serial.println("A 按下回调");
});

k10.buttonA->setUnPressedCallback([]() {
  Serial.println("A 松开回调");
});
```

可用按键对象：`k10.buttonA`、`k10.buttonB`、`k10.buttonAB`。

## 温湿度 AHT20

AHT20 是独立对象，不是 `k10` 的成员：

```cpp
#include "unihiker_k10.h"

UNIHIKER_K10 k10;
AHT20 aht20;

void setup() {
  Serial.begin(115200);
  k10.begin();
}

void loop() {
  float temp = aht20.getData(AHT20::eAHT20TempC);
  float humi = aht20.getData(AHT20::eAHT20HumiRH);
  Serial.printf("温度 %.2f，湿度 %.2f\n", temp, humi);
  delay(1000);
}
```

## 光照、加速度和姿态

```cpp
uint16_t light = k10.readALS();

int ax = k10.getAccelerometerX();
int ay = k10.getAccelerometerY();
int az = k10.getAccelerometerZ();
int strength = k10.getStrength();

bool tilted = k10.isGesture(TiltLeft);
```

姿态枚举包括：

```cpp
Shake
ScreenDown
ScreenUp
TiltLeft
TiltRight
TiltBack
TiltForward
GestureNone
```

## 综合示例

```cpp
#include "unihiker_k10.h"

UNIHIKER_K10 k10;
AHT20 aht20;

void setup() {
  Serial.begin(115200);
  k10.begin();
}

void loop() {
  Serial.printf("温度 %.2f 湿度 %.2f\n",
                aht20.getData(AHT20::eAHT20TempC),
                aht20.getData(AHT20::eAHT20HumiRH));

  Serial.print("光照: ");
  Serial.println(k10.readALS());

  Serial.printf("加速度: %d,%d,%d\n",
                k10.getAccelerometerX(),
                k10.getAccelerometerY(),
                k10.getAccelerometerZ());

  if (k10.buttonA->isPressed()) {
    Serial.println(k10.isGesture(TiltLeft) ? "向左倾斜" : "其他姿态");
  }

  delay(500);
}
```

## 小提醒

- AHT20 上电后第一次读数可能需要等一会儿再稳定。
- `P5`、`P11` 与板载按键有关，外接电路前先确认硬件原理图，避免冲突。
- 加速度返回的是原始值，换算成 mg 需要自己确认。
