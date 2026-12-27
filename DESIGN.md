---
name: Poké Atlas
description: คู่มือเทรนเนอร์ภาษาไทยและอังกฤษสำหรับค้นข้อมูลระหว่างเล่น
colors:
  paper: "#f7f7fb"
  ink: "#201f38"
  muted: "#645f78"
  field: "#ffffff"
  line: "#d9d8e4"
  action: "#5846ba"
  action-text: "#ffffff"
  tint: "#e9e6fa"
  paper-dark: "#15141f"
  ink-dark: "#f9f7ff"
  muted-dark: "#b8b6cb"
  field-dark: "#252439"
  line-dark: "#46445d"
  action-dark: "#bbacff"
  action-text-dark: "#161329"
  tint-dark: "#312c49"
  brand-red: "#ff655d"
  brand-ink: "#26243c"
  gold: "#ffe698"
  gold-ink: "#2e2203"
  lavender: "#d8ceff"
  lavender-ink: "#251846"
  nature-ink: "#392c09"
  type-bug: "#92bc2c"
  type-dark: "#595761"
  type-dragon: "#0c69c8"
  type-electric: "#f2d94e"
  type-fire: "#fba54c"
  type-fairy: "#ee90e6"
  type-fighting: "#d3425f"
  type-flying: "#a1bbec"
  type-ghost: "#5f6dbc"
  type-grass: "#5fbd58"
  type-ground: "#da7c4d"
  type-ice: "#75d0c1"
  type-normal: "#a0a29f"
  type-poison: "#b763cf"
  type-psychic: "#fa8581"
  type-rock: "#c9bb8a"
  type-steel: "#5695a3"
  type-water: "#539ddf"
typography:
  display:
    fontFamily: 'Prompt, "Prompt Fallback", sans-serif'
    fontSize: "2.625rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  headline:
    fontFamily: 'Prompt, "Prompt Fallback", sans-serif'
    fontSize: "2.375rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  shortcut:
    fontFamily: 'Prompt, "Prompt Fallback", sans-serif'
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: 'Prompt, "Prompt Fallback", sans-serif'
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: 'Prompt, "Prompt Fallback", sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  description:
    fontFamily: 'Prompt, "Prompt Fallback", sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: 'Prompt, "Prompt Fallback", sans-serif'
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
  language:
    fontFamily: 'Prompt, "Prompt Fallback", sans-serif'
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.5
  compact:
    fontFamily: 'Prompt, "Prompt Fallback", sans-serif'
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  subheading:
    fontFamily: 'Prompt, "Prompt Fallback", sans-serif'
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.2
  section:
    fontFamily: 'Prompt, "Prompt Fallback", sans-serif'
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
  display-tablet:
    fontFamily: 'Prompt, "Prompt Fallback", sans-serif'
    fontSize: "2.125rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  language: "8px"
  submit: "9px"
  nav: "10px"
  button: "12px"
  field: "14px"
  panel: "16px"
  dialog: "18px"
  type-icon: "50%"
spacing:
  controls: "8px"
  row: "14px"
  columns: "16px"
  mobile-section: "18px"
  section: "24px"
  detail: "32px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-text}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
  button-submit:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-text}"
    rounded: "{rounded.submit}"
    size: "48px"
  button-reset:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.action}"
    rounded: "{rounded.button}"
    padding: "10px 15px"
  button-reset-disabled:
    backgroundColor: "{colors.field}"
    textColor: "{colors.muted}"
  guide-search:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0 16px"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.nav}"
    padding: "0 12px"
  nav-link-current:
    textColor: "{colors.action}"
    backgroundColor: "{colors.tint}"
  language-selected:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-text}"
    typography: "{typography.language}"
    rounded: "{rounded.language}"
  method-selected:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-text}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "10px 14px"
  type-picker:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.field}"
    padding: "10px 14px"
  type-picker-selected:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.action}"
  result-defense:
    backgroundColor: "{colors.lavender}"
    textColor: "{colors.lavender-ink}"
    padding: "16px 20px"
  result-attack:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.gold-ink}"
    padding: "16px 20px"
  shortcut-pokemon:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.gold-ink}"
    typography: "{typography.shortcut}"
    rounded: "{rounded.panel}"
    padding: "26px"
  shortcut-calculator:
    backgroundColor: "{colors.lavender}"
    textColor: "{colors.lavender-ink}"
    typography: "{typography.shortcut}"
    rounded: "{rounded.panel}"
    padding: "26px"
  guide-dialog:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.dialog}"
