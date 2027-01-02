---
title: "K10 MicroPython 摄像头、AI 识别与语音识别"
updated: "2026-12-21"
custom: true
---

# K10 MicroPython 摄像头、AI 识别与语音识别

## 摄像头封装 Camera

```python
from k10_base import Camera
from unihiker_k10 import screen

c = Camera()
c.init()

buf = c.camera_capture()
print(len(buf))

screen.show_camera_img(buf)

path = screen.save("shot.bmp")
print(path)
```

注意：`Camera.save()` 是空实现，保存照片请用 `screen.save()`。

## 摄像头 C 模块

```python
import camera

camera.init(framesize=camera.FRAME_QVGA, format=camera.RGB565)
buf = camera.capture()
print(len(buf))
camera.deinit()
```

RGB565、QVGA 下，一帧大约是 `240 * 320 * 2 = 153600` 字节。

## AI 识别

```python
import ai

ai.init_ai()
ai.set_ai_callback(lambda _: print(ai.get_ai_data()))
ai.camera_start()
ai.face_recognize_start()

print(ai.is_ai_data_updated())
print(ai.get_ai_data())
print(ai.camera_capture())

ai.deinit_ai()
```

常用函数：

- `init_ai()`：初始化
- `set_ai_callback(callback)`：设置回调
- `camera_start()`：启动摄像头任务
- `face_recognize_start()`：启动人脸识别
- `register_face()` / `recognize_face()` / `remove_face()` / `reset_faces()`
- `cat_detect()`：猫脸检测
- `code_scanner()`：二维码扫描
- `move_detect()`：移动检测
- `camera_capture()`：取一帧
- `get_ai_data()`：取最近识别结果
- `is_ai_data_updated()`：是否有新结果
- `deinit_ai()`：释放

## 语音识别 ASR

```python
import asr

asr.init_asr(wake_time=6000, wake_flag=asr.ASR_MODE_SINGLE)
asr.set_asr_callback(lambda audio_id: print("识别到", audio_id))
asr.add_asr_command(1, "你好")
asr.start_asr()

asr.start_tts()
asr.add_tts_data("你好")

asr.free_asr()
```

## 注意

- 摄像头、AI、ASR 会占用音频/摄像头硬件，一次只让一个任务使用。
- AI 和 `Camera` 不能同时初始化摄像头。
- 语音命令格式、TTS 语言支持与调用顺序需要上板确认。
- 回调函数里不要写太慢的代码，否则会影响识别。
- ASR 单独运行后，控制台可能出现大量 `OSError: 259`，来自 `k10_base` 的定时器回调。出现时停程序并硬复位 K10。
- ASR 运行中不要同时用 `mic.recode_sys()` 录音，会报 `OSError(-261, 'ESP_ERR_NOT_FOUND')`。
