---
description: "NodeAuth 数据手动导出指南（仅限手机 App 与自建服务端 BYOS）：支持加密/明文 JSON、2FAS、Aegis、Bitwarden、Proton Auth、GA 二维码及可打印 HTML 纸质备份。"
---
# 数据手动导出

你可以随时把存放在 NodeAuth 里的全部账号导出来做冷备份，或者迁移到其他工具。加密打包全部在你的设备上本地完成，密钥明文不会发给任何服务器。

> [!IMPORTANT]
> **哪些端支持全量导出？**
> - **支持**：**NodeAuth 手机 App**（`数据 -> 本地数据导出`）与 **自建服务端（BYOS）**（`数据管理 -> 数据导出`）。
> - **不支持**：**浏览器扩展**只支持在单个账号详情里导出**那一条账号的二维码或密钥**，不提供整库导出。需要全量备份请在手机 App 或自建服务端操作。

---

## 📂 支持导出的格式

| 导出格式 | 文件类型 | 适用端 | 说明 |
| :--- | :--- | :--- | :--- |
| **NodeAuth 加密 JSON** | `.json` | App / BYOS | **日常备份最推荐**。需要设置一个独立密码，导入回 NodeAuth 或使用 [离线脚本](../recovery/) 都能解开。 |
| **NodeAuth 明文 JSON** | `.json` | App / BYOS | 里面是未加密的明文密钥，只建议在完全断网、加密 U 盘等安全环境留存。 |
| **2FAS** | `.2fas` | App / BYOS | 可直接导入手机上的 2FAS 应用。 |
| **Aegis** | `.json` | App / BYOS | 兼容安卓端 Aegis Authenticator。 |
| **Bitwarden Authenticator** | `.json` | App / BYOS | 兼容 Bitwarden Authenticator。 |
| **Proton Authenticator** | `.json` | App / BYOS | 兼容 Proton Authenticator。 |
| **Google Auth 迁移二维码** | 二维码 | App / BYOS | 把选中的账号打成迁移二维码，方便另一部手机直接扫码收走。 |
| **OTPAuth URI 文本** | `.txt` | App / BYOS | 每行一条标准 `otpauth://` 链接，通用性最好。 |
| **通用表格** | `.csv` | App / BYOS | 用 Excel 或表格软件就能打开查看。 |
| **可打印 HTML 纸质备份** | `.html` | **仅 BYOS 网页端** | 生成一张带**明文密钥和对应二维码图片**的离线清单，方便在浏览器直接打印成纸质版或存成 PDF 压箱底（*注意：它是一份静态打印清单，不能在网页里实时算动态码*）。 |

---

## 🛠️ 导出时的密码说明

- 手动导出 `.json` 时设置的密码**和你的手机锁屏密码、网盘密码、自建服务器密钥完全无关**。以后就算换了新手机、换了服务器或者重置了密钥，只要记得当时导出时设的那个密码，这份文件就依然有效。
- 如果在手机 App 里打开了敏感操作二次验证，导出前需要先验证 PIN 码或指纹/面容。
