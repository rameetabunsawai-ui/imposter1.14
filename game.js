// game.js — regular script, Firebase loaded via CDN script tags in HTML

// ===== WORD LIST =====
const WORDS = [
  'สุนัข','แมว','หมู','ไก่','วัว','ควาย','แกะ','แพะ','ม้า','ลา',
  'ช้าง','เสือ','สิงโต','หมี','ลิง','กระต่าย','หนู','กระรอก','เม่น','อีเห็น',
  'จิ้งจอก','หมาป่า','กวาง','เก้ง','กระทิง','ยีราฟ','ฮิปโปโปเตมัส','แรด','ม้าลาย','ลีเมอร์',
  'ชะมด','นาก','บีเวอร์','ตัวนิ่ม','กอริลลา','ชิมแปนซี','อุรังอุตัง','ลิงบาบูน',
  'เสือดาว','เสือชีตาห์','เสือพูม่า','แมวป่า','แมวดาว','กิ้งก่า','จิ้งเหลน',
  'นกแก้ว','นกกระจอก','นกพิราบ','นกเป็ด','ห่าน','ไก่งวง','นกนางนวล','นกอินทรี','นกเค้าแมว','นกฮูก',
  'นกกระเรียน','นกกระสา','นกกระเต็น','นกกาเหว่า','นกเขา','นกกา','นกไก่ฟ้า','นกยูง','นกกระทา',
  'นกฟลามิงโก','นกทูแคน','นกแร้ง','นกเพนกวิน','นกฮัมมิงเบิร์ด','นกมาคอว์',
  'ปลาทอง','ปลาดาบ','ปลาฉลาม','ปลาวาฬ','โลมา','ปลาหมึก','กุ้ง','ปู','หอย','แมงกะพรุน',
  'ปลาแซลมอน','ปลาทูน่า','ปลาคาร์พ','ปลาปักเป้า','ปลาสิงโต','ปลาเสือตอ','ปลาช่อน','ปลาดุก','ปลาตะเพียน',
  'ปลาหมอ','ปลากะพง','ปลาเก๋า','ปลากระเบน','ปลาไหล',
  'ปูม้า','ปูทะเล','กุ้งมังกร','กุ้งก้ามกราม','หอยนางรม','หอยแมลงภู่','หอยเชลล์','ปลาหมึกยักษ์','วาฬสีน้ำเงิน',
  'แมวน้ำ','สิงโตทะเล','เต่าทะเล','จระเข้','งูเหลือม','งูเห่า','งูจงอาง','กบ','คางคก','เต่า','ตะพาบ',
  'ผีเสื้อ','มด','ผึ้ง','แตน','แมลงวัน','ยุง','จักจั่น','แมลงทับ','หิ่งห้อย','ตั๊กแตน',
  'ด้วง','แมลงสาบ','ตะขาบ','แมงมุม','แมงป่อง','ปลวก','แมลงปอ','ต่อ',
  'กล้วย','มะม่วง','มะพร้าว','ทุเรียน','สับปะรด','แตงโม','มังคุด','ลำไย','ลิ้นจี่','เงาะ',
  'มะนาว','ส้ม','แอปเปิล','องุ่น','สตรอว์เบอร์รี่','บลูเบอร์รี่','เชอร์รี่','พีช','กีวี',
  'กะหล่ำปลี','แครอต','มันฝรั่ง','มะเขือเทศ','แตงกวา','ฟักทอง','ถั่วฝักยาว','บรอกโคลี','ผักบุ้ง','กะเพรา',
  'โหระพา','ตะไคร้','ขิง','ข่า','พริก','กระเทียม','หอมใหญ่','หอมแดง','ต้นไผ่','ต้นสน',
  'กุหลาบ','บัว','ดาวเรือง','มะลิ','ลีลาวดี','ชบา','เฟื่องฟ้า','ออร์คิด','ทานตะวัน','แคคตัส',
  'ข้าวผัด','ผัดไทย','ต้มยำ','แกงเขียวหวาน','ส้มตำ','ลาบ','ก๋วยเตี๋ยว','ข้าวมันไก่','ข้าวหมูแดง','ข้าวสวย',
  'ขนมปัง','เค้ก','คุกกี้','ไอศกรีม','โดนัท','มาการอง','ช็อกโกแลต','ลูกอม','ป๊อปคอร์น','เฟรนช์ฟรายส์',
  'พิซซ่า','เบอร์เกอร์','ฮอทด็อก','แซนด์วิช','ซูชิ','ราเมน','พาสต้า','สปาเก็ตตี้','ข้าวห่อสาหร่าย',
  'น้ำส้ม','น้ำมะนาว','ชา','กาแฟ','นม','น้ำอัดลม','น้ำผลไม้','สมูทตี้','ชานมไข่มุก','โกโก้',
  'โซฟา','เตียง','หมอน','ผ้าห่ม','โต๊ะ','เก้าอี้','ตู้','ชั้นหนังสือ','กระจก','พรม',
  'ไม้กวาด','ไม้ถูพื้น','ถังขยะ','ตะกร้า','กล่อง','ขวด','ถ้วย','จาน','ช้อน','ส้อม',
  'มีด','เขียง','กระทะ','หม้อ','ที่เปิดกระป๋อง','ที่ตักข้าว','ตะหลิว','ที่กรองชา',
  'ผ้าขนหนู','แปรงสีฟัน','ยาสีฟัน','สบู่','แชมพู','ครีมนวดผม','โลชั่น','หวี','กรรไกรตัดผม',
  'โทรศัพท์','คอมพิวเตอร์','แล็ปท็อป','แท็บเล็ต','หูฟัง','ลำโพง','เมาส์','คีย์บอร์ด','จอมอนิเตอร์','เครื่องพิมพ์',
  'กล้อง','กล้องวิดีโอ','โทรทัศน์','รีโมท','แอร์','พัดลม','ตู้เย็น','เครื่องซักผ้า','เตาไมโครเวฟ',
  'เตาอบ','หม้อหุงข้าว','เครื่องปั่น','เครื่องชงกาแฟ','วิทยุ','นาฬิกาปลุก',
  'รถยนต์','รถบัส','รถบรรทุก','รถไฟ','รถไฟฟ้า','รถไฟใต้ดิน','เครื่องบิน','เฮลิคอปเตอร์','เรือ','เรือดำน้ำ',
  'จักรยาน','มอเตอร์ไซค์','สกูตเตอร์','รถแทรกเตอร์','รถพยาบาล','รถดับเพลิง','รถตำรวจ','รถแท็กซี่','รถตุ๊กตุ๊ก',
  'เรือใบ','เรือยนต์','เรือพาย','กระสวยอวกาศ','จรวด','ยานอวกาศ','โดรน','บอลลูน',
  'โรงเรียน','มหาวิทยาลัย','โรงพยาบาล','ตลาด','ห้างสรรพสินค้า','ร้านอาหาร','คาเฟ่','สวนสาธารณะ','ชายหาด','ภูเขา',
  'วัด','โบสถ์','มัสยิด','สนามบิน','สถานีรถไฟ','สถานีตำรวจ','ไปรษณีย์','ธนาคาร','ห้องสมุด','พิพิธภัณฑ์',
  'สวนสัตว์','สวนน้ำ','สนามฟุตบอล','สระว่ายน้ำ','โรงหนัง','โรงละคร','สนามกีฬา',
  'ป่า','ทุ่งนา','เกาะ','น้ำตก','ถ้ำ','หน้าผา','ทะเลทราย','ทุ่งหญ้า',
  'ปากกา','ดินสอ','ยางลบ','ไม้บรรทัด','กรรไกร','เทป','กาว','สมุด','หนังสือ','แฟ้ม',
  'ค้อน','ตะปู','ไขควง','ประแจ','คีม','เลื่อย','สว่าน','ตลับเมตร','พลั่ว',
  'ถังน้ำ','สายยาง','บัวรดน้ำ','จอบ','เสียม','มีดพร้า','รถเข็น','บันได',
  'กระเป๋าเป้','กระเป๋าสะพาย','กระเป๋าเงิน','กระเป๋าเดินทาง','ร่ม','หมวก','ถุงเท้า','รองเท้า','เข็มขัด','แว่นตา',
  'ฟุตบอล','บาสเกตบอล','วอลเลย์บอล','เทนนิส','แบดมินตัน','ปิงปอง','กอล์ฟ','ว่ายน้ำ',
  'กีตาร์','เปียโน','กลอง','ไวโอลิน','ขลุ่ย','แซกโซโฟน','ทรัมเป็ต','ฮาร์ป','อูคูเลเล่',
  'หมากรุก','หมากฮอส','ไพ่','ลูกเต๋า','จิ๊กซอว์','เลโก้','ตุ๊กตา','ของเล่น','โยโย่','ว่าว',
  'ดวงอาทิตย์','ดวงจันทร์','ดาว','เมฆ','ฝน','ฟ้าร้อง','หิมะ','น้ำแข็ง',
  'ทะเลสาบ','แม่น้ำ','โอเอซิส','ธารน้ำแข็ง','ปะการัง','ป่าชายเลน','ป่าดงดิบ','ทุ่งดอกไม้',
  'เสื้อยืด','เสื้อเชิ้ต','เสื้อแจ็กเก็ต','เสื้อโค้ท','เสื้อกันหนาว','กางเกงยีนส์','กางเกงขาสั้น','กระโปรง','ชุดราตรี',
  'ชุดกีฬา','ชุดนักเรียน','ชุดพยาบาล','ชุดทหาร','ชุดนักบิน','ผ้าพันคอ','ถุงมือ',
  'หมอ','พยาบาล','ครู','ตำรวจ','ทหาร','ดับเพลิง','นักบิน','วิศวกร','สถาปนิก','นักวิทยาศาสตร์',
  'นักดนตรี','นักร้อง','นักแสดง','นักกีฬา','เชฟ','พ่อครัว','ช่างภาพ','ช่างไฟ','ช่างประปา',
  'กล้องโทรทรรศน์','กล้องจุลทรรศน์','เทอร์โมมิเตอร์','แม่เหล็ก','หลอดไฟ','แบตเตอรี่','สายไฟ','ปลั๊กไฟ','สวิตช์',
  'ลูกโลก','แผนที่','เข็มทิศ','กล้องส่องทางไกล','นาฬิกา','ปฏิทิน','เครื่องคิดเลข','ไม้ขีดไฟ','เทียน','โคมไฟ',
  'หนังสือพิมพ์','นิตยสาร','จดหมาย','แสตมป์','ซอง','กล่องพัสดุ','ถุงพลาสติก','กล่องกระดาษ','ถัง',
  'อิกัวน่า','มังกรโกโมโด','กะปอม','แย้','ซาลาแมนเดอร์','งูหลาม','ตะกวด','กบต้นไม้',
  'เพนกวิน','โคอาลา','จิงโจ้','วอมแบต','ตัวกินมด','ออตเตอร์','แรคคูน','สกั๊งค์',
  'คาปิบารา','เทเปียร์','ลามะ','อัลปากา','บัฟฟาโล','ฉลามวาฬ','ฉลามขาว','ฉลามหัวค้อน','ปลากระโทงดาบ','ปลาบึก',
  'ม้าน้ำ','แมงดาทะเล','ปลาดาว','เม่นทะเล','ปลาการ์ตูน','ปลาผีเสื้อ',
  'ดอกลิลลี่','ดอกทิวลิป','ดอกลาเวนเดอร์','ดอกไอริส','ดอกเดซี่','ดอกพีโอนี','ดอกแมกโนเลีย',
  'ดอกซากุระ','ดอกจามจุรี','ดอกราชพฤกษ์','ดอกอัญชัน','ดอกกระดังงา','ดอกพุทธรักษา','ดอกบานชื่น',
  'ข้าวต้ม','โจ๊ก','ข้าวเหนียว','ข้าวเหนียวมะม่วง','ขนมครก','ทองหยิบ','ฝอยทอง','ขนมชั้น','วุ้น',
  'แกงมัสมั่น','แกงพะแนง','แกงส้ม','ต้มข่าไก่','ยำวุ้นเส้น','ผัดซีอิ๊ว','ราดหน้า','หอยทอด','ปูผัดผงกะหรี่',
  'สุกี้','หมูกระทะ','ชาบู','บาร์บีคิว','ยำทะเล','เทมปุระ','กระเพาะปลา','ขนมจีน','บะหมี่','มาม่า',
  'โรตี','แพนเค้ก','วาฟเฟิล','เบเกิล','ครัวซองต์','มัฟฟิน','สโคน','ทาร์ต',
  'พุดดิ้ง','ครีมบรูเล','มูส','เชสเค้ก','ทิรามิสุ',
  'กระเป๋าถือ','กระเป๋าคลัทช์','กระเป๋าโท้ต','ฟองน้ำอาบน้ำ','น้ำหอม','ลิปสติก',
  'มาสคาร่า','แป้งพัฟ','บลัชออน','ไดร์เป่าผม','เครื่องหนีบผม','มีดโกน',
  'ถุงมือมวย','ไม้เทนนิส','ไม้แบดมินตัน','ลูกแบดมินตัน','ลูกเทนนิส','ลูกกอล์ฟ','ไม้กอล์ฟ',
  'แว่นว่ายน้ำ','หมวกว่ายน้ำ','บอร์ดเซิร์ฟ','สโนว์บอร์ด','สกี','บาร์เบล','ดัมเบล','เสื่อโยคะ','กระโดดเชือก',
  'สะพาน','อุโมงค์','เขื่อน','หอคอย','ประภาคาร','โรงงาน','โกดัง','ศาลา','กำแพง','รั้ว',
  'มงกุฎ','คทา','ดาบ','โล่','หอก','ธนู','ลูกศร','กรง','โซ่','กุญแจ','แม่กุญแจ','ตู้เซฟ','นาฬิกาทราย','ฆ้อง',
  'ดาวอังคาร','ดาวพุธ','ดาวศุกร์','ดาวพฤหัส','ดาวเสาร์','ดาวยูเรนัส','ดาวเนปจูน','ดาวหาง','อุกกาบาต',
  'กาแล็กซี','ทางช้างเผือก','หลุมดำ','เนบิวลา','สถานีอวกาศ','ดาวเทียม',
  'ม่านบังตา','ผ้าม่าน','มู่ลี่','พัด','พัดจีน','กรอบรูป','แจกัน','ตุ๊กตาหมี',
  'ลูกโป่ง','เทปกาว','หนังยาง','คลิปหนีบกระดาษ','เข็มหมุด','เข็มเย็บผ้า','ด้าย','กระดุม','ซิป',
  'หมีแพนด้า','หมีขั้วโลก','หมีกริซลี่','กระต่ายหิมะ',
  'นกอีมู','นกกีวี','นกแร้งคอนดอร์','นกเงือก','นกกาบบัว','นกฟินช์','นกแคนารี',
  'โซฟาหนัง','เก้าอี้โยก','เก้าอี้นวด','เปลญวน','ที่นอน','ฟูก','โต๊ะกินข้าว','โต๊ะกาแฟ',
  'ตู้เสื้อผ้า','ตู้รองเท้า','ชั้นวาง','โต๊ะทำงาน','กระจกยาว','ฉากกั้นห้อง',
  'สว่านไฟฟ้า','เลื่อยไฟฟ้า','กระดาษทราย','สีทาบ้าน','แปรงทาสี','กาวร้อน',
  'เครื่องวัดความดัน','เครื่องวัดไข้','หูฟังแพทย์','เข็มฉีดยา','น้ำเกลือ','พลาสเตอร์',
  'ผ้าพันแผล','ยาทาแผล','แอลกอฮอล์','สำลี','หน้ากากอนามัย','ถุงมือแพทย์','รถเข็นผู้ป่วย','ไม้ค้ำยัน',
  'กระดานดำ','ชอล์ก','โปรเจกเตอร์','สมุดรายงาน','แผนที่โลก','ปากกาเน้นข้อความ','ปากกาไวท์บอร์ด','กระดานไวท์บอร์ด',
  'พู่กัน','สีน้ำ','สีอะคริลิก','สีน้ำมัน','ผ้าใบ','ดินน้ำมัน','ดินปั้น','กระดาษโอริกามิ',
  'เข็มถัก','ไม้ถัก','กี่ทอผ้า','เครื่องเย็บผ้า','จักรเย็บผ้า',
  'เราเตอร์','โมเด็ม','สายแลน','ฮาร์ดดิสก์','แฟลชไดร์ฟ','การ์ดหน่วยความจำ','เว็บแคม','ไมโครโฟน','สแกนเนอร์',
  'จอยสติ๊ก','จอยแพด','คอนโซล','สมาร์ทวอทช์','เมาส์แพด',
  'เต็นท์','ถุงนอน','เป้สะพายหลัง','ไฟฉายหัว','เชือก','เบ็ดตกปลา','อวนจับปลา','เรือคายัค','แพยาง',
  'สนอร์เกิล','บอร์ดพาย','สไลเดอร์น้ำ','กระดานโต้คลื่น',
  'ต้นคริสต์มาส','ของขวัญ','ริบบิ้น','โบว์','ลูกโป่งปาร์ตี้','เค้กวันเกิด','เทียนวันเกิด','หน้ากาก',
  'โคมลอย','พลุ','ดอกไม้ไฟ','พวงมาลัย','ช่อดอกไม้','ดอกไม้บูชา',
  'ชุดโยคะ','ชุดว่ายน้ำ','ผ้าซิ่น','ผ้าขาวม้า','โสร่ง','สไบ','เสื้อฮาวาย',
  'แหวน','สร้อยคอ','กำไล','ต่างหู','เข็มกลัด','จี้','ทองคำ','เงิน','เพชร','ทับทิม',
  'ไข่มุก','มรกต','แซฟไฟร์','โอปอล','อเมทิสต์','การ์เนต','เทอร์ควอยส์',
  'กระบอกน้ำ','กระติกน้ำ','กล่องข้าว','ตะเกียบ','ถ้วยกาแฟ','แก้วน้ำ','โถน้ำ','กาน้ำชา',
  'แมงปอ','กิ้งกือ','ปลิง','ไส้เดือน','แมงมุมทารันทูลา',
  'ข้าวหน้าเป็ด','หมูทอดกระเทียม','ไก่ทอดน้ำปลา','กุ้งผัดพริกเกลือ','ปลาทอด','ปูนึ่ง',
  'ต้มยำกุ้ง','ต้มยำปลา','แกงจืด','ผัดกะเพราหมู','ผัดกะเพราไก่','ข้าวคลุกกะปิ','ข้าวไข่เจียว',
  'กระดาษฟอยล์','กล่องนม','ถุงชา','ซองกาแฟ','แก้วกาแฟกระดาษ','หลอดดูด',
  'กระดาษทราย','เครื่องวัดความดัน','เครื่องกรองน้ำ','หม้อดินเผา','กระโปรงบาน','ชุดกิโมโน'
];

