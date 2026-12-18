<img width="1917" height="1077" alt="Screenshot 2026-12-18 092118" src="https://github.com/user-attachments/assets/82ef76a7-4128-41bb-b377-d78d79e7f6f7" />
<img width="1153" height="717" alt="Screenshot 2026-12-18 092921" src="https://github.com/user-attachments/assets/626ff5f6-6222-41dc-8237-722a305c85ab" />
<img width="1911" height="1001" alt="Screenshot 2026-12-18 100224" src="https://github.com/user-attachments/assets/13933e26-7dd1-42cb-a9c2-cb9ddd42de8a" />
ชื่อ-นามสกุล นายชนาดม ราชเจริญ
# Fashion Object Detection (Chapter 6)

## 1. โมเดล AI ที่ใช้

- **ชื่อโมเดล:** YOLO11n (`yolo11n.pt`)
- **ที่มา:** https://docs.ultralytics.com/models/yolo11/
- **ไลบรารีที่ใช้:** ultralytics 8.3.49, torch 2.2.2, opencv-python 4.10
- **เหตุผลที่เลือก:** เป็นโมเดลตรวจจับวัตถุแบบเรียลไทม์ น้ำหนักเบา รันบน CPU ได้ และใช้งานง่ายผ่านไลบรารี ultralytics

## 2. รายละเอียดการทำงานของแอปพลิเคชัน

แอปนี้ตรวจจับวัตถุ (เช่น เสื้อผ้าและสิ่งของในภาพ) ด้วยโมเดล YOLO แล้ววาดกรอบพร้อมชื่อคลาสและค่าความมั่นใจลงบนภาพ


**ขั้นตอนการทำงาน**
1. รับข้อมูลนำเข้า (ภาพ / เว็บแคม) 
2. โหลดโมเดล YOLO ด้วย ultralytics
3. ทำนายผล (object detection) บนข้อมูลนำเข้า
4. แสดงผลลัพธ์เป็นกรอบ ชื่อคลาส และค่า confidence แล้วบันทึกหรือแสดงบนหน้าจอ

**ตัวอย่างผลลัพธ์:** ใส่ภาพหน้าจอไว้ในโฟลเดอร์ `screenshots/` แล้วอ้างอิงด้วย
`![ตัวอย่างผลลัพธ์](screenshots/result.png)`

## 3. วิธีติดตั้งและรันโปรแกรม (Setup Instructions)

**ข้อกำหนด:** Python 3.12 (แนะนำ 3.10-3.12, ยังไม่รองรับ 3.14)

**Windows (PowerShell)**
```
git clone <ลิงก์ repo ของคุณ>
cd <ชื่อ repo>\Chapter6
py -3.12 -m venv .venv
.venv\Scripts\activate
python -m pip install --upgrade pip
pip install -r requirements.txt
python fashion.py
```

**macOS / Linux**
```
git clone <ลิงก์ repo ของคุณ>
cd <ชื่อ repo>/Chapter6
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python fashion.py
```

**หมายเหตุ**
- ครั้งแรกที่รัน โมเดลจะถูกดาวน์โหลดอัตโนมัติ ต้องต่อเน็ต
- ถ้าใช้เว็บแคม กด `q` เพื่อปิดโปรแกรม
