# Real-time Depth Estimation with Depth Anything V2 (Chapter 6)

**ชื่อ-นามสกุล:** นายชนาดม ราชเจริญ
**รหัสนักศึกษา:** 6814951003

## 1. โมเดล AI ที่ใช้
- **ชื่อโมเดล:** Depth Anything V2 Small
- **ที่มา (Hugging Face):** https://huggingface.co/depth-anything/Depth-Anything-V2-Small-hf
- **ไลบรารี:** transformers, torch, opencv-python

## 2. รายละเอียดการทำงานของแอปพลิเคชัน
แอปเปิดเว็บแคมและประมาณความลึก (depth estimation) จากภาพ 2 มิติ แล้วแสดงเป็นแผนที่ความลึกแบบสีเคียงข้างภาพจริงแบบเรียลไทม์ (สีสว่าง = อยู่ใกล้ สีเข้ม = อยู่ไกล)

**ขั้นตอนการทำงาน**
1. เปิดกล้องด้วย OpenCV
2. อ่านเฟรมและแปลง BGR เป็น RGB
3. ส่งภาพเข้า AutoImageProcessor และโมเดล AutoModelForDepthEstimation
4. ปรับ depth map ให้เท่าขนาดภาพจริงและ normalize เป็น 0-255
5. ใส่สีและแสดงคู่กับภาพต้นฉบับ กด `q` เพื่อปิดโปรแกรม

## 3. วิธีติดตั้งและรันโปรแกรม
**ข้อกำหนด:** Python 3.12 (ไม่รองรับ 3.14), มีเว็บแคม, ต่อเน็ตครั้งแรกเพื่อโหลดโมเดล

```
git clone https://github.com/EpicpowerXT/chapter6.git
cd chapter6\Homework
py -3.12 -m venv .venv
.venv\Scripts\activate
python -m pip install --upgrade pip
pip install -r requirements.txt
python app.py
```

## 4. ผลการทำงาน (Screenshots)
\<img width="1917" height="1078" alt="Screenshot 2026-12-18 103925" src="https://github.com/user-attachments/assets/bf6f503d-6453-48bd-a934-281723132913" />
