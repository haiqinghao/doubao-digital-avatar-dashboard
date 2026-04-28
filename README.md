# 数字人看板 | Digital Avatar Dashboard

一个轻量级 Chrome 扩展框架，用于在 AI 聊天应用中展示可定制的数字人虚拟形象。

A lightweight Chrome extension framework for displaying customizable digital avatars alongside AI chat applications.

![Demo](example.png)

---

## 概述 Overview

本项目是一个**可扩展的框架**，而非单一用途的扩展。它以豆包（Doubao）聊天为起点，但设计目标是适用于任何基于浏览器的 AI 对话应用。

This project is a **framework**, not a single-purpose extension. It starts with Doubao chat but is designed to work with any browser-based AI chat application.

### 你可以用它做什么 What You Can Do

- **替换视频** — 把 `videos/` 目录替换为你自己的数字人视频，无需修改代码
- **替换音频** — 把 `MP3/` 目录替换为你自己的背景音乐
- **适配其他 AI 聊天平台** — 修改 `content.js` 中的 DOM 选择器和模式匹配逻辑，即可适配 ChatGPT、文心一言、通义千问等
- **扩展番茄时钟和音乐播放器** — `pomodoro.js` 和 `music.js` 是独立模块，可自由定制

- **Replace videos** — Swap the `videos/` directory with your own avatar videos, no code changes needed
- **Replace audio** — Swap the `MP3/` directory with your own background music
- **Adapt to other AI platforms** — Modify DOM selectors and mode patterns in `content.js` to work with ChatGPT, Wenxin Yiyan, Tongyi Qianwen, etc.
- **Customize Pomodoro & Music** — `pomodoro.js` and `music.js` are standalone modules, freely customizable

---

## 功能 Features

- 自动检测 AI 聊天页面的对话状态，切换对应数字人视频
- 每个状态支持多个视频循环播放
- 可视化配置页面，支持增删视频/音频路径
- 番茄工作时钟（25min 专注 / 5min 休息）
- 本地 MP3 音乐播放器
- 配置持久化到浏览器本地存储
- 支持导出 / 导入 JSON 配置文件

---

## 安装 Installation

1. 下载或克隆本项目到本地文件夹
2. 打开 Chrome，地址栏输入 `chrome://extensions/`
3. 右上角开启 **开发者模式**
4. 点击 **加载已解压的扩展程序**，选择本项目文件夹
5. 安装完成

1. Download or clone this repository
2. Open Chrome, navigate to `chrome://extensions/`
3. Enable **Developer mode** (top right)
4. Click **Load unpacked**, select this project folder
5. Done

---

## 使用 Usage

1. 打开目标 AI 聊天页面（默认 `doubao.com/chat`）
2. 点击浏览器工具栏的扩展图标，打开数字人看板
3. 在 AI 聊天页面切换对话模式，看板自动切换对应视频
4. 看板页面右上角齿轮图标进入配置页面

1. Open the target AI chat page (default: `doubao.com/chat`)
2. Click the extension icon in the toolbar to open the dashboard
3. Switch conversation modes in the AI chat page — the dashboard auto-switches the video
4. Click the gear icon (top right) on the dashboard to configure

---

## 适配其他平台 Adapting to Other Platforms

修改以下文件即可支持其他 AI 聊天应用：

- **`manifest.json`** — 修改 `content_scripts.matches` 为目标网站 URL
- **`content.js`** — 修改 `MODE_PATTERNS` 和 `detectMode()` 中的 DOM 选择器，适配目标页面的模式检测
- **`config.json`** — 修改默认模式名称和对应视频路径

Modify the following files to support other AI chat applications:

- **`manifest.json`** — Change `content_scripts.matches` to the target site URL
- **`content.js`** — Modify `MODE_PATTERNS` and the DOM selector in `detectMode()` to match the target page's UI
- **`config.json`** — Change default mode names and corresponding video paths

---

## 文件结构 File Structure

```
├── manifest.json          # Extension manifest
├── background.js          # Background service worker (message relay)
├── content.js             # Injected script (mode detection)
├── config.js              # Shared config module (storage helpers)
├── config.json            # Default configuration
├── dashboard.html/js      # Dashboard page (video + tools)
├── popup.html             # Extension popup
├── settings.html/js       # Settings page (video/audio config)
├── pomodoro.js            # Pomodoro timer
├── music.js               # Music player
├── videos/                # Avatar video files
└── MP3/                   # Background audio files
```