---

# Design System: Poké Atlas

## Overview

**Creative North Star: "คู่มือเทรนเนอร์"**

หน้าแรกให้ผู้เล่นเริ่มจากชื่อ หมายเลข หรือธาตุของคู่ต่อสู้ได้ทันที ภาพบนพื้นเหลืองและลาเวนเดอร์ช่วยแยกทางลัดหลักสองทาง ส่วนเครื่องมืออีกสี่อย่างใช้ไอคอนเส้นกับชื่อสั้น ๆ

เมื่อเปิดเครื่องมือ ลำดับการอ่านเริ่มจากชื่อหน้าและคำแนะนำ ตามด้วยช่องค้นหาหรือตัวเลือกเมื่อจำเป็น แล้วจึงเป็นข้อมูล รายการใช้เส้นบางคั่นแถวเพื่อให้กวาดสายตาเทียบค่าได้ง่ายทั้งภาษาไทยและอังกฤษ

**Key Characteristics:**

- พื้นเทาอมม่วงกับตัวอักษรสีหมึก ทำให้ภาพและสัญลักษณ์ธาตุเด่นขึ้น
- สีม่วงบอกตำแหน่งที่เลือกและปุ่มที่ใช้ดำเนินการ
- ชื่อธาตุอยู่คู่กับสัญลักษณ์ ตัวคูณอยู่หน้ากลุ่มธาตุที่เกี่ยวข้อง

## Colors

ใช้ตัวแปรจาก `src/app/globals.css` เป็นหลัก ชื่อที่ลงท้ายด้วย `-dark` ในเอกสารนี้หมายถึงค่าของตัวแปรเดิมเมื่อมีคลาส `.dark`

### Primary

ใช้สีแดง `brand-red` และสีหมึก `brand-ink` เฉพาะในเครื่องหมายแบรนด์

- **ม่วงเข้ม** ใช้ `action` กับข้อความ `action-text` บนปุ่มหลัก ภาษาที่เลือก และเลขหน้าปัจจุบัน โหมดมืดสลับเป็นพื้นม่วงสว่างกับข้อความสีเข้ม
- **ม่วงจาง** ใช้ `tint` ใต้เมนูปัจจุบัน หัวตาราง และตัวเลือกธาตุที่กดไว้

### Secondary

- **เหลืองทอง** ใช้ `gold` กับ `gold-ink` บนทางลัดดูโปเกมอน ข้อมูลประจำตัว และหัวข้อฝ่ายโจมตี หัวตารางนิสัยใช้ `nature-ink` บนพื้นเดียวกัน
- **ลาเวนเดอร์** ใช้ `lavender` กับ `lavender-ink` บนทางลัดคำนวณธาตุและหัวข้อฝ่ายรับ

### Neutral

- **พื้นหน้าและพื้นข้อมูล** วางช่องค้นหา รายการ และหน้าต่างรายละเอียดสี `field` บน `paper` คั่นด้วย `line`
- **หมึก** ใช้ `ink` กับชื่อและค่าหลัก ใช้ `muted` กับคำแนะนำ หมายเลข และคำอธิบาย

**The Theme Rule.** คงสีพื้นเหลืองและลาเวนเดอร์พร้อมสีข้อความประจำคู่ไว้ทั้งสองธีม สลับสีปุ่มหลักกับข้อความบนปุ่มพร้อมกัน

## Typography

ใช้ Prompt จาก `next/font` ร่วมกันทั้งอักษรไทยและละติน ตามด้วย Prompt Fallback และ sans-serif ตัวเลขใช้ `tabular-nums` เพื่อให้แนวตัวเลขนิ่งเมื่อเปลี่ยนค่า

### Hierarchy

