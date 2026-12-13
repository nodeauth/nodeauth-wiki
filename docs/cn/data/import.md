---
description: "NodeAuth 数据导入教程（仅限手机 App 与自建服务端 BYOS）：支持从 20 多种主流验证器和密码管理器一键迁入账号。"
---
# 全平台数据导入（搬家指南）

NodeAuth 支持识别超过 20 种主流 2FA 应用和密码管理器导出的文件。解析和解密加密备份的过程全部在**你的手机或电脑本地完成**，备份密码不会上传到服务器。

> [!IMPORTANT]
> **哪些端支持批量导入？**
> - **支持**：**NodeAuth 手机 App**（`数据 -> 本地数据导入`）与 **自建服务端（BYOS）**（`数据管理 -> 数据导入`）。
> - **不支持**：**浏览器扩展**不提供批量导入文件功能。请先在手机 App 或自建服务端导入账号，然后通过云盘同步或 BYOS 节点同步给浏览器扩展（扩展本身也支持单条扫描网页二维码或手动添加）。

---

## 📂 支持导入的平台与文件格式

### 1. 本系统备份与表格
| 来源 | 支持格式 | 说明 |
| :--- | :--- | :--- |
| **NodeAuth 备份** | `.json` | 兼容加密备份和明文备份 |
| **表格文件** | `.csv` | 按标准列整理的密钥表格 |

### 2. 常见 2FA 手机应用
| 来源 | 支持格式 | 说明 |
| :--- | :--- | :--- |
| **Google Authenticator** | 二维码 / 截图 | 支持相机直接扫码，或一次选多张二维码截图导入 |
| **Microsoft Authenticator** | `PhoneFactor` | 需导出安卓内部数据库文件（建议带 `-wal` 和 `-shm`） |
| **2FAS** | `.2fas` | 支持明文和带密码的加密文件 |
| **Aegis** | `.json` / `.txt` | 支持明文和加密导出 |
| **Bitwarden Authenticator** | `.json` / `.csv` | 兼容官方导出格式 |
| **Proton Authenticator** | `.json` | 支持明文和加密导出 |
| **Ente Auth** | `.txt` / 加密备份 | 支持在本地直接输入密码解密导入 |
| **LastPass Authenticator** | `.json` | 支持完整账号信息迁入 |

### 3. 密码管理器
| 来源 | 支持格式 |
| :--- | :--- |
| **Bitwarden** | `.json`（含加密）/ `.csv` |
| **1Password** | `.1pux` / `.csv` |
| **Proton Pass** | `.pgp`（支持本地输密码解密）/ `.csv` |
| **iCloud 钥匙串** | `.csv` |
| **KeePassXC / Enpass** | `.csv` |
| **NordPass / Keeper / RoboForm / Dashlane** | `.csv` |

### 4. 其他特殊令牌与通用链接
- **Steam 令牌**：支持 `.maFile` / `.txt`（SDA 导出文件）以及 `steam://` 链接。
- **暴雪安全令（Battle.net）**：支持用序列号、恢复码和 SSO Token 直接接管。
- **OTPAuth 文本列表**：`.txt` 文件，每行放一个 `otpauth://` 链接。

---

## 📖 特殊平台怎么迁入？

### Google Authenticator (GA)
1. 在旧手机 Google Authenticator 点 **「转移账号 -> 导出账号」**。
2. 在 NodeAuth 手机 App 或自建服务端（BYOS）的导入页面，直接用相机扫二维码或批量上传多张截图即可。

### Microsoft Authenticator
如果是已获取权限的安卓手机，导出 `/data/data/com.azure.authenticator/databases/PhoneFactor`（连同 `-wal` 和 `-shm` 文件一起选择导入）。

### Steam Guard
把 Steam Desktop Authenticator（`maFiles` 目录下）的 `.maFile` 或 `.txt` 文件直接导进来即可。

### 暴雪安全令（Battle.net）
1. 在 **手机 App（添加 -> 暴雪还原）** 或 **自建服务端（BYOS）的 Blizzard Restore Portal** 打开暴雪还原入口。
2. 填入 **序列号（Serial）**、**恢复码（Restore Code）** 以及有效的 **暴雪 SSO Token**，即可把安全令迁入 NodeAuth。

---

## ⚠️ 导入小提醒
- **自动去重**：系统会自动跳过密钥和账号都相同的重复项，不用担心导入两次把列表搞乱。
- **本地解密**：哪怕导入的是带密码的加密备份，解密过程也完全在本地完成。
- **导完顺手备一份**：大批量搬家完成后，建议顺手导出一份最新的加密 `.json` 文件保存好（见 [数据手动导出](./export)）。
