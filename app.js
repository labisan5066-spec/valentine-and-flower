// 🖼️ พื้นหลังสุ่ม (ใส่ชื่อไฟล์ในโฟลเดอร์ bg)
const backgrounds = [
"bg1.jpg",
"bg2.jpg",
"bg3.jpg",
"bg4.jpg",
"bg5.jpg",
"bg6.jpg",
"bg7.jpg",
"bg8.jpg",
"bg9.jpg",
"bg10.jpg",
"bg11.jpg",
"bg12.jpg",
"bg13.jpg",
"bg14.jpg",
"bg15.jpg"
"bg16.jpg",
"bg17.jpg",
"bg18.jpg",
"bg19.jpg",
"bg20.jpg"
"bg21.jpg",
"bg22.jpg",
"bg23.jpg",
"bg24.jpg"
]

// สุ่มพื้นหลังตอนเข้าเว็บ
const bg = backgrounds[Math.floor(Math.random()*backgrounds.length)]
document.body.style.backgroundImage = `url(bg/${bg})`
// 🔢 นับจำนวนคน (local)
let count = localStorage.getItem("count") || 0
document.getElementById("countText").innerText =
`🌷 วันนี้มีคนรับดอกไม้แล้ว ${count} คน`

// 🌸 ดอกไม้
const flowers = [
{ name: "Red Rose", meaning: "สื่อถึงความรู้สึกที่ลึกซึ้งและจริงใจ เป็นการบอกว่าอีกคนมีความสำคัญในหัวใจเสมอ",img: "Red Rose" },
{ name: "White Rose", meaning: "แทนความบริสุทธิ์ ความจริงใจ และความรู้สึกที่เรียบง่ายแต่งดงาม",img: "White Rose" },
{ name: "Pink Rose", meaning: "สื่อถึงความอ่อนโยน ความชื่นชม และความรู้สึกดี ๆ ที่อบอุ่น",img: "Pink Rose"},
{ name: "Yellow Rose", meaning: "หมายถึงมิตรภาพ ความสดใส และความห่วงใยที่เป็นธรรมชาติ",img: "Yellow Rose" },
{ name: "Orange Rose", meaning: "สื่อถึงความอบอุ่น ความตื่นเต้น และความรู้สึกที่เต็มไปด้วยพลัง",img: "Orange Rose" },
{ name: "Purple Rose", meaning: "แทนความประทับใจและความรู้สึกพิเศษที่ยากจะลืม",img: "Purple Rose" },
{ name: "Blue Rose", meaning: "สื่อถึงความพิเศษ ความลึกลับ และสิ่งที่หายากมีค่า",img: "Blue Rose" },
{ name: "Forget-Me-Not", meaning: "หมายถึงความทรงจำและความผูกพันที่ยังคงอยู่ในใจเสมอ",img: "Forget-Me-Not" },
{ name: "Sunflower", meaning: "เปรียบเหมือนกำลังใจและพลังบวก ที่คอยมอบความสดใสให้กัน",img: "Sunflower" },
{ name: "Blue Hydrangea", meaning: "สื่อถึงความเข้าใจ ความลึกซึ้ง และความสบายใจเมื่ออยู่ด้วยกัน",img: "Blue Hydrangea" },
{ name: "White Lily", meaning: "แทนความบริสุทธิ์ ความสงบ และความปรารถนาดีจากใจ",img: "White Lily" },
{ name: "Pink Lily", meaning: "สื่อถึงความอ่อนโยนและความเอ็นดูอย่างนุ่มนวล",img: "Pink Lily" },
{ name: "Gerbera", meaning: "เปรียบเหมือนรอยยิ้มที่สดใส มอบความสุขเล็ก ๆ ให้กันเสมอ",img: "Gerbera" },
{  name: "Daisy", meaning: "หมายถึงความรักที่จริงใจและความบริสุทธิ์ของความรู้สึก",img: "Daisy" }, 
{ name: "Yellow Tulip", meaning: "หมายถึงความสดใสและความสุขที่เรียบง่าย",img: "Yellow Tulip" },
{ name: "White Tulip", meaning: "สื่อถึงความจริงใจและการเริ่มต้นที่บริสุทธิ์",img: "White Tulip" },
{ name: "Red Tulip", meaning: "แทนความรักที่ชัดเจนและความรู้สึกที่มั่นคง",img: "Red Tulip" },
{ name: "Pink Tulip", meaning: "สื่อถึงความอ่อนโยนและความห่วงใยที่อบอุ่น",img: "Pink Tulip" },
{ name: "Orange Tulip", meaning: "หมายถึงความอบอุ่นและพลังใจที่ส่งถึงกัน",img: "Orange Tulip" },
{ name: "White Carnation", meaning: "แทนความรักที่บริสุทธิ์และความตั้งใจดี",img: "White Carnation" },
{ name: "Red Carnation", meaning: "สื่อถึงความรักและความชื่นชมอย่างจริงใจ",img: "Red Carnation" },
{ name: "Pink Carnation", meaning: "หมายถึงความห่วงใยและความอบอุ่นจากใจ",img: "Pink Carnation" },
{ name: "Gypsophila (Baby’s Breath)", meaning: "เปรียบเหมือนความผูกพันเล็ก ๆ ที่ทำให้ทุกอย่างดูอ่อนโยนขึ้น",img: "Gypsophila (Baby’s Breath)" },
{ name: "Lavender", meaning: "สื่อถึงความสงบ ความสบายใจ และความรู้สึกอบอุ่น",img: "Lavender" },
{ name: "Delphinium", meaning: "หมายถึงกำลังใจ ความสดใส และความรู้สึกดีที่อยากส่งให้กัน",img: "Delphinium" }
]

