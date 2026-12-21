---
title: "K10 MicroPython Wi-Fi、MQTT 与 BLE 蓝牙"
updated: "2026-12-21"
custom: true
---

# K10 MicroPython Wi-Fi、MQTT 与 BLE 蓝牙

## Wi-Fi

```python
from k10_base import WiFi

w = WiFi()
w.connect("ssid", "password", timeout=10000)
print(w.status())
print(w.info())
w.disconnectWiFi()
```

注意：AP 模式相关方法可能不可用，建议先只测试 STA 连接路由器。

## MQTT

```python
from k10_base import MqttClient

m = MqttClient()
m.connect(
    server="broker.example.com",
    port=1883,
    client_id="k10",
    user="",
    psd=""
)

print(m.connected())

m.subscribe("中文/topic", lambda msg: print(msg))
m.publish("中文/topic", "你好")
```

默认 broker 是 `iot.mpython.cn`，默认端口 1883。

## BLE UART 透传

```python
from mpython_ble.application import BLEUART

u = BLEUART(name=b'k10_uart')
print(u.is_connected())

u.irq(lambda: print(u.read()))
u.write(b'hello')
u.close()
```

## BLE HID

```python
from mpython_ble.application import HID

h = HID(name=b'k10_hid')
print(h.battery_level)

h.advertise(True)
h.mouse_move(10, 0)
h.keyboard_send(0x04)
h.disconnect()
```

## 注意

- BLE 和 Wi-Fi 同时使用时比较吃内存，先单独测试。
- BLE 中央设备连接可能等待较久，测试时准备超时。
- 用 Wi-Fi 就导入 `WiFi`，用 MQTT 就导入 `MqttClient`，不要整库导入。