// ===== STATE =====
let myName = '', myId = '', roomCode = '', isHost = false;
let roomRef = null, roomListener = null;
let myRole = '', myWord = '';
let hasConfirmedRole = false, allRolesConfirmed = false;
let myVote = '', mySkipVote = null;
let timerInterval = null, timerSeconds = 30;
let pendingListeners = [];
let countdownInterval = null;
let badgeVisible = true;
let skipTimerInterval = null;
let skipVoteResolved = false;
let resultShown = false;

// ===== FIREBASE REFS (set after firebase loads) =====
let db;
function initFirebase() {
  const app = firebase.initializeApp({
    apiKey: "AIzaSyD6hQyccpE3zWFIAJqb0CNjCQDphSSkhLQ",
    authDomain: "imposter-game-a52fe.firebaseapp.com",
    databaseURL: "https://imposter-game-a52fe-default-rtdb.firebaseio.com",
    projectId: "imposter-game-a52fe",
    storageBucket: "imposter-game-a52fe.firebasestorage.app",
    messagingSenderId: "780526330553",
    appId: "1:780526330553:web:c8deff5771d5b117a13168"
  });
  db = firebase.database();
  console.log('Firebase ready');
}

// Firebase compat helpers
function dbRef(path)            { return db.ref(path); }
function dbSet(path, val)       { return db.ref(path).set(val); }
function dbGet(path)            { return db.ref(path).get(); }
function dbUpdate(path, val)    { return db.ref(path).update(val); }
function dbRemove(path)         { return db.ref(path).remove(); }
function dbPush(path, val)      { return db.ref(path).push(val); }
function dbOn(path, cb)         { const r = db.ref(path); r.on('value', cb); return {r, cb}; }
function dbOff(listener)        { if(listener) listener.r.off('value', listener.cb); }

