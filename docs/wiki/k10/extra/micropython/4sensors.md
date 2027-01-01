---
title: "K10 MicroPython 传感器、按键与引脚"
updated: "2026-12-29"
custom: true
---

# K10 MicroPython 传感器、按键与引脚

## 导入常用对象

```python
from unihiker_k10 import temp_humi
from unihiker_k10 import light
from unihiker_k10 import acce
```

按键和引脚从 `k10_base` 导入：

```python
from k10_base import button, pin, extIO, PinMode
```

## 板载温湿度

```python
from unihiker_k10 import temp_humi

temp, humi = temp_humi.read()
print("温度", temp, "湿度", humi)
```

## 板载光照

```python
from unihiker_k10 import light

print(light.read())
```

## 加速度计

```python
from unihiker_k10 import acce

print(acce.x(), acce.y(), acce.z())
print(acce.gesture())
print(acce.strength())
```

注意：K10 板载加速度计的 `x()`、`y()`、`z()` 当前是 12 位原始值，不是换算后的 `g`。

## 按键 A / B

```python
from k10_base import button

b = button('a')
print(b.status())

b.event_pressed = lambda: print("A 按下")
b.event_released = lambda: print("A 松开")
```

A 键默认对应逻辑 P5，B 键默认对应逻辑 P11。

## 普通引脚

```python
from k10_base import pin, PinMode

p = pin(0, PinMode.OUT)
p.write_digital(1)

p = pin(0, PinMode.IN)
print(p.read_digital())
```

### 注意：`machine.Pin` 用的是 GPIO 号，不是 P0/P1 逻辑号

`k10_base.pin` 和 `machine.Pin` 的编号规则不同：

- `k10_base.pin(0, ...)`、`k10_base.pin(1, ...)` 用的是**逻辑口号**：0 对应 P0，1 对应 P1。
- `machine.Pin(n, ...)` 用的是 ESP32 的 **GPIO 号**。K10 的对应关系是：

| 逻辑口 | GPIO | 两种写法 |
|---|---:|---|
| P0 | 1 | `pin(0, ...)` / `machine.Pin(1, ...)` |
| P1 | 2 | `pin(1, ...)` / `machine.Pin(2, ...)` |

所以 `machine.Pin(0)` 是 GPIO0，不是 P1，也不是 P0；`machine.Pin(1)` 才是 P0，`machine.Pin(2)` 才是 P1。

例如，红外传感器接在 P1（GPIO2）时，正确写法是：

```python
from k10_base import pin, PinMode

ir = pin(1, PinMode.IN)      # P1，推荐写法
print(ir.read_digital())

# 如果一定要用 machine.Pin，要传 GPIO 号：
# from machine import Pin
# ir = Pin(2, Pin.IN)        # 2 = GPIO2 = P1
```

如果把逻辑口号直接传给 `machine.Pin`，例如用 `machine.Pin(1, Pin.IN)` 去读 P1 上的红外，实际读到的是 P0 的 GPIO1。当 P0 接着继电器且继电器断开时，P0 为 0，就会出现“红外传感器指示灯没亮、程序却一直读到 0”的假触发。外接传感器时建议统一使用 `k10_base.pin(逻辑口, PinMode)`。

## 扩展 IO 引脚

扩展器引脚编号从 50 开始，例如 52：

```python
from k10_base import extIO, PinMode

e = extIO(52, PinMode.OUT)
e.writeIO(1)

e = extIO(52, PinMode.IN)
print(e.readIO())
```

扩展器引脚不支持 PWM、ANALOG、OUT_DRAIN 和 IRQ，设置这些模式会报错。

## 外接传感器

```python
from unihiker_k10 import dht
from unihiker_k10 import ds18b20
from unihiker_k10 import ultrasonic
from unihiker_k10 import sen0388
from unihiker_k10 import force

print(dht(0, 'AUTO').read())
print(ds18b20(0).read())
print(ultrasonic(1, 0).distance())
print(sen0388(0).distance_cm())
print(force().read())
```

注意：`dht(..., 'AUTO')` 构造时可能会等待几秒。