// 💌 ข้อความ
const messages=[
"เราอยากให้วันนี้เธอใจฟูนะ 🤍",
"ขอบคุณที่ผ่านเข้ามาในชีวิต",
"เธอเก่งมากแล้วนะ",
"ขอให้วันนี้ใจเบาสบาย",
"ขอให้เธอมีความสุขกับเรื่องเล็ก ๆ",
"เราเป็นกำลังใจให้เสมอ",
"อย่าลืมพักผ่อนนะ",
"โลกใจดีกับเธอแน่นอน",
"ขอให้เธอยิ้มเยอะ ๆ",
"เธอสำคัญนะ",
"วันนี้ก็ยังภูมิใจในตัวเธอ",
"เธอไม่ได้อยู่คนเดียว",
"ขอให้หัวใจอบอุ่น",
"ขอให้สิ่งดี ๆ เกิดขึ้น",
"วันนี้ก็ผ่านไปได้ดีแน่นอน",
"ขอบคุณที่เป็นเธอ",
"เธอเก่งในแบบของเธอ",
"พักบ้างก็ได้นะ",
"เราหวังว่าเธอจะสบายใจ",
"ขอให้คืนนี้หลับฝันดี",
"ขอให้เจอแต่ความน่ารัก",
"โลกต้องใจดีกับเธอ",
"เธอคือคนที่มีค่า",
"อย่าลืมดูแลตัวเอง",
"ทุกอย่างจะดีขึ้น",
"เธอมีความหมายมาก",
"ขอให้ยิ้มได้ในวันนี้",
"ขอให้ความสุขอยู่กับเธอ",
"เธอคือคนเก่งมาก",
"เราหวังว่าเธอจะโอเคนะ",
"ขอให้วันนี้อ่อนโยนกับเธอ",
"เธอทำดีที่สุดแล้วนะ",
"เราอยู่ข้างเธอเสมอ",
"ขอให้หัวใจเบาเหมือนลม",
"ขอให้มีช่วงเวลาน่ารัก ๆ",
"เธอมีค่ามากจริง ๆ",
"วันนี้ก็ยังเป็นเธอที่น่ารัก",
"ไม่ต้องเก่งตลอดก็ได้นะ",
"ขอให้เธอสบายใจขึ้นเรื่อย ๆ",
"เธอทำให้โลกดูนุ่มขึ้นนะ",
"ขอให้วันนี้ผ่านไปอย่างนุ่มนวล",
"เธอคู่ควรกับความสุขมาก ๆ",
"พักหายใจลึก ๆ นะ",
"เราส่งกำลังใจให้เสมอ",
"ขอให้ใจเธออุ่น ๆ",
"เธอไม่ต้องรีบก็ได้นะ",
"ขอให้มีเรื่องดีเล็ก ๆ เกิดขึ้น",
"เธอทำให้วันธรรมดาพิเศษนะ",
"ขอให้เธอใจเย็นกับตัวเอง",
"วันนี้เธอก็เก่งแล้ว",
"ขอให้โลกใจดีกับเธอมาก ๆ",
"เธอสมควรได้รับความสบายใจ",
"ขอให้รอยยิ้มอยู่กับเธอ",
"เธอเป็นคนสำคัญเสมอ",
"ขอให้วันนี้ไม่หนักเกินไป",
"เธอผ่านอะไรมาตั้งเยอะแล้ว",
"เรายังเชื่อในตัวเธอเสมอ",
"ขอให้เธอได้พักจริง ๆ",
"เธอมีคุณค่าในแบบของเธอ",
"ขอให้หัวใจไม่เหนื่อยเกินไป",
"เธอทำได้ดีมากแล้ว",
"ขอให้วันนี้มีเรื่องให้ยิ้ม",
"เธอเก่งและอ่อนโยนมาก",
"ขอให้เธอสบายใจขึ้นนิดนึงก็ยังดี",
"เธอคือความอบอุ่นของใครหลายคน",
"ขอให้มีพลังใจเพิ่มขึ้น",
"เธอไม่ได้ต้องสู้คนเดียว",
"ขอให้ความสบายใจอยู่ใกล้ ๆ",
"เธอเป็นคนที่โลกต้องการนะ",
"ขอให้เธอภูมิใจในตัวเอง",
"วันนี้ก็ยังเป็นวันของเธอ",
"ขอให้ใจเธอเบาเหมือนเมฆ",
"เธอทำให้หลายอย่างดีขึ้นนะ",
"ขอให้เธอไม่กดดันตัวเองมาก",
"เธอมีแสงในตัวเองเสมอ",
"ขอให้วันนี้ใจฟูขึ้นอีกนิด",
"เธอสำคัญมากจริง ๆ",
"ขอให้ความสุขอยู่ใกล้ตัว",
"เธอเป็นคนที่น่ารักมาก",
"ขอให้ทุกอย่างค่อย ๆ ดีขึ้น",
"เธอไม่ต้องสมบูรณ์แบบก็ได้นะ",
"ขอให้วันนี้อุ่นใจขึ้น",
"เธอคือความหมายที่ดีของใครบางคน",
"ขอให้มีเรื่องเล็ก ๆ ให้ยิ้ม",
"เธอทำดีที่สุดแล้วจริง ๆ",
"ขอให้เธออ่อนโยนกับตัวเอง",
"เธอเก่งในแบบที่เป็นอยู่",
"ขอให้ใจเธอสบายขึ้น",
"เธอมีค่ามากกว่าที่คิดนะ",
"ขอให้เธอรู้สึกปลอดภัย",
"วันนี้ก็ยังมีคนเอาใจช่วยเธอ",
"ขอให้เธอได้พักใจบ้าง",
"เธอคือคนพิเศษเสมอ",
"ขอให้ความเหนื่อยเบาลง",
"เธอทำให้โลกดูใจดีขึ้น",
"ขอให้เธอยิ้มได้ง่ายขึ้น",
"เธอไม่ต้องรีบโตนะ",
"ขอให้วันนี้มีแสงแดดในใจ",
"เธอคือความน่ารักเล็ก ๆ ของโลก",
"ขอให้หัวใจไม่หนักเกินไป",
"เธอเก่งมากในทุกวันที่ผ่านมา",
"ขอให้เธอสบายใจขึ้นทีละนิด",
"เธอมีความหมายเสมอ",
"ขอให้มีคนใจดีกับเธอเยอะ ๆ",
"เธอคู่ควรกับความสุขจริง ๆ",
"ขอให้คืนนี้ใจสงบ",
"เธอไม่จำเป็นต้องเข้มแข็งตลอด",
"ขอให้เธอได้พักอย่างเต็มที่",
"เธอเป็นคนที่โลกต้องทะนุถนอม",
"ขอให้เธอรู้ว่ามีคนห่วงใย",
"วันนี้ก็ขอให้ใจอ่อนโยนกับเธอ",
"เธอมีค่าเสมอไม่ว่าเมื่อไหร่",
"ขอให้เธออบอุ่นจากข้างใน",
"เธอคือคนที่ควรได้รับสิ่งดี ๆ",
"ขอให้เธอยิ้มกับตัวเองได้",
"เธอเก่งมากแล้วในวันนี้",
"ขอให้หัวใจเธอพักได้จริง ๆ",
"เธอคือความสบายใจของใครบางคน",
"ขอให้เธอมีวันที่นุ่มนวล",
"เธอทำให้หลายคนยิ้มได้",
"ขอให้เธอรู้สึกว่าตัวเองมีค่า",
"เธอไม่ต้องแบกทุกอย่างไว้คนเดียว",
"ขอให้วันนี้ใจเบาขึ้นนิดนึง",
"เธอเป็นคนสำคัญมากจริง ๆ",
"ขอให้เธอมีพลังใจเพิ่มขึ้น",
"เธอคู่ควรกับความรักดี ๆ",
"ขอให้เธอรู้สึกโอเคขึ้น",
"เธอคือความอบอุ่นเล็ก ๆ ของโลก",
"ขอให้เธอได้พักใจบ้างนะ",
"เธอทำได้ดีมากเสมอ"
]