// ===== HELPERS =====
const $ = id => document.getElementById(id);
const generateId = () => Math.random().toString(36).substr(2, 9);
const generateRoomCode = () => Math.floor(100000 + Math.random() * 900000).toString();
const getRandom = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}
function showToast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}
function spawnConfetti() {
  const el = document.createElement('div'); el.className = 'confetti'; document.body.appendChild(el);
  const colors = ['#3b82f6','#93c5fd','#818cf8','#6ee7b7','#f9a8d4','#fde68a','#fb923c'];
  for(let i=0;i<70;i++){
    const p=document.createElement('div'); p.className='confetti-piece';
    p.style.cssText=`left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;border-radius:${Math.random()>.5?'50%':'3px'};animation-duration:${1.5+Math.random()*2}s;animation-delay:${Math.random()*.8}s;`;
    el.appendChild(p);
  }
  setTimeout(()=>el.remove(),4000);
}

// ===== ROLE BADGE =====
function showRoleBadge() {
  let badge = $('rolePersistBadge');
  if(!badge){
    badge=document.createElement('div'); badge.id='rolePersistBadge';
    badge.style.cssText='position:fixed;top:12px;left:12px;z-index:100;background:rgba(255,255,255,0.92);border:2px solid var(--blue-light);border-radius:16px;padding:8px 14px;box-shadow:var(--shadow-sm);cursor:pointer;max-width:160px;backdrop-filter:blur(8px);transition:all 0.3s;font-family:\'Nunito\',sans-serif;';
    badge.onclick=toggleRoleBadge; document.body.appendChild(badge);
  }
  updateRoleBadgeContent(true);
}
function updateRoleBadgeContent(visible) {
  const badge=$('rolePersistBadge'); if(!badge) return;
  if(visible){
    const isImp=myRole==='imposter';
    badge.innerHTML=`<div style="font-size:0.6rem;color:var(--text-dim);font-weight:800;letter-spacing:2px;margin-bottom:2px;">บทบาทของฉัน</div><div style="font-weight:900;font-size:0.9rem;color:${isImp?'#dc2626':'#059669'};">${isImp?'🔪 IMPOSTER':'✅ ทีม'}</div><div style="font-weight:800;font-size:0.85rem;color:var(--blue-dark);margin-top:2px;">${isImp?'???':myWord}</div><div style="font-size:0.6rem;color:var(--text-dim);margin-top:4px;">👆 แตะเพื่อซ่อน</div>`;
    badgeVisible=true;
  } else {
    badge.innerHTML='<div style="font-size:0.75rem;font-weight:800;color:var(--text-dim);">🎭 แตะเพื่อดูบทบาท</div>';
    badgeVisible=false;
  }
}
function toggleRoleBadge(){ updateRoleBadgeContent(!badgeVisible); }
function hideRoleBadge(){ const b=$('rolePersistBadge'); if(b) b.remove(); }

