---
title: "K10 MicroPython 麦克风与扬声器"
updated: "2026-12-21"
custom: true
---

# K10 MicroPython 麦克风与扬声器

## 导入麦克风

```python
from unihiker_k10 import mic
```

## 常用录音方法

| 方法 | 作用 |
|---|---|
| `mic.recode_sys(name, time)` | 录音到系统文件系统 |
| `mic.recode_tf(name, time)` | 录音到 TF 卡 `/sd/` |
| `mic.mount_sd_card()` | 挂载 SD 卡 |
| `mic.force_remount_sd()` | 强制重新挂载 |
| `mic.fix_sd_card_state()` | 修复 SD 卡状态 |
| `mic.reinit(...)` | 重新初始化 |
| `mic.deinit()` | 释放 |

## 示例：录音

```python
from unihiker_k10 import mic

mic.recode_sys("rec.wav", 1)
mic.recode_tf("rec.wav", 1)
```

`name` 不要留空字符串。

## 导入扬声器

```python
from unihiker_k10 import speaker
```

## 常用播放方法

| 方法 | 作用 |
|---|---|
| `speaker.reinit()` | 重新初始化 |
| `speaker.play_tone(freq, beat)` | 播放音调 |
| `speaker.play_tone_music(tone_music)` | 播放内置音乐 |
| `speaker.play_sys_music(path)` | 播放系统文件音乐 |
| `speaker.play_tf_music(path)` | 播放 TF 卡音乐 |
| `speaker.stop_sys_music(path)` | 停止系统音乐 |
| `speaker.stop_tf_music(path)` | 停止 TF 音乐 |
| `speaker.play_music(path)` | 播放音乐 |
| `speaker.stop_music()` | 停止音乐 |
| `speaker.deinit()` | 释放 |

## 示例：播放声音

```python
from unihiker_k10 import speaker

speaker.reinit()
speaker.play_tone(440, 1000)
speaker.play_tone_music("BIRTHDAY")
speaker.play_tf_music("rec.wav")
print(speaker.stop_tf_music("rec.wav"))
speaker.deinit()
```

## 注意

- 播放前通常要先 `speaker.reinit()`。
- `stop_sys_music(path)` / `stop_tf_music(path)` 只有在路径匹配当前播放路径时才返回 `True`。
- 麦克风、ASR、扬声器可能共用音频硬件，不要同时占着不放。