// 🎵 เพลง (ใส่ ID ทีหลังได้)
const songs=[
const songs=[
{ title:"9นาฬิกา", id:"wNr2XRZ2XuE" },
{ title:"อาการรัก", id:"dVKWqrdnREA" },
{ title:"เพ้อเจ้อ", id:"X2RiPRRGCdc" },
{ title:"น้อมรับคำทำนาย", id:"MBvhqpc4Pgk" },
{ title:"ชอบไปหมด", id:"3JrrwtPrNh4" },
{ title:"รู้ยัง", id:"gXDGMZUsHYE" },
{ title:"เธอเหมือนเดือนกุมภา", id:"WeszpwtcSe0" },
{ title:"หลงเธอแล้ว", id:"VzW3seRDFEI" },
{ title:"มุมเผลอ", id:"Do0Gokj8LLU" },
{ title:"เพลงรัก", id:"OYPiXBIgvJ8" },
{ title:"เป็นได้ทุกอย่าง", id:"sPBjONugxj4" },
{ title:"แฟนฉัน", id:"dhz_W_tCdHA" },
{ title:"พี่ๆตัดแว่นให้หน่อย", id:"KWhIaytWsms" },
{ title:"Perfect", id:"PCDYbzbYP4w" },
{ title:"แฟนกัน 1 DAY", id:"RKaoat04UGg" },
{ title:"ฉันต้องคู่กับเธอ", id:"WSyx8vwDAvI" },
{ title:"Bloom", id:"Bc-hWqZxZ6I" },
{ title:"Valentine", id:"-rH6MOmaRX4" },
{ title:"จีบ", id:"lvXILr0sISQ" },
{ title:"ซ้อมมีแฟน", id:"WeGwwmFRo-E" },
{ title:"ใจหายอะ สงสัยอยู่ที่เธอ", id:"tok5fsvIiTw" },
{ title:"ชอบตัวเองตอนอยู่กับเธอ", id:"D-aCb9xsqTE" },
{ title:"โครตพิเศษ", id:"jhhPA9GHDg4" },
{ title:"ฤดูของเธอ", id:"_FmqS7J9qew" },
{ title:"อยากโดนเป็นเจ้าของ", id:"YMTLTzgDYx0" },
{ title:"ตกหลุมรักซ้ำๆ", id:"Z_uwmp1_fCA" },
{ title:"รักเธอไปทุกวัน", id:"re1hIVppuc0" },
{ title:"แฟนผมน่ารัก", id:"jrgpLYx69ZE" },
{ title:"เพิ่งรู้", id:"JBmaBKjRNs0" },
{ title:"Koiiro — mosawo", id:"FRRA1X_I5IE" }
]

// 🔤 ตรวจชื่อ
function validName(name){
return /^[A-Za-zก-๙\s]+$/.test(name)
}

function start(){

const name=document.getElementById("nameInput").value

if(!validName(name)){
alert("ใช้ได้เฉพาะภาษาไทยหรืออังกฤษ")
return
}

// random
const flower=flowers[Math.floor(Math.random()*flowers.length)]
const msg=messages[Math.floor(Math.random()*messages.length)]
const song=songs[Math.floor(Math.random()*songs.length)]

// show
document.getElementById("result").classList.remove("hidden")
document.getElementById("flowerImg").src=flower.img
document.getElementById("flowerName").innerText=flower.name
document.getElementById("flowerMeaning").innerText=flower.meaning
document.getElementById("message").innerText=msg
document.getElementById("songTitle").innerText="🎵 "+song.title
document.getElementById("playerFrame").src=
`https://www.youtube.com/embed/${song.id}?autoplay=1`

// count
count++
localStorage.setItem("count",count)
document.getElementById("countText").innerText=
`🌷 วันนี้มีคนรับดอกไม้แล้ว ${count} คน`

// 🔹 เปลี่ยนพื้นหลังตอนกด
const newBg = backgrounds[Math.floor(Math.random()*backgrounds.length)]
document.body.style.backgroundImage = `url(bg/${newBg})`

// log
console.log({
name,
flower:flower.name,
message:msg,
song:song.title,
time:new Date()
})
}