// ===== COUNTDOWN RING =====
const CIRC = 2 * Math.PI * 36;
function updateCountdownRing(val,max){
  const el=$('countdownNum'); if(el) el.textContent=val;
  const p=$('cdProgress'); if(p) p.style.strokeDashoffset=CIRC*(1-val/max);
}

// ===== SCREEN 1: NAME =====
window.submitName = function() {
  const name=$('nameInput').value.trim();
  if(!name){ showToast('กรุณาใส่ชื่อก่อนนะ 😊'); return; }
  myName=name; myId=generateId();
  $('lobbyCreate').style.display='block';
  showScreen('lobbyScreen');
};

// ===== SCREEN 2: CREATE/JOIN =====
window.createRoom = async function() {
  roomCode=generateRoomCode(); isHost=true;
  const maxP=parseInt($('maxPlayersSelect').value);
  const rounds=parseInt($('roundsSelect').value);
  const gameMode = document.getElementById('gameModeSelect')?.value || 'word';
  await dbSet('rooms/'+roomCode, { host:myId, maxPlayers:maxP, totalRounds:rounds, gameMode, status:'waiting',
    players:{ [myId]:{ name:myName, id:myId } }, createdAt:Date.now() });
  enterRoom(roomCode, maxP);
};

window.joinRoom = async function() {
  const code=$('roomCodeInput').value.trim();
  if(code.length!==6){ showToast('รหัสห้องต้อง 6 หลักนะ!'); return; }
  const snap=await dbGet('rooms/'+code);
  if(!snap.exists()){ showToast('ไม่พบห้องนี้ 😢'); return; }
  const data=snap.val();
  if(data.status!=='waiting'){ showToast('เกมเริ่มไปแล้ว!'); return; }
  const players=data.players||{};
  if(Object.keys(players).length>=data.maxPlayers){ showToast('ห้องเต็มแล้ว!'); return; }
  if(Object.values(players).map(p=>p.name).includes(myName)){ showToast('ชื่อนี้มีแล้วในห้อง!'); return; }
  roomCode=code; isHost=false;
  await dbUpdate('rooms/'+roomCode+'/players', { [myId]:{ name:myName, id:myId } });
  enterRoom(roomCode, data.maxPlayers);
};

