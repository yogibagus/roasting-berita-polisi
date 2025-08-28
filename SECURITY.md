# Security Policy

## 🛡️ Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | ✅ Yes             |
| < 1.0   | ❌ No              |

## 🚨 Reporting a Vulnerability

Kami sangat menghargai jika Anda melaporkan kerentanan keamanan yang ditemukan dalam aplikasi ini.

### Cara Melaporkan

1. **Jangan buat issue publik** untuk kerentanan keamanan
2. **Email langsung** ke maintainer: [email protected]
3. **Beri waktu** minimal 48 jam untuk response

### Yang Harus Dilaporkan

- Cross-site scripting (XSS)
- SQL injection
- Authentication bypass
- Data exposure
- API vulnerabilities
- Dependencies dengan CVE

### Response Timeline

- **24 jam**: Acknowledgment receipt
- **48 jam**: Initial assessment
- **1 minggu**: Detailed analysis
- **2 minggu**: Fix implementation
- **1 bulan**: Public disclosure

## 🔒 Security Measures

### API Security
- Rate limiting pada Gemini API calls
- Input validation dan sanitization
- HTTPS enforcement

### Data Protection
- Tidak menyimpan data sensitif user
- API keys disimpan di environment variables
- Logs tidak mengandung informasi sensitif

### Dependencies
- Regular security updates
- Automated vulnerability scanning
- Minimal dependencies

## 📋 Best Practices

### For Developers
- Gunakan HTTPS untuk semua external calls
- Validate semua input user
- Sanitize output HTML
- Keep dependencies updated

### For Users
- Jangan share API keys
- Report suspicious activities
- Keep browser updated

## 🎯 Responsible Disclosure

Kami berkomitmen untuk:
- Mengakui laporan dengan cepat
- Memberikan timeline yang jelas
- Mengimplementasikan fix segera
- Memberikan credit kepada reporter

---

**Security is everyone's responsibility! 🔐**