- **Display และ Headline** ใช้น้ำหนัก 600 กับระยะบรรทัด 1.4 หัวหน้าแรกขนาด 42px ลดเป็น 34px ที่ความกว้างไม่เกิน 950px หัวเครื่องมือขนาด 38px ทั้งสองลดเป็น 30px ที่ความกว้างไม่เกิน 680px
- **Shortcut และ Title** ชื่อทางลัดลดจาก 30px เป็น 24px และ 18px ตามช่วงหน้าจอเดียวกัน หัวข้อย่อยในหน้ารายละเอียดใช้ 20px
- **Body และ Description** ข้อความทั่วไปใช้ 16px คำอธิบายในกล่องรายละเอียดใช้ 15px และระยะบรรทัด 1.6
- **Label** ลิงก์เมนูและชื่อธาตุใช้ 14px น้ำหนัก 500 ปุ่ม TH และ EN ใช้ 12px น้ำหนัก 600
- **Compact** ข้อความย่อในตารางและคำอธิบายรองใช้ 13px
- **ชื่อโปเกมอน** ใช้ 30px บนจอใหญ่และ 24px บนจอเล็ก

## Layout

เนื้อหาอยู่กึ่งกลาง หน้าแรกกว้างไม่เกิน 1024px หน้าเครื่องมือใช้ `max-w-5xl` (64rem) แถบนำทางกว้างไม่เกิน 1440px เว้นขอบด้านละ 3vw ส่วนเนื้อหาเว้นด้านละ 5vw ระยะระหว่างส่วนหลัก 24px ระหว่างสองคอลัมน์ 16px และระหว่างปุ่มเลือกธาตุ 8px

เมนู ทางลัด ปุ่มธาตุ และตารางปรับตามพื้นที่เทียบกับขนาดตัวอักษร ค่าพิกเซลด้านล่างอิงขนาดพื้นฐาน 16px

| ความกว้างสูงสุด | การจัดวาง |
| --- | --- |
| 1250px | ซ่อนไอคอนในเมนูแนวนอนและลดระยะข้างลิงก์ |
| 980px | รวมลิงก์ทั้งหกในเมนูสองคอลัมน์ ปุ่มภาษาและธีมยังอยู่บนแถบหลัก |
| 950px | ย้ายช่องค้นหาในหน้าแรกลงใต้ชื่อหน้า |
| 880px | ลดปุ่มธาตุจากหกเหลือสี่คอลัมน์ วางค่าสถานะใต้ข้อมูลประจำตัว เปลี่ยนตารางธาตุเป็นกลุ่มตามธาตุและตารางนิสัยเป็นรายแถว |
| 767px / 760px | จัดข้อมูลท่าเป็นหลายบรรทัดที่ 767px และลดรายการโปเกมอนเหลือคอลัมน์เดียวที่ 760px |
| 680px | แถบบนสูง 68px จัดช่องค้นหาเครื่องมือเต็มแถว เว้นขอบหน้าเครื่องมือ 16px หน้าแรก 18px ระหว่างส่วน 18px ปุ่มธาตุเหลือสามคอลัมน์และผลลัพธ์เรียงลงมา |
| 410px / 365px / 360px | ลดระยะในปุ่มธาตุที่ 410px ย้ายชื่อไว้ใต้สัญลักษณ์ที่ 365px และซ่อนไอคอนแว่นขยายหน้าแรกที่ 360px |
| ต่ำกว่า 19.9rem | เรียงทางลัดทีละใบ แสดงเครื่องหมายแบรนด์แทนชื่อ และจัดตารางนิสัยพร้อมป้ายกำกับทีละแถวเมื่อขยายข้อความ |

## Elevation & Depth

ใช้เส้นขอบ 1px และความต่างของสีพื้นแยกรายการออกจากหน้าเว็บ เมื่อเปิดรายละเอียด ให้เนื้อหาเลื่อนภายในหน้าต่างและคงปุ่มปิดไว้ในส่วนท้าย

### Shadow Vocabulary

- **พื้นปกติ** ช่องค้นหาและแถบแบ่งหน้าใช้ `box-shadow: none`
- **หน้าต่างรายละเอียด** เงาจาก HeroUI ใช้ `0 0 5px rgba(0,0,0,.02), 0 2px 10px rgba(0,0,0,.06), 0 0 1px rgba(0,0,0,.3)`

## Shapes

วงกลมใช้กับสัญลักษณ์ประจำธาตุและเครื่องหมายแบรนด์ ปุ่มภาษาอยู่ในกรอบมุมมนและมีรัศมีด้านใน 8px ปุ่มทั่วไปใช้ 12px ช่องค้นหาและปุ่มเลือกธาตุใช้ 14px แผงข้อมูลและทางลัดใช้ 16px หน้าต่างรายละเอียดใช้ 18px

## Components

### Navigation