// ===== ENTER ROOM =====
let roomDbListener = null;
function enterRoom(code, maxP) {
  roomCode=code;
  $('displayRoomCode').textContent=code;
  $('maxPlayersDisplay').textContent=maxP;
  hideRoleBadge();
  if(roomDbListener) dbOff(roomDbListener);
  roomDbListener = dbOn('rooms/'+roomCode, snap=>{
    if(!snap.exists()){ showToast('ห้องถูกลบแล้ว'); showScreen('lobbyScreen'); return; }
    const data=snap.val(); const players=data.players||{}; const count=Object.keys(players).length;
    $('playerCountDisplay').textContent=count;
    $('maxPlayersDisplay').textContent=data.maxPlayers;
    const ri=$('roomRoundsInfo'); if(ri) ri.textContent=`${data.gameMode==='draw'?'🎨 วาดรูป':'💬 คำใบ้'} | ${data.totalRounds||4} รอบ`;
    const list=$('roomPlayersList'); list.innerHTML='';
    Object.values(players).forEach(p=>{
      const chip=document.createElement('div'); chip.className='player-chip';
      chip.innerHTML=`<span class="dot"></span>${p.name}${p.id===data.host?' 👑':''}`;
      list.appendChild(chip);
    });
    const fb=$('forceBackBtn'); if(fb) fb.style.display=isHost?'block':'none';
    const startBtn=$('startBtn');
    if(isHost&&count>=3){ startBtn.disabled=false; $('waitingInfo').textContent='✨ พร้อมเริ่มได้แล้ว!'; }
    else { startBtn.disabled=true; $('waitingInfo').innerHTML=count<3?`รอผู้เล่นอีก ${3-count} คน<span class="waiting-dots"></span>`:`รอผู้เล่นเพิ่มเติม<span class="waiting-dots"></span>`; }
    if(data.status==='role_reveal'&&data.gameData){
      dbOff(roomDbListener); roomDbListener=null; initGameData(data.gameData);
    }
    if(data.status==='draw_role_reveal'&&data.gameData){
      dbOff(roomDbListener); roomDbListener=null; initDrawRoleReveal(data.gameData);
    }
  });
  showScreen('roomScreen');
}

window.copyCode = function(){ navigator.clipboard.writeText(roomCode).then(()=>showToast('📋 คัดลอกรหัสแล้ว!')); };

window.leaveRoom = async function() {
  if(roomDbListener) dbOff(roomDbListener);
  await dbRemove('rooms/'+roomCode+'/players/'+myId);
  if(isHost) await dbRemove('rooms/'+roomCode);
  roomCode=''; isHost=false; roomDbListener=null; showScreen('lobbyScreen');
};

window.forceBackToLobby = async function() {
  if(!isHost) return;
  pendingListeners.forEach(l=>dbOff(l)); pendingListeners=[];
  clearInterval(timerInterval); clearInterval(countdownInterval); clearInterval(skipTimerInterval);
  hasConfirmedRole=false; allRolesConfirmed=false; resultShown=false;
  myRole=''; myWord=''; myVote=''; mySkipVote=null; hideRoleBadge();
  if(typeof drawMode!=='undefined'){drawMode=false;allStrokes=[];currentDrawGameData=null;}
  await dbRemove('rooms/'+roomCode+'/chat');
  await dbRemove('rooms/'+roomCode+'/drawData');
  await dbRemove('rooms/'+roomCode+'/gameData');
  await dbRemove('rooms/'+roomCode+'/skipVotes');
  await dbUpdate('rooms/'+roomCode, { status:'waiting' });
  const snap=await dbGet('rooms/'+roomCode);
  if(!snap.exists()){ showScreen('lobbyScreen'); return; }
  enterRoom(roomCode, snap.val().maxPlayers);
};

// ===== INIT DRAW ROLE REVEAL =====
function initDrawRoleReveal(gd) {
  const roleData = gd.roles[myId]; myRole=roleData.role; myWord=gd.word;
  $('rolePlayerName').textContent = '🎨 '+myName;
  if(myRole==='imposter'){
    $('roleBadge').textContent='🔪 IMPOSTER'; $('roleBadge').className='role-badge imposter';
    $('roleWord').textContent='???'; $('roleHint').textContent='คุณไม่รู้คำ! ดูรูปที่คนอื่นวาดแล้วแกล้งทำเป็นรู้';
  } else {
    $('roleBadge').textContent='🎨 วาดรูปนี้'; $('roleBadge').className='role-badge word';
    $('roleWord').textContent=myWord; $('roleHint').textContent='วาดรูปนี้ทีละคน คนละ 10 วินาที ไม่ต้องพูด!';
  }
  showScreen('roleScreen');

  // Listen for draw_turn phase — works for ALL players including host
  const gdListener = dbOn('rooms/'+roomCode+'/gameData', snap2 => {
    if(!snap2.exists()) return;
    const g = snap2.val();
    if(g.phase==='draw_turn') {
      dbOff(gdListener);
      startDrawMode(g);
    }
  });
  pendingListeners.push(gdListener);

  // Countdown 5s then mark confirmed; host triggers when all done
  let secs=5;
  const cdp=$('cdProgress');
  if(cdp){ cdp.style.strokeDasharray=CIRC; cdp.style.strokeDashoffset=0; }
  updateCountdownRing(secs,5);
  clearInterval(countdownInterval);
  countdownInterval=setInterval(async()=>{
    secs--; updateCountdownRing(secs,5);
    if(secs<=0){
      clearInterval(countdownInterval);
      if(!hasConfirmedRole){
        hasConfirmedRole=true;
        // Write confirmed flag
        await dbUpdate('rooms/'+roomCode+'/gameData/confirmedRoles',{[myId]:true});
      }
      // Everyone checks: if all confirmed, host starts the game
      // Poll briefly to handle race condition
      if(isHost){
        // Small delay to let Firebase settle
        setTimeout(async()=>{
          const snap2=await dbGet('rooms/'+roomCode+'/gameData');
          const gd2=snap2.val();
          const total=Object.keys(gd2.roles).length;
          const confirmed=Object.keys(gd2.confirmedRoles||{}).length;
          if(confirmed>=total && gd2.phase==='draw_role_reveal'){
            await dbUpdate('rooms/'+roomCode+'/gameData',{phase:'draw_turn',currentTurnIndex:0,currentRound:1});
            await dbUpdate('rooms/'+roomCode,{status:'drawing'});
          }
        },300);
      }
    }
  },1000);

  // Host also listens for confirmedRoles changes to trigger start
  if(isHost){
    const crListener = dbOn('rooms/'+roomCode+'/gameData/confirmedRoles', async snap2=>{
      if(!snap2.exists()) return;
      const confirmed=Object.keys(snap2.val()||{}).length;
      const total=Object.keys(gd.roles).length;
      if(confirmed>=total){
        dbOff(crListener);
        const snap3=await dbGet('rooms/'+roomCode+'/gameData');
        const gd3=snap3.val();
        if(gd3.phase==='draw_role_reveal'){
          await dbUpdate('rooms/'+roomCode+'/gameData',{phase:'draw_turn',currentTurnIndex:0,currentRound:1});
          await dbUpdate('rooms/'+roomCode,{status:'drawing'});
        }
      }
    });
    pendingListeners.push(crListener);
  }
}

// ===== START GAME =====
window.startGame = async function() {
  const snap=await dbGet('rooms/'+roomCode); const data=snap.val();
  if(data.gameMode==='draw'){ await window.startDrawGame(); return; }
  const players=Object.values(data.players||{});
  if(players.length<3){ showToast('ต้องมีอย่างน้อย 3 คน!'); return; }
  const word=getRandom(WORDS), shuffled=shuffle(players), impIdx=Math.floor(Math.random()*shuffled.length);
  const roles={};
  shuffled.forEach((p,i)=>{ roles[p.id]={ name:p.name, id:p.id, role:i===impIdx?'imposter':'word', order:i+1 }; });
  await dbUpdate('rooms/'+roomCode, { status:'role_reveal',
    gameData:{ word, roles, playerOrder:shuffled.map(p=>p.id),
      currentTurnIndex:0, currentRound:1, totalRounds:data.totalRounds||4,
      phase:'role_reveal', confirmedRoles:{}, votes:{} } });
};

// ===== INIT GAME DATA =====
function initGameData(gd) {
  const roleData=gd.roles[myId]; myRole=roleData.role; myWord=gd.word;
  $('rolePlayerName').textContent='👤 '+myName;
  if(myRole==='imposter'){
    $('roleBadge').textContent='🔪 IMPOSTER'; $('roleBadge').className='role-badge imposter';
    $('roleWord').textContent='???'; $('roleHint').textContent='คุณไม่รู้คำ! สังเกตคำใบ้จากคนอื่นแล้วแกล้งทำเป็นรู้';
  } else {
    $('roleBadge').textContent='✅ ทีม'; $('roleBadge').className='role-badge word';
    $('roleWord').textContent=myWord; $('roleHint').textContent='จำคำนี้ไว้! ใบ้โดยไม่พูดคำนี้ตรงๆ';
  }
  showScreen('roleScreen'); listenForGameUpdates(); startRoleCountdown();
}

// ===== ROLE COUNTDOWN =====
function startRoleCountdown() {
  let secs=5; const cdp=$('cdProgress');
  if(cdp){ cdp.style.strokeDasharray=CIRC; cdp.style.strokeDashoffset=0; }
  updateCountdownRing(secs,5); clearInterval(countdownInterval);
  countdownInterval=setInterval(async()=>{
    secs--; updateCountdownRing(secs,5);
    if(secs<=0){
      clearInterval(countdownInterval);
      if(!hasConfirmedRole){
        hasConfirmedRole=true;
        await dbUpdate('rooms/'+roomCode+'/gameData/confirmedRoles',{[myId]:true});
        const snap=await dbGet('rooms/'+roomCode); const gd=snap.val().gameData;
        if(Object.keys(gd.confirmedRoles||{}).length>=Object.keys(gd.roles).length&&isHost)
          await dbUpdate('rooms/'+roomCode+'/gameData',{phase:'chat',currentTurnIndex:0,currentRound:1});
      }
    }
  },1000);
}

// ===== LISTEN GAME UPDATES =====
function listenForGameUpdates() {
  const listener=dbOn('rooms/'+roomCode+'/gameData', async snap=>{
    if(!snap.exists()) return; const gd=snap.val();
    if(gd.phase==='chat'&&!allRolesConfirmed){
      allRolesConfirmed=true; dbOff(listener); startChatPhase(gd);
    } else if(gd.phase==='role_reveal'&&isHost&&gd.confirmedRoles){
      if(Object.keys(gd.confirmedRoles||{}).length>=Object.keys(gd.roles).length)
        await dbUpdate('rooms/'+roomCode+'/gameData',{phase:'chat',currentTurnIndex:0,currentRound:1});
    } else if(gd.phase==='skip_vote'){ dbOff(listener); startSkipVotePhase(gd); }
    else if(gd.phase==='vote'){ dbOff(listener); startVotePhase(gd); }
    else if(gd.phase==='result'){ dbOff(listener); showResult(gd); }
  });
  pendingListeners.push(listener);
}

// ===== CHAT PHASE =====
function startChatPhase(gd) {
  showScreen('gameScreen'); showRoleBadge();
  $('chatBox').innerHTML='';
  addSystemMsg(`🎮 เกมเริ่มแล้ว! ${gd.totalRounds} รอบ แต่ละคนผลัดกันใบ้คำ 30 วินาที`);
  listenToChat(); listenToTurnChanges();
}
function listenToChat() {
  const listener=dbOn('rooms/'+roomCode+'/chat', snap=>{
    if(!snap.exists()) return;
    const box=$('chatBox'); box.innerHTML='';
    Object.values(snap.val()).sort((a,b)=>a.ts-b.ts).forEach(m=>{
      if(m.system){ addSystemMsg(m.text); return; }
      const div=document.createElement('div'); div.className='chat-msg';
      div.innerHTML=`<div class="sender">${m.sender}</div><div class="bubble">${m.text}</div>`;
      box.appendChild(div);
    }); box.scrollTop=box.scrollHeight;
  });
  pendingListeners.push(listener);
}
function listenToTurnChanges() {
  const listener=dbOn('rooms/'+roomCode+'/gameData', snap=>{
    if(!snap.exists()) return; const gd=snap.val();
    if(gd.phase==='skip_vote'){           dbOff(listener); startSkipVotePhase(gd); return; }
    if(gd.phase==='vote'){                dbOff(listener); startVotePhase(gd); return; }
    if(gd.phase==='result'){              dbOff(listener); showResult(gd); return; }
    if(gd.phase==='pausing_before_vote'){ lockInputForVote(); return; }
    if(gd.phase!=='chat')                 return;
    updateTurnUI(gd);
  });
  pendingListeners.push(listener);
}

function updateTurnUI(gd) {
  const idx=gd.currentTurnIndex, order=gd.playerOrder, roles=gd.roles, curId=order[idx];
  $('roundDisplay').textContent=gd.currentRound; $('totalRoundsDisplay').textContent=gd.totalRounds;
  $('currentPlayerName').textContent=roles[curId].name; $('turnNumberBadge').textContent=roles[curId].order;
  const orderList=$('playerOrderList'); orderList.innerHTML='';
  order.forEach((pid,i)=>{
    const chip=document.createElement('div'); chip.className='order-chip'+(i===idx?' active':'');
    chip.innerHTML=`<span class="num">${roles[pid].order}</span>${roles[pid].name}`;
    orderList.appendChild(chip);
  });
  const isMyTurn=curId===myId;
  $('inputRow').style.display=isMyTurn?'flex':'none';
  $('waitingBanner').style.display=isMyTurn?'none':'block';
  $('waitingForName').textContent=roles[curId].name;
  if(isMyTurn){ startGameTimer(); $('chatInput').focus(); }
  else { clearInterval(timerInterval); $('timerDisplay').textContent=''; $('timerBar').style.width='100%'; $('timerBar').classList.remove('urgent'); $('timerDisplay').classList.remove('urgent'); }
}