เมนูเน้นหน้าที่กำลังใช้อยู่ ลิงก์สูงอย่างน้อย 44px ใช้พื้นม่วงจางและข้อความสีม่วงเมื่อชี้หรือมี `aria-current` เมนูมือถือเพิ่มความสูงเป็นอย่างน้อย 48px กด Escape เพื่อปิดและคืนโฟกัสให้ปุ่มเมนู

### Buttons

ปุ่มภาษา ปุ่มเมนู ปุ่มธีม และปุ่มเปลี่ยนหน้ามีพื้นที่แตะอย่างน้อย 44×44px ปุ่มหลักใช้สีทึบกับข้อความสั้น เมื่อชี้ปุ่มกลับหน้าแรกหรือปุ่มส่งคำค้น พื้นจะเปลี่ยนเป็นสีหมึก ปุ่มส่งคำค้นขนาด 48px ลดเป็น 44px บนมือถือ ปุ่มรีเซ็ตใช้พื้นม่วงจางและปิดใช้งานเมื่อยังไม่ได้เลือกธาตุ

### Inputs

ช่องค้นหาหน้าแรกมีลูกศรส่งคำค้นอยู่ท้ายช่อง ส่วนช่องค้นหาในรายการสูงอย่างน้อย 56px มีปุ่มล้างค่าและขอบโฟกัสหนา 2px ห่างจากช่อง 2px หากโหลดรายการท่าหรือไอเทมไม่สำเร็จ ให้แสดงปุ่มลองใหม่ในพื้นที่ผลลัพธ์

### Cards

ทางลัดสองใบอยู่คู่กันเมื่อมีพื้นที่อย่างน้อย 19.9rem ภาพอยู่ด้านบน ชื่อกับลูกศรอยู่ด้านล่าง บนจอกว้างแต่ละใบสูงอย่างน้อย 296px และเว้นขอบ 26px บนมือถือเหลือ 240px และ 15px ตามลำดับ เมื่อผู้ใช้อนุญาตการเคลื่อนไหว ภาพเลื่อนเล็กน้อยเมื่อชี้หรือโฟกัส

### Chips

สัญลักษณ์สีขนาด 25px อยู่ข้างชื่อธาตุ ใช้สีตามคลาส `.type-*` ของทั้ง 18 ธาตุ เช่น `type-water` สำหรับธาตุน้ำ บนแผงข้อมูลประจำตัว ป้ายธาตุมีพื้นขาวโปร่งแสง ส่วนปุ่มกรองวิธีเรียนท่าใช้พื้นม่วงทึบเมื่อเลือก

### Type calculator

เลือกได้หนึ่งหรือสองธาตุ ปุ่มที่เลือกมีกรอบม่วงและ `aria-pressed` เมื่อเลือกครบสองธาตุ ปุ่มที่เหลือจะแสดงข้อความสีรองบนพื้นโปร่งใสและกดไม่ได้ ผลฝ่ายรับมาก่อนฝ่ายโจมตี แต่ละฝ่ายมีชื่อและสัญลักษณ์กำกับ

### Lists and tables

แถวข้อมูลใช้พื้นที่เต็มความกว้างของคอลัมน์ เมื่อชี้แถวที่เปิดรายละเอียดได้ พื้นเปลี่ยนเป็นม่วงจาง ตารางอ้างอิงเปลี่ยนพื้นของแถวที่ชี้เป็นสีเดียวกับหน้าเว็บ บนจอเล็กให้ป้ายกำกับอยู่ติดกับค่าที่อธิบาย

## Do's and Don'ts

### Do:

- **Do** ใช้กรอบโฟกัสสีม่วงหนา 3px และระยะห่าง 3px กับปุ่มและลิงก์ทั่วไป
- **Do** ให้ชื่อยาวขึ้นบรรทัดใหม่ได้ในรายการ และตรวจทั้งภาษาไทยและอังกฤษที่ความกว้าง 360px

### Don't:

- **Don't** ใช้สีประจำธาตุแทนชื่อธาตุในตัวเลือกหรือผลการคำนวณ
- **Don't** ย้ายแถบภาษาและปุ่มสลับธีมเข้าไปในเมนูที่พับไว้บนจอเล็ก
- **Don't** เลื่อนภาพทางลัดหรือย่อปุ่มส่งคำค้นเมื่อผู้ใช้ตั้งค่าลดการเคลื่อนไหว