function startGameTimer() {
  clearInterval(timerInterval); timerSeconds=30;
  const bar=$('timerBar'); bar.style.width='100%'; bar.classList.remove('urgent');
  $('timerDisplay').textContent='⏱ 30'; $('timerDisplay').classList.remove('urgent');
  timerInterval=setInterval(async()=>{
    timerSeconds--; bar.style.width=(timerSeconds/30*100)+'%'; $('timerDisplay').textContent=`⏱ ${timerSeconds}`;
    if(timerSeconds<=10){ bar.classList.add('urgent'); $('timerDisplay').classList.add('urgent'); }
    if(timerSeconds<=0){ clearInterval(timerInterval);
      await dbPush('rooms/'+roomCode+'/chat',{sender:myName,text:'[หมดเวลา ⏰]',ts:Date.now(),system:false});
      await advanceTurn();
    }
  },1000);
}

window.sendChat = async function() {
  const input=$('chatInput'), text=input.value.trim(); if(!text) return;
  input.value=''; clearInterval(timerInterval);
  await dbPush('rooms/'+roomCode+'/chat',{sender:myName,text,ts:Date.now(),system:false});
  await advanceTurn();
};

async function advanceTurn() {
  const snap=await dbGet('rooms/'+roomCode+'/gameData'); const gd=snap.val();
  let idx=gd.currentTurnIndex, round=gd.currentRound; idx++;
  const isEndOfRound=idx>=gd.playerOrder.length;
  if(isEndOfRound){ idx=0; round++; }
  const isLastRoundDone=round>gd.totalRounds;
  if(isLastRoundDone) {
    await dbPush('rooms/'+roomCode+'/chat',{sender:'',text:`✅ ครบ ${gd.totalRounds} รอบแล้ว! กำลังไปโหวตใน 5 วินาที...`,ts:Date.now(),system:true});
    lockInputForVote(); // lock immediately for the person who just sent
    await dbUpdate('rooms/'+roomCode+'/gameData',{phase:'pausing_before_vote'});
    // All players set their own timer — first one to fire sets phase to vote
    // Use a flag to avoid double-write (harmless if multiple write same value)
    setTimeout(async()=>{ await dbUpdate('rooms/'+roomCode+'/gameData',{phase:'vote'}); },5000);
  } else if(isEndOfRound) {
    await dbPush('rooms/'+roomCode+'/chat',{sender:'',text:`🔄 จบรอบที่ ${round-1}! จะข้ามไปโหวต Imposter เลยไหม?`,ts:Date.now(),system:true});
    await dbRemove('rooms/'+roomCode+'/skipVotes');
    await dbUpdate('rooms/'+roomCode+'/gameData',{currentTurnIndex:idx,currentRound:round,phase:'skip_vote'});
  } else {
    await dbUpdate('rooms/'+roomCode+'/gameData',{currentTurnIndex:idx,currentRound:round});
  }
}

function addSystemMsg(text) {
  const box=$('chatBox'), div=document.createElement('div'); div.className='chat-msg system';
  div.innerHTML=`<div class="bubble">${text}</div>`; box.appendChild(div); box.scrollTop=box.scrollHeight;
}

function lockInputForVote() {
  // Hide input, stop timer, show waiting message
  clearInterval(timerInterval);
  $('inputRow').style.display='none';
  $('timerDisplay').textContent='';
  $('timerBar').style.width='100%';
  $('timerBar').classList.remove('urgent');
  $('timerDisplay').classList.remove('urgent');
  $('waitingBanner').style.display='block';
  $('waitingForName').textContent='กำลังไปโหวต...';
}

// ===== SKIP VOTE PHASE =====
function startSkipVotePhase(gd) {
  clearInterval(timerInterval); clearInterval(skipTimerInterval);
  showScreen('skipVoteScreen'); mySkipVote=null; skipVoteResolved=false;
  const totalPlayers=Object.keys(gd.roles).length;
  $('skipVoteRound').textContent=gd.currentRound-1;
  $('skipVoteInfo').textContent=`ตอบแล้ว 0/${totalPlayers} คน | ไม่ข้าม: 0 คน`;
  $('skipYesBtn').disabled=false; $('skipNoBtn').disabled=false;
  $('skipYesBtn').textContent='⚡ ข้ามเลย!'; $('skipNoBtn').textContent='▶ เล่นต่อ';
  $('skipTimerNum').textContent='20';
  let secs=20;
  skipTimerInterval=setInterval(()=>{
    secs--; $('skipTimerNum').textContent=secs;
    if(secs<=0){ clearInterval(skipTimerInterval); if(mySkipVote===null) window.castSkipVote('yes'); }
  },1000);

  // Listen skipVotes directly — updates count for everyone
  const svListener=dbOn('rooms/'+roomCode+'/skipVotes', async snap=>{
    const votes=snap.val()||{};
    const noCount=Object.values(votes).filter(v=>v==='no').length;
    const total=Object.keys(votes).length;
    $('skipVoteInfo').textContent=`ตอบแล้ว ${total}/${totalPlayers} คน | ไม่ข้าม: ${noCount} คน`;
    if(total>=totalPlayers&&isHost&&!skipVoteResolved){
      skipVoteResolved=true; clearInterval(skipTimerInterval);
      dbOff(svListener); await resolveSkipVote(gd,votes,noCount);
    }
  });
  pendingListeners.push(svListener);

  // Listen phase change for non-host players
  const gdListener=dbOn('rooms/'+roomCode+'/gameData', snap=>{
    if(!snap.exists()) return; const g=snap.val();
    if(g.phase==='chat'&&!skipVoteResolved){
      skipVoteResolved=true; clearInterval(skipTimerInterval);
      dbOff(gdListener); dbOff(svListener); startChatPhaseResumed(g);
    } else if(g.phase==='vote'&&!skipVoteResolved){
      skipVoteResolved=true; clearInterval(skipTimerInterval);
      dbOff(gdListener); dbOff(svListener); startVotePhase(g);
    }
  });
  pendingListeners.push(gdListener);
}

function startChatPhaseResumed(gd){ showScreen('gameScreen'); listenToChat(); listenToTurnChanges(); updateTurnUI(gd); }

async function resolveSkipVote(gd,votes,noCount) {
  if(noCount<2){
    await dbPush('rooms/'+roomCode+'/chat',{sender:'',text:'⚡ โหวตข้าม! ไปโหวต Imposter เลย!',ts:Date.now(),system:true});
    await dbUpdate('rooms/'+roomCode+'/gameData',{phase:'vote'});
    // Host transitions immediately
    const snap=await dbGet('rooms/'+roomCode+'/gameData');
    startVotePhase(snap.val());
  } else {
    await dbPush('rooms/'+roomCode+'/chat',{sender:'',text:`▶ เล่นต่อ! เริ่มรอบที่ ${gd.currentRound}`,ts:Date.now(),system:true});
    await dbUpdate('rooms/'+roomCode+'/gameData',{phase:'chat'});
    // Host transitions immediately
    const snap=await dbGet('rooms/'+roomCode+'/gameData');
    startChatPhaseResumed(snap.val());
  }
}

window.castSkipVote = async function(choice) {
  if(mySkipVote!==null) return; mySkipVote=choice;
  $('skipYesBtn').disabled=true; $('skipNoBtn').disabled=true;
  $('skipYesBtn').textContent=choice==='yes'?'✅ ข้ามเลย!':'⚡ ข้ามเลย!';
  $('skipNoBtn').textContent=choice==='no'?'✅ เล่นต่อ':'▶ เล่นต่อ';
  await dbUpdate('rooms/'+roomCode+'/skipVotes',{[myId]:choice});
};

// ===== VOTE PHASE =====
function startVotePhase(gd) {
  if(resultShown) return;
  clearInterval(timerInterval); showScreen('voteScreen'); myVote='';
  const roles=gd.roles, list=$('voteList'); list.innerHTML='';
  Object.entries(roles).forEach(([pid,p])=>{
    if(pid===myId) return;
    const card=document.createElement('div'); card.className='vote-card'; card.id='vcard_'+pid;
    card.innerHTML=`<span>🎭 ${p.name}</span><span class="vote-count" id="vc_${pid}">0 โหวต</span>`;
    card.onclick=()=>selectVote(pid); list.appendChild(card);
  });
  $('confirmVoteBtn').style.display='block'; $('confirmVoteBtn').disabled=true;
  $('confirmVoteBtn').textContent='🗳️ ยืนยันโหวต'; $('voteWaitInfo').textContent='';

  // Listen votes
  const vListener=dbOn('rooms/'+roomCode+'/gameData/votes', snap=>{
    const votes=snap.val()||{}, counts={};
    Object.values(votes).forEach(v=>{counts[v]=(counts[v]||0)+1;});
    Object.entries(roles).forEach(([pid])=>{ const el=$('vc_'+pid); if(el) el.textContent=(counts[pid]||0)+' โหวต'; });
    const total=Object.keys(votes).length, totalP=Object.keys(roles).length;
    $('voteWaitInfo').textContent=`โหวตแล้ว ${total}/${totalP} คน`;
    if(total>=totalP&&isHost){ dbOff(vListener); calculateResult(votes,gd); }
  });
  pendingListeners.push(vListener);

  // ALL players listen for result phase
  const gListener=dbOn('rooms/'+roomCode+'/gameData', snap=>{
    if(!snap.exists()) return; const g=snap.val();
    if(g.phase==='result'){ dbOff(gListener); showResult(g); }
  });
  pendingListeners.push(gListener);
}

function selectVote(pid){
  myVote=pid; document.querySelectorAll('.vote-card').forEach(c=>c.classList.remove('selected'));
  $('vcard_'+pid)?.classList.add('selected'); $('confirmVoteBtn').disabled=false;
}
window.confirmVote = async function(){
  if(!myVote) return; $('confirmVoteBtn').disabled=true; $('confirmVoteBtn').textContent='✅ โหวตแล้ว!';
  await dbUpdate('rooms/'+roomCode+'/gameData/votes',{[myId]:myVote});
};
async function calculateResult(votes,gd){
  const counts={}; Object.values(votes).forEach(v=>{counts[v]=(counts[v]||0)+1;});
  const maxVotes=Math.max(...Object.values(counts));
  const topVoted=Object.entries(counts).filter(([,v])=>v===maxVotes).map(([k])=>k);
  const impEntry=Object.entries(gd.roles).find(([,r])=>r.role==='imposter');
  const outcome=topVoted.length>1?'tie':topVoted[0]===impEntry[0]?'imposter_lose':'imposter_win';
  await dbUpdate('rooms/'+roomCode+'/gameData',{phase:'result',outcome,imposterId:impEntry[0],imposterName:impEntry[1].name});
}

// ===== RESULT =====
function showResult(gd){
  if(resultShown) return; resultShown=true;
  hideRoleBadge(); showScreen('resultScreen');
  $('revealWord').textContent=gd.word; $('imposterNameReveal').textContent=gd.imposterName;
  const hb=$('hostBackBtn'); if(hb) hb.style.display=isHost?'block':'none';
  const wi=$('resultWaitInfo'); if(wi) wi.style.display=isHost?'none':'block';
  if(gd.outcome==='tie'){ $('resultEmoji').textContent='🤝'; $('resultTitle').textContent='เสมอ!'; $('resultTitle').className='result-title tie'; $('resultSub').textContent='โหวตเสมอกัน — ไม่มีผู้ชนะในรอบนี้'; }
  else if(gd.outcome==='imposter_lose'){ $('resultEmoji').textContent='🎉'; $('resultTitle').textContent='IMPOSTER LOSE!'; $('resultTitle').className='result-title lose'; $('resultSub').textContent='ทีมจับ Imposter ได้สำเร็จ!'; spawnConfetti(); }
  else { $('resultEmoji').textContent='😈'; $('resultTitle').textContent='IMPOSTER WIN!'; $('resultTitle').className='result-title win'; $('resultSub').textContent='Imposter หลอกทุกคนได้สำเร็จ!'; }

  // Non-host: listen for host to reset room → auto return
  if(!isHost){
    const backListener = dbOn('rooms/'+roomCode, snap=>{
      if(!snap.exists()) return;
      const data = snap.val();
      if(data.status === 'waiting'){
        dbOff(backListener);
        doReturnToRoom(data.maxPlayers);
      }
    });
  }
}

// ===== BACK TO ROOM =====
function resetGameState(){
  pendingListeners.forEach(l=>dbOff(l)); pendingListeners=[];
  hasConfirmedRole=false; allRolesConfirmed=false; resultShown=false;
  myRole=''; myWord=''; myVote=''; mySkipVote=null;
  clearInterval(timerInterval); clearInterval(countdownInterval); clearInterval(skipTimerInterval);
  hideRoleBadge();
  // Reset draw mode
  if(typeof drawMode !== 'undefined') drawMode=false;
  if(typeof allStrokes !== 'undefined') allStrokes=[];
  if(typeof currentDrawGameData !== 'undefined') currentDrawGameData=null;
}

function doReturnToRoom(maxP){
  resetGameState();
  enterRoom(roomCode, maxP);
}

window.backToRoom = async function(){
  // Host resets Firebase — triggers non-host listeners automatically
  resetGameState();
  if(isHost){
    await dbRemove('rooms/'+roomCode+'/chat');
    await dbRemove('rooms/'+roomCode+'/gameData');
    await dbRemove('rooms/'+roomCode+'/skipVotes');
    await dbRemove('rooms/'+roomCode+'/drawData');
    await dbUpdate('rooms/'+roomCode,{status:'waiting'});
  }
  const snap=await dbGet('rooms/'+roomCode);
  if(!snap.exists()){ showScreen('lobbyScreen'); return; }
  enterRoom(roomCode, snap.val().maxPlayers);
};
