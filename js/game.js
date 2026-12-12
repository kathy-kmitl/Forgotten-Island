
// Forgotten Island — browser-first 3D narrative adventure
const SAVE_KEY='forgotten-island-v3-save';
/* character models live in js/character.js (ReferenceCharacterRig3D) */
const scenarios = [
  {
    id:"beach_voice", chapter:1, title:"เสียงจากอีกฝั่ง", tag:"THE SHORE",
    text:"เสียงร้องขอความช่วยเหลือดังมาจากหลังโขดหิน คุณมองเห็นเงาคนไหวอยู่ไกล ๆ คลื่นกำลังสูงขึ้น และไม่มีใครอยู่แถวนั้นเลย",
    choices:[
      {label:"รีบวิ่งเข้าไปช่วยทันที",scores:{empathy:2,courage:2,trust:1},flag:"helped_voice",memory:"คุณเลือกตอบสนองต่อเสียงร้อง แม้ยังไม่รู้ว่ามีอะไรอยู่หลังโขดหิน"},
      {label:"หยุดฟังให้แน่ใจว่าเสียงมาจากไหน",scores:{rationality:2,curiosity:1},flag:"studied_voice",memory:"คุณใช้เวลาทำความเข้าใจสิ่งที่ได้ยินก่อนลงมือ"},
      {label:"ตะโกนถามก่อน แล้วค่อยเข้าใกล้",scores:{trust:1,rationality:1,empathy:1},flag:"called_out",memory:"คุณพยายามสื่อสารก่อนตัดสินใจ"},
      {label:"มองหาทางอื่นเพื่อเข้าไปอย่างปลอดภัย",scores:{independence:1,courage:1,rationality:1},flag:"circled_voice",memory:"คุณเลือกเส้นทางที่คิดว่าปลอดภัยกว่า"}
    ]
  },
  {
    id:"washed_letter", chapter:1, title:"จดหมายที่เปียกน้ำ", tag:"A FOUND OBJECT",
    text:"ข้างขวดแก้วมีจดหมายฉบับหนึ่ง หมึกบางส่วนเลือนหาย แต่ยังอ่านได้ว่า “ถ้าคุณกลับมา อย่าลืมว่าฉันรออยู่ตรงนี้” ไม่มีชื่อผู้ส่ง",
    choices:[
      {label:"เปิดอ่านทุกบรรทัด แม้กระดาษจะขาด",scores:{curiosity:2,courage:1},flag:"read_letter",memory:"คุณพยายามอ่านทุกคำจากจดหมายที่ไม่รู้ว่าเป็นของใคร"},
      {label:"เก็บจดหมายไว้ เผื่อมีเบาะแสภายหลัง",scores:{rationality:1,independence:1},flag:"kept_letter",memory:"คุณเก็บจดหมายไว้โดยยังไม่ตัดสินใจว่าจะทำอย่างไรกับมัน"},
      {label:"วางมันกลับที่เดิม เหมือนมันไม่ใช่ของเรา",scores:{empathy:1,trust:1},flag:"left_letter",memory:"คุณเลือกไม่รบกวนข้อความที่อาจเป็นของใครบางคน"},
      {label:"ฉีกส่วนที่อ่านไม่ออกทิ้ง",scores:{independence:2,courage:1},flag:"tore_letter",memory:"คุณตัดสินใจจัดการกับสิ่งที่ค้างคาใจในแบบของตัวเอง"}
    ]
  },
  {
    id:"stranger", chapter:1, title:"คนแปลกหน้าริมน้ำ", tag:"A STRANGER",
    text:"ชายคนหนึ่งยืนหันหลังให้ทะเล เขาบอกว่า “คุณมาช้ากว่าที่คิด” แล้วถามว่าคุณจำเขาได้หรือไม่",
    choices:[
      {label:"บอกเขาตรง ๆ ว่าจำไม่ได้ แต่ยินดีฟัง",scores:{honesty:2,trust:1,empathy:1},flag:"honest_stranger",memory:"คุณยอมรับว่าจำเขาไม่ได้ และเปิดโอกาสให้เขาเล่า"},
      {label:"ถามว่าเขารู้จักเราได้อย่างไร",scores:{curiosity:2,rationality:1},flag:"questioned_stranger",memory:"คุณต้องการรู้ที่มาของคำพูดก่อนเชื่อใจ"},
      {label:"ทำเป็นจำได้ เพื่อดูว่าเขาจะพูดอะไรต่อ",scores:{independence:1,curiosity:1},flag:"pretended_memory",memory:"คุณทดลองตอบสนองโดยยังไม่เปิดเผยความคิดทั้งหมด"},
      {label:"เดินจากไป เพราะไม่รู้ว่าเขาเป็นใคร",scores:{independence:2,courage:1},flag:"left_stranger",memory:"คุณเลือกไม่ผูกพันกับคนที่ยังไม่รู้จัก"}
    ]
  },
  {
    id:"forest_path", chapter:2, title:"ทางแยกในป่า", tag:"THE WHISPERS",
    text:"ทางเดินแยกเป็นสองทาง ทางหนึ่งมีแสงแดดส่องผ่าน อีกทางมืดสนิทแต่มีเสียงกระดิ่งดังแผ่ว ๆ คุณรู้สึกว่ามีบางอย่างกำลังรออยู่",
    choices:[
      {label:"เดินไปทางที่มีแสง",scores:{rationality:1,trust:1},flag:"sun_path",memory:"คุณเลือกเส้นทางที่มองเห็นได้ชัดเจน"},
      {label:"เดินตามเสียงกระดิ่งเข้าไป",scores:{curiosity:2,courage:1},flag:"bell_path",memory:"คุณเลือกเดินตามสิ่งที่ยังอธิบายไม่ได้"},
      {label:"สำรวจทั้งสองทางก่อนเลือก",scores:{rationality:2,curiosity:1},flag:"both_paths",memory:"คุณไม่ยอมเลือกจนกว่าจะเห็นทางเลือกทั้งหมด"},
      {label:"ทำเครื่องหมายไว้แล้วเดินย้อนกลับ",scores:{independence:1,rationality:1},flag:"retreated_path",memory:"คุณเลือกถอยออกมาตั้งหลักก่อน"}
    ]
  },
  {
    id:"broken_doll", chapter:2, title:"ตุ๊กตาที่ไม่มีเจ้าของ", tag:"A SMALL MEMORY",
    text:"ตุ๊กตาผ้าตัวเล็กนั่งอยู่ใต้ต้นไม้ แขนข้างหนึ่งขาด ที่หน้าอกมีป้ายชื่อซึ่งถูกขูดจนอ่านไม่ออก",
    choices:[
      {label:"ซ่อมตุ๊กตาเท่าที่ทำได้",scores:{empathy:2,care:1},flag:"fixed_doll",memory:"คุณใช้เวลาเล็กน้อยดูแลสิ่งที่ถูกทิ้งไว้"},
      {label:"ค้นหาร่องรอยว่าใครเป็นเจ้าของ",scores:{curiosity:2,empathy:1},flag:"searched_doll",memory:"คุณอยากรู้ว่าใครเคยรักตุ๊กตาตัวนี้"},
      {label:"เก็บตุ๊กตาไว้เป็นเครื่องเตือนใจ",scores:{trust:1,empathy:1},flag:"kept_doll",memory:"คุณเลือกพาสิ่งของชิ้นนี้ไปด้วย"},
      {label:"ปล่อยให้มันอยู่ตรงนั้น",scores:{independence:1,rationality:1},flag:"left_doll",memory:"คุณคิดว่าบางสิ่งอาจควรอยู่ในที่ของมัน"}
    ]
  },
  {
    id:"locked_cabin", chapter:2, title:"ประตูที่ล็อกจากด้านใน", tag:"THE CABIN",
    text:"ในกระท่อมร้างมีเสียงเคาะสามครั้งจากด้านใน ทั้งที่ประตูถูกล็อกจากด้านใน คุณพบกุญแจวางอยู่บนพื้น",
    choices:[
      {label:"ใช้กุญแจเปิดประตูทันที",scores:{courage:2,curiosity:1},flag:"opened_cabin",memory:"คุณเปิดประตูเพื่อเผชิญหน้ากับสิ่งที่อยู่ข้างใน"},
      {label:"เคาะตอบสามครั้ง",scores:{trust:2,empathy:1},flag:"knocked_back",memory:"คุณตอบกลับไปก่อนจะเปิดประตู"},
      {label:"มองหาหน้าต่างหรือช่องทางอื่น",scores:{rationality:2,independence:1},flag:"searched_cabin",memory:"คุณตรวจสอบทางเลือกอื่นก่อนเสี่ยงเปิดประตู"},
      {label:"วางกุญแจไว้และเดินออกมา",scores:{independence:2},flag:"avoided_cabin",memory:"คุณเลือกไม่เข้าไปในพื้นที่ที่ทำให้ไม่สบายใจ"}
    ]
  },
  {
    id:"mirror", chapter:2, title:"กระจกในบ้านร้าง", tag:"A REFLECTION",
    text:"กระจกบานใหญ่สะท้อนภาพคุณ แต่เงาในกระจกกลับยิ้มช้ากว่าคุณหนึ่งจังหวะ บนกรอบมีข้อความว่า “คุณจำได้จริงหรือ?”",
    choices:[
      {label:"จ้องมองเงาของตัวเองต่อไป",scores:{courage:2,curiosity:1},flag:"faced_mirror",memory:"คุณไม่หลบสายตาจากภาพสะท้อน"},
      {label:"เอามือแตะกระจกเพื่อพิสูจน์",scores:{curiosity:2,rationality:1},flag:"touched_mirror",memory:"คุณต้องการตรวจสอบสิ่งที่เห็นด้วยตัวเอง"},
      {label:"คลุมกระจกด้วยผ้าที่อยู่ใกล้ ๆ",scores:{independence:1,care:1},flag:"covered_mirror",memory:"คุณเลือกหยุดภาพที่ทำให้รู้สึกไม่ปลอดภัย"},
      {label:"ทุบกระจกให้แตก",scores:{courage:1,independence:2},flag:"broke_mirror",memory:"คุณทำลายสิ่งที่ไม่ยอมสะท้อนความจริง"}
    ]
  },
  {
    id:"voice_recording", chapter:3, title:"เสียงของคุณ", tag:"THE TRUTH",
    text:"เครื่องเล่นเทปเก่าทำงานขึ้นเอง เสียงที่ดังออกมาเป็นเสียงของคุณ: “ถ้าได้ยินสิ่งนี้ แปลว่าคุณยังเลือกที่จะลืม”",
    choices:[
      {label:"ฟังเทปจนจบ แม้จะกลัว",scores:{courage:2,curiosity:1},flag:"heard_tape",memory:"คุณฟังเสียงของตัวเองจนจบ"},
      {label:"หยุดเทป แล้วค้นหาเทปอื่น",scores:{curiosity:2,rationality:1},flag:"searched_tapes",memory:"คุณสงสัยว่ามีบันทึกอื่นซ่อนอยู่หรือไม่"},
      {label:"ทำลายเครื่องเล่นเทป",scores:{independence:2,courage:1},flag:"destroyed_tape",memory:"คุณปฏิเสธที่จะฟังข้อความนั้นต่อ"},
      {label:"นำเทปติดตัวไปด้วย",scores:{trust:1,curiosity:1},flag:"kept_tape",memory:"คุณเก็บเสียงนั้นไว้ แม้ยังไม่พร้อมฟัง"}
    ]
  },
  {
    id:"door_beneath", chapter:3, title:"ประตูใต้พื้น", tag:"THE HIDDEN ROOM",
    text:"ใต้พรมมีประตูเล็ก ๆ พร้อมกลอนสามชั้น มีเสียงใครบางคนพูดว่า “อย่าเปิด ถ้าคุณยังอยากเป็นคนเดิม”",
    choices:[
      {label:"เปิดกลอนทีละชั้น",scores:{curiosity:2,courage:1},flag:"opened_beneath",memory:"คุณค่อย ๆ เปิดประตูที่ถูกซ่อนเอาไว้"},
      {label:"ถามเสียงนั้นว่าทำไม",scores:{trust:1,rationality:1,curiosity:1},flag:"asked_door",memory:"คุณต้องการเข้าใจคำเตือนก่อนทำอะไร"},
      {label:"ปิดพรมกลับเหมือนไม่เคยเห็น",scores:{independence:1,care:1},flag:"closed_door",memory:"คุณเลือกเก็บความลับนี้ไว้ก่อน"},
      {label:"งัดประตูออกโดยไม่สนคำเตือน",scores:{courage:2,independence:1},flag:"forced_door",memory:"คุณไม่ยอมให้คำเตือนหยุดการค้นหา"}
    ]
  },
  {
    id:"memory_child", chapter:3, title:"เด็กที่ปลายทางเดิน", tag:"A DISTANT MEMORY",
    text:"เด็กคนหนึ่งยืนอยู่ปลายทางเดิน เขาถามคุณว่า “ถ้าวันนั้นคุณเลือกอีกแบบ ทุกอย่างจะต่างไปไหม?” คุณรู้สึกคุ้นเคยกับดวงตาคู่นั้น",
    choices:[
      {label:"เดินเข้าไปหาเด็กคนนั้น",scores:{empathy:2,courage:1},flag:"approached_child",memory:"คุณเดินเข้าไปหาเด็กที่ดูคุ้นเคย"},
      {label:"ถามว่าเขาหมายถึงวันไหน",scores:{curiosity:1,rationality:2},flag:"questioned_child",memory:"คุณพยายามทำความเข้าใจอดีตผ่านคำถาม"},
      {label:"บอกว่าอดีตเปลี่ยนไม่ได้",scores:{independence:2,rationality:1},flag:"accepted_past",memory:"คุณยอมรับว่าสิ่งที่เกิดขึ้นแล้วไม่อาจย้อนกลับ"},
      {label:"ขอโทษ แม้ยังไม่รู้ว่าเกิดอะไรขึ้น",scores:{empathy:2,care:1},flag:"apologized_child",memory:"คุณกล่าวขอโทษต่อความรู้สึกที่ยังอธิบายไม่ได้"}
    ]
  },
  {
    id:"lighthouse_keeper", chapter:4, title:"ผู้เฝ้าประภาคาร", tag:"THE LAST LIGHT",
    text:"ชายคนเดิมจากชายหาดยืนอยู่หน้าประภาคาร เขาบอกว่า “คุณไม่จำเป็นต้องจำทุกอย่าง แต่คุณต้องเลือกว่าจะทำอย่างไรกับมัน”",
    choices:[
      {label:"ขอให้เขาเล่าความจริงทั้งหมด",scores:{curiosity:2,trust:1},flag:"asked_truth",memory:"คุณเลือกฟังความจริงทั้งหมดจากคนเฝ้าประภาคาร"},
      {label:"บอกว่าคุณพร้อมรับผิดชอบสิ่งที่เกิดขึ้น",scores:{courage:2,care:1},flag:"took_responsibility",memory:"คุณยอมรับความรับผิดชอบ แม้ยังไม่รู้รายละเอียดทั้งหมด"},
      {label:"บอกว่าคุณไม่ต้องการคำตอบอีกแล้ว",scores:{independence:2},flag:"refused_truth",memory:"คุณเลือกกำหนดขอบเขตของตัวเอง"},
      {label:"ถามว่าเขาเคยพยายามช่วยคุณหรือไม่",scores:{trust:2,empathy:1},flag:"asked_keeper",memory:"คุณพยายามเข้าใจเจตนาของคนที่อยู่ตรงหน้า"}
    ]
  },
  {
    id:"final_choice", chapter:4, title:"สิ่งที่คุณจะพากลับไป", tag:"THE FINAL CHOICE",
    text:"แสงจากประภาคารส่องลงบนกล่องใบหนึ่ง ข้างในมีภาพถ่ายของคุณกับใครบางคน จดหมายที่ยังไม่ได้ส่ง และกุญแจที่มีชื่อของคุณ คุณจะเลือกนำอะไรออกจากเกาะ?",
    choices:[
      {label:"ภาพถ่าย — ฉันอยากจดจำคนที่เคยอยู่ตรงนี้",scores:{empathy:2,trust:1},flag:"final_photo",memory:"คุณเลือกเก็บภาพของความสัมพันธ์"},
      {label:"จดหมาย — ฉันอยากรู้ว่ามีอะไรที่ยังไม่ได้พูด",scores:{curiosity:2,courage:1},flag:"final_letter",memory:"คุณเลือกเก็บคำพูดที่ยังไม่เคยถูกส่งออกไป"},
      {label:"กุญแจ — ฉันอยากเริ่มต้นด้วยสิ่งที่เป็นของฉัน",scores:{independence:2,rationality:1},flag:"final_key",memory:"คุณเลือกสิ่งที่เปิดทางให้อนาคต"},
      {label:"ไม่เอาอะไรไปเลย — ฉันไม่อยากยึดติดกับอดีต",scores:{independence:2,courage:1},flag:"final_nothing",memory:"คุณเลือกเดินออกไปโดยไม่แบกสิ่งใด"}
    ]
  }
];

const endings = [
  {id:"keeper",name:"The Lighthouse Keeper",thai:"ผู้พิทักษ์แสงแห่งหอคอย",desc:"คุณมักมองเห็นความต้องการของคนอื่นก่อนความต้องการของตัวเอง คุณเป็นคนที่ใครหลายคนพึ่งพาได้ แต่บางครั้งการเป็นแสงสว่างให้คนอื่นก็ทำให้คุณลืมถามตัวเองว่ากำลังเหนื่อยแค่ไหน การดูแลใครสักคนไม่จำเป็นต้องหมายถึงการแบกทุกอย่างไว้คนเดียว",quote:"บางครั้ง คนที่คอยนำทางให้ทุกคน ก็สมควรได้รับการนำทางเช่นกัน",trait:"The Guiding Soul"},
  {id:"truth",name:"The Truth Seeker",thai:"ผู้แสวงหาสัจจะ",desc:"คุณไม่ค่อยพอใจกับคำอธิบายที่ผิวเผิน คุณอยากรู้ว่าอะไรอยู่เบื้องหลัง และยอมเผชิญความจริงที่ไม่สบายใจเพื่อให้เข้าใจสิ่งต่าง ๆ มากขึ้น แต่การค้นหาคำตอบทุกเรื่องอาจทำให้คุณเหนื่อยกับสิ่งที่ไม่มีคำตอบชัดเจน",quote:"ความจริงอาจไม่ได้ทำให้ทุกอย่างง่ายขึ้น แต่มันทำให้คุณเลือกได้ด้วยความเข้าใจ",trait:"The Curious Soul"},
  {id:"voyager",name:"The Endless Voyager",thai:"นักเดินทางผู้ไม่รู้จบ",desc:"คุณให้ความสำคัญกับอิสระและการกำหนดเส้นทางของตัวเอง คุณไม่ชอบให้ใครตัดสินแทน และพร้อมเริ่มใหม่เมื่อรู้สึกว่าทางเดิมไม่ใช่ตัวคุณอีกต่อไป ระวังเพียงอย่าให้การเดินหน้าตลอดเวลา กลายเป็นวิธีหลีกเลี่ยงสิ่งที่ยังต้องเผชิญ",quote:"อิสระไม่ใช่การไม่มีที่ให้กลับไป แต่คือการเลือกได้ว่าจะกลับเมื่อไร",trait:"The Free Soul"},
  {id:"shadow",name:"The Forgotten Shadow",thai:"เงาเร้นแห่งห้วงคำนึง",desc:"คุณอาจเก็บความรู้สึกบางอย่างไว้ลึกกว่าที่คนอื่นมองเห็น คุณสังเกตสิ่งรอบตัวและระมัดระวังการเปิดเผยด้านในของตัวเอง การปกป้องหัวใจไม่ใช่เรื่องผิด แต่บางครั้งการให้ใครสักคนได้เห็นตัวตนจริง ๆ ก็ไม่ได้ทำให้คุณอ่อนแอลง",quote:"สิ่งที่ถูกซ่อนไว้ไม่ได้หายไป และการมองมันตรง ๆ อาจเป็นจุดเริ่มต้น",trait:"The Hidden Soul"},
  {id:"guardian",name:"The Last Guardian",thai:"ผู้พิทักษ์สุสานแห่งกาลเวลา",desc:"คุณให้คุณค่ากับความผูกพัน ความทรงจำ และสิ่งที่เคยมีความหมาย คุณมักพยายามรักษาสิ่งสำคัญเอาไว้ แม้สถานการณ์จะเปลี่ยนไปแล้วก็ตาม อย่าลืมว่าการปล่อยมือในบางครั้ง ไม่ได้แปลว่าคุณไม่เคยรักหรือใส่ใจ",quote:"การปกป้องบางสิ่ง อาจหมายถึงการยอมให้มันเดินทางต่อ",trait:"The Caring Soul"},
  {id:"wanderer",name:"The Quiet Wanderer",thai:"ผู้พเนจรในความเงียบงัน",desc:"คุณเป็นคนที่ชอบสังเกตและใช้เวลาอยู่กับความคิดของตัวเอง คุณอาจไม่รีบตอบสนองต่อทุกสิ่ง แต่เมื่อเลือกแล้วก็มักมีเหตุผลในแบบของคุณ การเงียบไม่ได้แปลว่าไม่รู้สึก และการอยู่คนเดียวก็ไม่จำเป็นต้องหมายถึงความโดดเดี่ยว",quote:"แม้ไม่มีใครได้ยินเสียงของคุณ เส้นทางที่คุณเลือกก็ยังมีความหมาย",trait:"The Quiet Soul"},
  {id:"awakener",name:"The Unwritten Self",thai:"เรื่องราวที่ยังมิอาจนิยาม",desc:"คำตอบของคุณไม่ได้เอนเอียงไปในทิศทางเดียว คุณปรับตัวตามสถานการณ์และมองเห็นหลายด้านของเรื่องเดียวกัน บางคนอาจเรียกสิ่งนี้ว่าความไม่แน่นอน แต่บางครั้งมันคือความสามารถในการไม่ยึดติดกับภาพจำเดิมของตัวเอง",quote:"คุณไม่จำเป็นต้องเป็นคนเดิมในทุกบทของชีวิต",trait:"The Unwritten Soul"}
];

const $=id=>document.getElementById(id);
const I=window.I18N;
const traits={empathy:'Empathy',curiosity:'Curiosity',courage:'Courage',trust:'Trust',independence:'Independence',rationality:'Rationality',care:'Care',honesty:'Honesty'};
const chapterNames=['The Shore','The Whispers','The Truth','The Last Choice'];
const chapterMoods=[
 {sky:0x8b9eaa,fog:0x82939a,ground:0x786f62,accent:0xd8c69a},
 {sky:0x394b4b,fog:0x3a4c49,ground:0x34483e,accent:0xa6c89a},
 {sky:0x292b3b,fog:0x292b3b,ground:0x3a3543,accent:0xb7a5d8},
 {sky:0x211a35,fog:0x251b3c,ground:0x3a2d4b,accent:0xe0c58c}
];
const chapterScenarioIds=[
 ['beach_voice','washed_letter','stranger'],
 ['forest_path','broken_doll','locked_cabin','mirror'],
 ['voice_recording','door_beneath','memory_child'],
 ['lighthouse_keeper','final_choice']
];
let state=loadSave()||freshState(),scene,camera,renderer,clock,player,character,world,interactables=[];
let mode='menu',keys={},yaw=0,pitch=.28,move={x:0,z:0},nearest=null,activeScenario=null,drag=null;
let audio=new Audio(),audioTrack='',audioFade=null,audioPlayers=[];
function freshState(){return {version:3,started:false,completed:false,chapter:1,character:'female',position:{x:0,z:0},posChapter:0,scores:{empathy:0,curiosity:0,courage:0,trust:0,independence:0,rationality:0,care:0,honesty:0},choices:{},flags:[],memories:[],discovered:[],ending:null};}
function loadSave(){try{let s=JSON.parse(localStorage.getItem(SAVE_KEY));return s?.version===3?s:null}catch(e){return null}}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));$('continue-btn').hidden=!(state.started&&!state.completed)}catch(e){}}
function showScreen(id){document.querySelectorAll('.screen').forEach(s=>s.classList.add('hidden'));$(id).classList.remove('hidden')}
/* ---------- touch / fullscreen helpers ---------- */
const IS_TOUCH=('ontouchstart' in window)||(navigator.maxTouchPoints>0)||(window.matchMedia&&matchMedia('(any-pointer:coarse)').matches);
document.documentElement.classList.toggle('touch-device',!!IS_TOUCH);   /* iPad / phones: show joystick + interact button */
function fsElement(){return document.fullscreenElement||document.webkitFullscreenElement||null}
function fsSupported(){return !!(document.fullscreenEnabled||document.webkitFullscreenEnabled)}
function enterFullscreen(){
 const el=document.documentElement,rq=el.requestFullscreen||el.webkitRequestFullscreen;
 if(!rq||fsElement())return;
 try{const r=rq.call(el,{navigationUI:'hide'});if(r&&r.catch)r.catch(()=>{})}catch(e){}
}
function toggleFullscreen(){
 if(fsElement()){const ex=document.exitFullscreen||document.webkitExitFullscreen;if(ex)try{ex.call(document)}catch(e){}}else enterFullscreen();
}

/* ---------- BGM (single owner: only ONE track can ever be playing) ---------- */
const AUDIO_EXTS=['mp3','m4a','ogg','wav'];
const bgmVol=()=>I.volume.get();   /* music volume, default 40%, adjustable from the menu / pause panel */
const VOLUME_OK=(()=>{try{const t=new Audio();t.volume=.5;return Math.abs(t.volume-.5)<.01}catch(e){return false}})(); /* iOS/iPadOS: volume is read-only */
let audioSuspended=false;
function setSoundHint(show){const el=$('sound-hint');if(el)el.classList.toggle('hidden',!show)}
function makeAudio(track,loop){
 const a=new Audio();a.loop=loop;a.preload='auto';a._want=false;a._track=track;let i=0;
 const tryNext=()=>{ /* sound/<track>.mp3 first, then other common formats */
  if(a._dead)return;
  if(i>=AUDIO_EXTS.length){console.warn(`BGM file not found: sound/${track}.(${AUDIO_EXTS.join('|')})`);return}
  a.src=`sound/${track}.${AUDIO_EXTS[i++]}`;a.load();
  if(a._want&&!audioSuspended){const p=a.play();if(p&&p.catch)p.catch(()=>{})}
 };
 a.addEventListener('error',tryNext);a.addEventListener('playing',()=>{if(a===audio)setSoundHint(false)});
 tryNext();return a;
}
function playAudio(a){
 a._want=true;if(audioSuspended)return;
 const p=a.play();
 if(p&&p.catch)p.catch(err=>{if(err&&err.name==='NotAllowedError')setSoundHint(true)});
}
function killAudio(a){   /* hard stop: pause + rewind + release the file */
 a._want=false;a._dead=true;
 try{a.pause();a.currentTime=0;a.removeAttribute('src');a.load()}catch(e){}
 audioPlayers=audioPlayers.filter(x=>x!==a);
}
function setAudio(track,loop=true){
 if(audioTrack===track&&audio&&!audio._dead){
  if(audio.paused)playAudio(audio);
  return;
 }
 audioTrack=track;
 if(audioFade){clearInterval(audioFade);audioFade=null}
 const olds=audioPlayers.slice();
 if(!track){olds.forEach(killAudio);audio=null;return}
 if(!VOLUME_OK)olds.forEach(killAudio);              /* iOS can't fade: cut the old track immediately */
 const next=makeAudio(track,loop);
 if(VOLUME_OK)next.volume=0;
 audioPlayers.push(next);audio=next;playAudio(next);
 if(VOLUME_OK&&olds.length){
  audioFade=setInterval(()=>{
   next.volume=Math.min(bgmVol(),next.volume+.055);
   olds.forEach(o=>{o.volume=Math.max(0,o.volume-.085)});
   if(next.volume>=bgmVol()){clearInterval(audioFade);audioFade=null}
  },90);
  setTimeout(()=>olds.forEach(killAudio),1100);        /* whatever happens, old tracks are stopped for good */
 }else if(VOLUME_OK){
  audioFade=setInterval(()=>{next.volume=Math.min(bgmVol(),next.volume+.055);if(next.volume>=bgmVol()){clearInterval(audioFade);audioFade=null}},90);
 }else next.volume=1;
}
function suspendAudio(){audioSuspended=true;audioPlayers.forEach(a=>{try{a.pause()}catch(e){}})}
function resumeAudio(){audioSuspended=false;if(audio&&audio._want&&!audio._dead&&audio.paused)playAudio(audio)}
/* The menu BGM is chapter0. Browsers refuse to autoplay audio until the visitor interacts with the page, so the
   first click / tap / key press starts it (a small hint is shown on the menu until then). */
function playMenuAudio(){setAudio('chapter0')}
function armAudioUnlock(){
 const evs=['pointerdown','pointerup','mousedown','touchend','keydown','click'];
 evs.forEach(e=>window.addEventListener(e,()=>{
  if(!audioTrack||!audio||audio._dead||document.hidden)return;
  if(audio.paused){audioSuspended=false;audio._want=true;const p=audio.play();if(p&&p.then)p.then(()=>setSoundHint(false)).catch(()=>{})}else setSoundHint(false);
 },true));
 /* screen lock / app switch / tab hidden / leaving the page -> silence; coming back -> resume */
 document.addEventListener('visibilitychange',()=>{document.hidden?suspendAudio():resumeAudio()});
 window.addEventListener('pagehide',suspendAudio);
 window.addEventListener('pageshow',()=>{if(!document.hidden)resumeAudio()});
}
let engineReady=false;
function ensure3D(){
 if(engineReady)return true;
 try{
  if(typeof THREE==='undefined')throw new Error('three.js did not load');
  init3D();engineReady=true;
 }catch(err){console.error('3D init failed',err);renderer=null;engineReady=false}
 return engineReady;
}
function init3D(){
 const canvas=$('game-canvas');scene=new THREE.Scene();scene.background=new THREE.Color(0x8ec5fc);scene.fog=new THREE.FogExp2(0x8ec5fc,.0022);
 camera=new THREE.PerspectiveCamera(50,1,.1,2000);
 /* Same renderer/lighting as the Map files: no tone-mapping and no sRGB re-encoding (that was making the scene washed-out and too bright). */
 renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 /* same renderer / lights as Map.html (ACES tone mapping; each map then sets its own sky, fog and light colours) */
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;
 const hemi=new THREE.HemisphereLight(0xdff4ff,0xf3d59b,.72);scene.add(hemi);
 const sun=new THREE.DirectionalLight(0xfff8e7,1.05);sun.position.set(45,72,-22);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
 sun.shadow.camera.near=10;sun.shadow.camera.far=230;sun.shadow.bias=-.0005;sun.shadow.camera.left=-100;sun.shadow.camera.right=100;sun.shadow.camera.top=100;sun.shadow.camera.bottom=-100;scene.add(sun);
 Maps=createIslandMaps();Maps.init(scene,{hemi,sun});
 clock=new THREE.Clock();resize();window.addEventListener('resize',resize);window.addEventListener('orientationchange',()=>setTimeout(resize,150));
 animate();
}
function resize(){if(!renderer)return;let w=$('game-stage').clientWidth,h=$('game-stage').clientHeight;camera.aspect=w/Math.max(1,h);camera.updateProjectionMatrix();renderer.setSize(w,Math.max(1,h),false)}
function mat(c,rough=1,em=0){return new THREE.MeshStandardMaterial({color:c,roughness:rough,emissive:em,flatShading:true})}
function mesh(parent,geo,material,x,y,z){let m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
/* ---------- Chapter <-> Map wiring: Chapter 1..4 load Map1..Map4 ---------- */
let Maps=null,curMap=null,footOffset=0;
const CAM={dist:8.5,lookH:2.3};
const SPEED=9.5,PLAYER_HEIGHT=2.9;
const chapterMapIds=['beach','forest','ruins','lighthouse'];
/* Each memory (scenario) sits on a point of interest of the map. Order = walking order, used by the guide. */
const chapterSpots=[
 [{id:'washed_letter',poi:'bottle',label:'ขวดแก้วและจดหมาย',step:'เดินไปตามชายหาดไปยังขวดแก้วที่มีม้วนจดหมายวางอยู่'},
  {id:'beach_voice',poi:'hologram',label:'ร่างเรืองแสงริมโขดหิน',step:'เดินต่อไปที่โขดหินริมน้ำ ที่มีร่างเรืองแสงสีฟ้ายืนอยู่'},
  {id:'stranger',poi:'stranger',label:'ชายแปลกหน้าที่ปลายหาด',step:'เดินไปให้สุดปลายหาด เพื่อพบชายแปลกหน้า'}],
 [{id:'forest_path',poi:'bell_tree',dx:2,dz:0,r:5,label:'ระฆังบนต้นไม้ใบแดง',step:'เดินเข้าไปในป่า ไปที่ต้นไม้ใบแดงที่มีระฆังสำริดแขวนอยู่ข้างทาง'},
  {id:'broken_doll',poi:'dead_tree',dx:.12,dz:-1.95,r:4.8,label:'ตุ๊กตาใต้ต้นไม้แห้ง',step:'เดินตามทางไปที่ต้นไม้แห้งสีทอง แล้วเข้าไปหาตุ๊กตาที่นั่งพิงอยู่ตรงโคนต้น'},
  {id:'locked_cabin',poi:'cabin',dx:3.9,dz:-1.2,r:4.6,label:'กระท่อมไม้ที่ล็อกอยู่',step:'เดินต่อไปที่หน้ากระท่อมไม้ริมทางด้านขวา (ฝั่งที่หันเข้าหาทางเดิน)'},
  {id:'mirror',poi:'ruin',label:'กระจกในบ้านร้าง',step:'เดินไปให้สุดทาง ที่ซากบ้านหินและกระจกเงาบานใหญ่'}],
 [{id:'voice_recording',poi:'radio',label:'วิทยุเก่า',step:'ที่โต๊ะไม้ก่อนถึงซุ้มประตูโค้ง มีวิทยุเก่าตั้งอยู่'},
  {id:'door_beneath',poi:'temple',label:'โถงวิหารและพรม',step:'เดินขึ้นบันไดหิน เข้าไปในซากปรักหักพังที่มีพรมผืนใหญ่ และประตูลับใต้พื้น'},
  {id:'memory_child',poi:'bridge_figure',label:'เด็กที่ปลายสะพาน',step:'ข้ามสะพานไม้ไปจนสุดทาง เพื่อพบเด็กชายที่ปลายสะพาน'}],
 [{id:'lighthouse_keeper',poi:'lighthouse',dx:2.2,dz:-3,r:5,label:'ผู้เฝ้าประภาคาร',step:'เดินข้ามสะพานหิน ไปหาชายเสื้อลายดอกไม้สีแดงคนเดิมที่ยืนอยู่ข้างประภาคาร'},
  {id:'final_choice',poi:'treasure',label:'หีบสมบัติที่ปลายผา',step:'เดินต่อไปสุดปลายผา เพื่อไปที่หีบสมบัติ'}]
];
function buildPlayer(){
 if(character){scene.remove(character.root)}
 character=new ReferenceCharacterRig3D(state.character==='male'?'male':'female');
 character.animMode='idle';character.walkSpeed=1.15;
 character.root.traverse(o=>{if(o.isSkinnedMesh)o.frustumCulled=false});
 player=character.root;player.scale.setScalar(1);player.position.set(0,0,0);player.rotation.set(0,0,0);scene.add(player);
 /* scale the model so it matches the NPC models of the maps (~2.9 units tall) */
 player.updateMatrixWorld(true);
 const box=new THREE.Box3().setFromObject(player),h=box.max.y-box.min.y;
 if(isFinite(h)&&h>.2){const k=PLAYER_HEIGHT/h;player.scale.setScalar(k);footOffset=-box.min.y*k}else{player.scale.setScalar(1.7);footOffset=0}
 if(Math.abs(footOffset)<.02)footOffset=0;
}
function buildWorld(ch){
 if(world)scene.remove(world);world=new THREE.Group();scene.add(world);interactables=[];
 curMap=Maps.load(chapterMapIds[ch-1]);
 chapterSpots[ch-1].forEach(sp=>{
  const poi=sp.poi?curMap.pois.find(p=>p.id===sp.poi):null;
  const x=(poi?poi.x:sp.x)+(sp.dx||0),z=(poi?poi.z:sp.z)+(sp.dz||0),r=sp.r||(poi?poi.radius:7);
  addInteractable(sp,x,z,r,scenarios.findIndex(s=>s.id===sp.id));
 });
}
function placePlayer(x,z){
 const b=curMap.boundsAt(z);x=THREE.MathUtils.clamp(x,b.minX,b.maxX);z=THREE.MathUtils.clamp(z,curMap.zMin,curMap.zMax);
 player.position.set(x,curMap.heightAt(x,z)+footOffset,z);
}
function placeAtStart(){placePlayer(curMap.start.x,curMap.start.z);yaw=Math.PI;pitch=.28;updateCamera(true)}
function addInteractable(sp,x,z,radius,index){
 const g=new THREE.Group();g.position.set(x,curMap.heightAt(x,z),z);const color=0xffd166;
 const halo=new THREE.Mesh(new THREE.TorusGeometry(1.5,.08,8,40),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.85}));halo.rotation.x=Math.PI/2;halo.position.y=.2;g.add(halo);
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,4.6,8),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.5,depthWrite:false}));beam.position.y=2.3;g.add(beam);
 const orb=new THREE.Mesh(new THREE.OctahedronGeometry(.62),new THREE.MeshBasicMaterial({color}));orb.position.y=4.6;g.add(orb);
 g.userData={id:sp.id,label:sp.label,index,halo,orb,radius};g.visible=!state.discovered.includes(sp.id);world.add(g);interactables.push(g);
}
/* ---------- chase camera ---------- */
function updateCamera(snap){
 if(!player||!curMap)return;
 const p=player.position,D=CAM.dist;
 const cx=p.x+Math.sin(yaw)*D,cz=p.z+Math.cos(yaw)*D;
 let cy=p.y+2.4+pitch*D*.9;
 cy=Math.max(cy,curMap.heightAt(cx,cz)+1.4);
 if(snap)camera.position.set(cx,cy,cz);else camera.position.lerp(new THREE.Vector3(cx,cy,cz),.16);
 camera.lookAt(p.x,p.y+CAM.lookH,p.z);
}
/* ---------- guide (top-left): always shows the next step ---------- */
function nextSpot(){return chapterSpots[state.chapter-1].find(sp=>!state.discovered.includes(sp.id))}
function updateObjective(){
 const steps=chapterSpots[state.chapter-1],sp=nextSpot();if(!player)return;
 const done=steps.filter(x=>state.discovered.includes(x.id)).length;
 if(!sp){$('obj-step').textContent=`CHAPTER 0${state.chapter} · ${I.t('complete')}`;$('obj-text').textContent=I.t('chapterDone');$('obj-dist').textContent='';return}
 const o=interactables.find(i=>i.userData.id===sp.id);if(!o)return;
 const dx=o.position.x-player.position.x,dz=o.position.z-player.position.z,d=Math.hypot(dx,dz);
 const fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw);
 $('obj-arrow').style.transform=`rotate(${Math.atan2(dx*rx+dz*rz,dx*fx+dz*fz)}rad)`;
 const near=nearest&&nearest.userData.id===sp.id;
 const a=I.t('stepOf',done+1,steps.length,state.chapter),b=I.spot(sp).step,c=near?I.t('arrived'):I.t('distance',Math.round(d));
 if($('obj-step').textContent!==a)$('obj-step').textContent=a;
 if($('obj-text').textContent!==b){$('obj-text').textContent=b;const ob=$('objective');ob.classList.remove('flash');void ob.offsetWidth;ob.classList.add('flash')}
 if($('obj-dist').textContent!==c)$('obj-dist').textContent=c;
}
function animate(){
 requestAnimationFrame(animate);if(!renderer)return;let dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
 if(mode==='playing'&&player&&curMap)updatePlayer(dt);
 if(Maps&&curMap)Maps.update(t,camera);
 interactables.forEach(o=>{o.userData.orb.position.y=4.6+Math.sin(t*1.8+o.position.x)*.25;o.userData.orb.rotation.y=t;o.userData.halo.rotation.z=t*.35});
 if(character)character.updateAnimation(dt);
 updateCamera(false);
 renderer.render(scene,camera)
}
/* one interact button (bottom centre): E key, click/tap on this button, or click/tap on the item itself */
let hintKey='';
function updateInteractButton(){
 const el=$('interact-hint');el.classList.toggle('hidden',!nearest);
 if(!nearest){hintKey='';return}
 const nid=nearest.userData.id,key=I.lang+'|'+nid;if(key===hintKey)return;hintKey=key;
 const sp0=chapterSpots.flat().find(x=>x.id===nid),label=sp0?I.spot(sp0).label:nearest.userData.label;
 el.innerHTML=`<span class="kcap">E</span><span class="hint-act">${escapeText(I.t('explore'))}</span><span class="hint-name">${escapeText(label)}</span>`;
}
/* click / tap on an item (its marker beam, orb or the figure standing under it) */
const _pv=()=>new THREE.Vector3();
function itemAtScreen(cx,cy,touch){
 if(!camera||!interactables.length)return null;
 const rect=$('game-canvas').getBoundingClientRect(),R=touch?78:52;let best=null,bd=R;
 interactables.forEach(o=>{
  if(!o.visible)return;
  for(let h=0;h<=5.2;h+=.65){
   const v=_pv().set(o.position.x,o.position.y+h,o.position.z).project(camera);
   if(!isFinite(v.x)||v.z>1)continue;
   const d=Math.hypot((v.x*.5+.5)*rect.width+rect.left-cx,(-v.y*.5+.5)*rect.height+rect.top-cy);
   if(d<bd){bd=d;best=o}
  }
 });
 return best;
}
function clickItem(cx,cy,touch){
 const o=itemAtScreen(cx,cy,touch);if(!o)return false;
 if(nearest===o)openDialog(o);else toast(I.t('tooFar'));
 return true;
}
function updatePlayer(dt){
 /* input: f = forward (W / up), s = right (D / right). Camera sits behind the player at angle `yaw`, so
    forward = away from the camera = (-sin yaw, -cos yaw) and right = (cos yaw, -sin yaw). */
 let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-move.z;
 let s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+move.x;
 let len=Math.hypot(f,s);
 if(len>.08){
  if(len>1){f/=len;s/=len}
  const dx=-Math.sin(yaw)*f+Math.cos(yaw)*s,dz=-Math.cos(yaw)*f-Math.sin(yaw)*s,dl=Math.hypot(dx,dz)||1;
  let nx=player.position.x+dx*SPEED*dt,nz=THREE.MathUtils.clamp(player.position.z+dz*SPEED*dt,curMap.zMin,curMap.zMax);
  let b=curMap.boundsAt(nz);nx=THREE.MathUtils.clamp(nx,b.minX,b.maxX);
  for(let it=0;it<2;it++)for(const r of curMap.obstacles){const ox=nx-r.x,oz=nz-r.z,d=Math.hypot(ox,oz);if(d<r.radius&&d>1e-4){const pen=r.radius-d;nx+=ox/d*pen;nz+=oz/d*pen}}
  nz=THREE.MathUtils.clamp(nz,curMap.zMin,curMap.zMax);b=curMap.boundsAt(nz);nx=THREE.MathUtils.clamp(nx,b.minX,b.maxX);
  player.position.x=nx;player.position.z=nz;
  /* turn smoothly toward the direction of travel */
  let target=Math.atan2(dx/dl,dz/dl),diff=Math.atan2(Math.sin(target-player.rotation.y),Math.cos(target-player.rotation.y));
  player.rotation.y+=diff*Math.min(1,dt*14);
  character.animMode='walk';
 }else character.animMode='idle';
 player.position.y=curMap.heightAt(player.position.x,player.position.z)+footOffset;
 nearest=null;let best=Infinity;
 interactables.forEach(o=>{if(!o.visible)return;let d=Math.hypot(player.position.x-o.position.x,player.position.z-o.position.z);if(d<o.userData.radius&&d<best){best=d;nearest=o}});
 updateInteractButton();
 updateObjective();
 if(performance.now()-(state.lastSave||0)>6000){state.position={x:player.position.x,z:player.position.z};state.posChapter=state.chapter;save();state.lastSave=performance.now()}
}
const MEMORY_NOTE_MS=3400,CHOICE_DELAY=850;let choiceReadyAt=0,choiceTimer=null,memTimer=null,memTimer2=null;
function openDialog(obj){
 const id=obj.userData.id,scenario=scenarios.find(s=>s.id===id);if(!scenario)return;
 if(state.choices[id])return;
 activeScenario=scenario;mode='dialogue';if(character)character.animMode='idle';
 const n=obj.userData.index+1,base='npc dialog ui/';
 $('dialog-bg').style.backgroundImage=`url("${encodeURI(`${base}${n}.2.jpeg`)}")`;
 const portrait=$('dialog-npc');portrait.onerror=()=>{portrait.style.visibility='hidden'};portrait.onload=()=>{portrait.style.visibility='visible'};portrait.src=encodeURI(`${base}${n}.1.png`);
 $('dialog-kicker').textContent=`MEMORY ${Object.keys(state.choices).length+1} / 12 · CHAPTER ${state.chapter}`;
 const sc=I.scenario(scenario);$('dialog-title').textContent=sc.title;$('dialog-text').textContent=sc.text;
 let list=$('dialog-choices');list.innerHTML='';
 scenario.choices.forEach((choice,i)=>{
  const letter=String.fromCharCode(65+i);let b=document.createElement('button');b.type='button';b.className='npc-choice';
  b.textContent=sc.choices[i].label;   /* choice text only (the A-D letter is kept internally for saving) */
  b.addEventListener('click',()=>{if(performance.now()<choiceReadyAt)return;choose(choice,letter)});list.appendChild(b)
 });
 /* short lock so an accidental touch / the click that opened the dialog cannot pick an answer */
 choiceReadyAt=performance.now()+CHOICE_DELAY;list.classList.add('locked');
 clearTimeout(choiceTimer);choiceTimer=setTimeout(()=>list.classList.remove('locked'),CHOICE_DELAY);
 $('dialog-bg').scrollTop=0;
 $('dialog-overlay').classList.remove('hidden');
}
function choose(choice,letter){
 for(let [k,v] of Object.entries(choice.scores))state.scores[k]=(state.scores[k]||0)+v;
 state.choices[activeScenario.id]=letter;state.flags.push(choice.flag);state.memories.push(choice.memory);
 state.discovered.push(activeScenario.id);let count=Object.keys(state.choices).length;
 interactables.forEach(o=>{if(o.userData.id===activeScenario.id)o.visible=false});
 showMemoryUpdate(I.scenario(activeScenario).choices[letter.charCodeAt(0)-65].memory);
 $('dialog-overlay').classList.add('hidden');activeScenario=null;mode='playing';save();
 /* last memory of a chapter: let the "memory updated" note finish and fade out first, then the chapter story */
 const afterNote=fn=>{mode='story-wait';if(character)character.animMode='idle';setTimeout(fn,MEMORY_NOTE_MS+850)};
 if(count===3||count===7||count===10){let next=state.chapter+1,cur=state.chapter;afterNote(()=>runStory(['end'+cur,'ch'+next],()=>transitionChapter(next)))}
 else if(count>=12){afterNote(()=>runStory(['end4','final','ending_open'],()=>finishGame()))}
}
/* "memory updated" note: shows what was written into the journal for ~3.4 s, then fades out */
function showMemoryUpdate(text){
 const el=$('memory-toast');if(!el||!text)return;
 clearTimeout(memTimer);clearTimeout(memTimer2);
 $('memory-text').textContent=text;el.classList.remove('hidden','out');
 void el.offsetWidth;el.classList.add('show');
 memTimer=setTimeout(()=>{el.classList.remove('show');el.classList.add('out');memTimer2=setTimeout(()=>el.classList.add('hidden'),800)},MEMORY_NOTE_MS);
}
function transitionChapter(next){
 state.chapter=next;
 buildWorld(next);placeAtStart();   /* <- load the map of the new chapter (Map2, Map3, Map4) */
 state.position={x:player.position.x,z:player.position.z};state.posChapter=next;
 setAudio(`chapter${next}`);
 $('chapter-toast').innerHTML=`<small>CHAPTER 0${next}</small><strong>${chapterNames[next-1]}</strong>`;$('chapter-toast').classList.remove('hidden');setTimeout(()=>$('chapter-toast').classList.add('hidden'),2800);
 $('chapter-name').textContent=`CHAPTER 0${next} · ${chapterNames[next-1].toUpperCase()}`;save();
}
function endingFor(){
 /* Balanced scoring: each ending has a trait-affinity score, normalised (z-score from simulated random play)
    so no single ending dominates. Tuned so random play lands roughly 12-18% on each of the 7 endings. */
 const s=state.scores,g=k=>s[k]||0;
 const AFF={
  keeper:  g('empathy')+g('care')+.3*g('trust'),
  truth:   g('curiosity')+.6*g('rationality')+g('honesty'),
  voyager: g('independence')+.8*g('courage'),
  shadow:  .6*g('independence')+.5*g('rationality')-.5*g('empathy')-.5*g('trust')+(state.flags.includes('broke_mirror')?1.5:0),
  guardian:g('trust')+g('care')+.4*g('courage')+.4*g('empathy'),
  wanderer:g('rationality')+.4*g('independence')-.5*g('curiosity')
 };
 const six=['empathy','curiosity','courage','trust','independence','rationality'].map(g),mean6=six.reduce((a,b)=>a+b,0)/6;
 AFF.awakener=-Math.sqrt(six.reduce((a,b)=>a+(b-mean6)**2,0)/6);
 const NORM={keeper:[6.54,2.57,0],truth:[10.25,3.0,-.2],voyager:[11.36,3.16,-.1],shadow:[3.06,3.24,.1],guardian:[8.74,2.33,0],wanderer:[4.32,2.7,0],awakener:[-2.36,.82,-.2]};
 const order=['keeper','truth','voyager','shadow','guardian','wanderer','awakener'];
 let best=order[0],bv=-Infinity;
 order.forEach(id=>{const [m,sd,bias]=NORM[id],z=(AFF[id]-m)/sd+bias;if(z>bv){bv=z;best=id}});
 return endings.find(e=>e.id===best);
}
function finishGame(){
 state.completed=true;let ending=endingFor();state.ending=ending.id;save();mode='ending';renderEndingText(ending);
 let idx=endings.indexOf(ending)+1;let landscape=`ending/${idx}.1${idx===1?'keeper':idx===2?'truth':idx===3?'voyager':idx===4?'shadow':idx===5?'guardian':idx===6?'wanderer':'awakener'}.jpeg`;
 let portrait=landscape.replace('.1','.2');
 $('result-art').dataset.landscape=landscape;$('result-art').dataset.portrait=portrait;updateResultImage();
 $('result-traits').innerHTML=Object.entries(state.scores).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k])=>`<span>${traits[k]}</span>`).join('');
 localStorage.setItem('forgotten-island-result',JSON.stringify({ending:ending.id,chapter:4,scores:state.scores,choices:state.choices}));
 showScreen('result-screen');setAudio('chapter0');
}
function updateResultImage(){let img=$('result-art');let portrait=matchMedia('(orientation: portrait)').matches;let src=portrait?img.dataset.portrait:img.dataset.landscape;img.src=src;$('result-bg').style.backgroundImage=`url("${encodeURI(src)}")`}
function toast(s){$('toast').textContent=s;$('toast').classList.remove('hidden');setTimeout(()=>$('toast').classList.add('hidden'),2300)}
function startNew(){state=freshState();state.started=true;state.character=selectedCharacter;save();runStory(['opening','ch1'],()=>enterGame())}
function enterGame(){
 if(!ensure3D()){
  mode='menu';showScreen('character-screen');
  showSelectError(I.t('err3d'));
  return;
 }
 showSelectError('');
 mode='playing';showScreen('game-screen');setAudio(`chapter${state.chapter}`);
 buildPlayer();buildWorld(state.chapter);
 /* resume where the player stopped (same chapter + inside the map); otherwise start of this chapter's map */
 const p=state.position,ok=state.posChapter===state.chapter&&p&&isFinite(p.x)&&isFinite(p.z);
 if(ok){placePlayer(p.x,p.z);yaw=Math.PI;pitch=.28;updateCamera(true)}else placeAtStart();
 $('chapter-name').textContent=`CHAPTER 0${state.chapter} · ${chapterNames[state.chapter-1].toUpperCase()}`;resize();
 toast(I.t('toastControls'));
 /* a saved game that stopped between two chapters (all memories found, story not yet shown) moves on now */
 if(!nextSpot()){if(state.chapter<4)transitionChapter(state.chapter+1);else if(!state.completed)finishGame()}
}
let selectedCharacter='female';
function chooseCharacter(type){
 if(type!=='male'&&type!=='female')return;
 selectedCharacter=type;
 document.querySelectorAll('.character-card').forEach(c=>{const on=c.dataset.character===type;c.classList.toggle('selected',on);c.setAttribute('aria-pressed',on)});
 $('figure-female').classList.toggle('active',type==='female');$('figure-male').classList.toggle('active',type==='male');
 $('character-confirm').disabled=false;
}
function showSelectError(msg){const el=$('select-error');if(!el)return;el.textContent=msg;el.classList.toggle('hidden',!msg)}
function setup(){
 playMenuAudio();armAudioUnlock();
 $('continue-btn').hidden=!(state.started&&!state.completed);
 const sharedId=new URLSearchParams(location.search).get('ending');
 if(sharedId){const shared=endings.find(e=>e.id===sharedId);if(shared){state.ending=shared.id;renderEndingText(shared);let ix=endings.indexOf(shared)+1;let stem=['keeper','truth','voyager','shadow','guardian','wanderer','awakener'][ix-1];$('result-art').dataset.landscape=`ending/${ix}.1${stem}.jpeg`;$('result-art').dataset.portrait=`ending/${ix}.2${stem}.jpeg`;updateResultImage();$('result-traits').innerHTML='';showScreen('result-screen');}}
 $('start-btn').onclick=()=>{if(IS_TOUCH)enterFullscreen();showSelectError('');showScreen('character-screen');chooseCharacter(selectedCharacter);playMenuAudio()};
 $('continue-btn').onclick=()=>{if(loadSave()){state=loadSave();selectedCharacter=state.character||'female';enterGame()}};
 document.querySelectorAll('.character-card').forEach(c=>c.addEventListener('click',()=>chooseCharacter(c.dataset.character)));
 $('character-confirm').onclick=startNew;
 $('dialog-close').onclick=()=>{$('dialog-overlay').classList.add('hidden');mode='playing'};
 $('pause-btn').onclick=()=>{if(mode==='playing'){mode='paused';$('pause-panel').classList.remove('hidden')}};
 $('resume-btn').onclick=()=>{$('pause-panel').classList.add('hidden');mode='playing'};
 $('save-exit-btn').onclick=()=>{state.position={x:player.position.x,z:player.position.z};state.posChapter=state.chapter;save();mode='menu';$('pause-panel').classList.add('hidden');showScreen('menu-screen');playMenuAudio()};
 $('restart-btn').onclick=()=>{localStorage.removeItem(SAVE_KEY);location.reload()};
 $('share-btn').onclick=shareResult;$('download-btn').onclick=downloadResult;$('save-close').onclick=()=>$('save-modal').classList.add('hidden');$('save-modal').addEventListener('click',e=>{if(e.target===$('save-modal'))$('save-modal').classList.add('hidden')});
 $('credit-btn').onclick=()=>{showScreen('credit-screen');playMenuAudio()};
 $('credit-back').onclick=()=>{showScreen('result-screen');playMenuAudio()};
 $('play-again').onclick=()=>{localStorage.removeItem(SAVE_KEY);location.reload()};
 $('journal-btn').onclick=()=>{let panel=$('journal-panel');panel.classList.toggle('hidden');renderJournal()};
 $('journal-close').onclick=$('journal-close2').onclick=()=>$('journal-panel').classList.add('hidden');
 const fsb=$('fs-btn');if(fsb){if(fsSupported()){fsb.onclick=toggleFullscreen}else fsb.classList.add('hidden')}
 ['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>setTimeout(resize,120)));
 if(window.visualViewport)visualViewport.addEventListener('resize',()=>setTimeout(resize,80));
 $('interact-hint').addEventListener('click',()=>{if(mode==='playing'&&nearest)openDialog(nearest)});
 $('dialog-overlay').addEventListener('click',e=>{if(e.target===$('dialog-overlay')){}});
 setupControls();window.addEventListener('resize',updateResultImage);
 ensure3D(); /* last: a WebGL/three.js failure can no longer break the buttons above */
}
function escapeText(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function setupControls(){
 window.addEventListener('keydown',e=>{keys[e.code]=true;if(mode==='dialogue'){const ix={Digit1:0,Digit2:1,Digit3:2,Digit4:3,KeyA:0,KeyB:1,KeyC:2,KeyD:3}[e.code];if(ix!==undefined){const b=document.querySelectorAll('.npc-choice')[ix];if(b)b.click()}}if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();if(e.code==='KeyE'||e.code==='Enter'){if(mode==='playing'&&nearest)openDialog(nearest)}if(e.code==='Escape'&&mode==='playing'){$('pause-btn').click()}});
 window.addEventListener('keyup',e=>{keys[e.code]=false;if(e.key)keys[e.key]=false});
 const clearKeys=()=>{keys={};move={x:0,z:0};drag=null};
 window.addEventListener('blur',clearKeys);document.addEventListener('visibilitychange',clearKeys);
 /* right-click opens the browser context menu, which steals focus and swallows the keyup of a held key (W kept walking) */
 window.addEventListener('contextmenu',e=>{if(mode==='playing'||mode==='dialogue'||mode==='paused'){e.preventDefault();clearKeysIfMenu()}});
 const clearKeysIfMenu=()=>{drag=null};
 window.addEventListener('mouseup',e=>{if(e.button===2)drag=null});
 const canvas=$('game-canvas');canvas.addEventListener('pointerdown',e=>{if(mode!=='playing')return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,moved:false};canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;if(e.pointerType==='mouse'&&e.buttons===0){drag=null;return}let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(e.clientX-(drag.sx??e.clientX),e.clientY-(drag.sy??e.clientY))>5)drag.moved=true;yaw-=dx*.005;pitch=THREE.MathUtils.clamp(pitch+dy*.003,-.1,.9);drag.x=e.clientX;drag.y=e.clientY});
 canvas.addEventListener('wheel',e=>{if(mode!=='playing')return;e.preventDefault();CAM.dist=THREE.MathUtils.clamp(CAM.dist+e.deltaY*.006,5,15)},{passive:false});
 canvas.addEventListener('pointercancel',()=>{drag=null});canvas.addEventListener('lostpointercapture',()=>{drag=null});
 canvas.addEventListener('pointerup',e=>{if(drag&&drag.id===e.pointerId&&!drag.moved&&mode==='playing'&&(e.pointerType!=='mouse'||e.button===0))clickItem(e.clientX,e.clientY,e.pointerType!=='mouse');drag=null});
 /* pointer cursor while the mouse is over an item */
 canvas.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||drag||mode!=='playing')return;const over=!!itemAtScreen(e.clientX,e.clientY,false);if(over!==canvas._over){canvas._over=over;canvas.style.cursor=over?'pointer':''}});
 const joy=$('joystick'),knob=$('joystick-knob');let jid=null,center={x:0,y:0};
 joy.addEventListener('pointerdown',e=>{jid=e.pointerId;let r=joy.getBoundingClientRect();center={x:r.left+r.width/2,y:r.top+r.height/2};joy.setPointerCapture(e.pointerId);e.preventDefault()});
 joy.addEventListener('pointermove',e=>{if(jid!==e.pointerId)return;let dx=e.clientX-center.x,dy=e.clientY-center.y,max=joy.clientWidth*.34,l=Math.hypot(dx,dy);if(l>max){dx=dx/l*max;dy=dy/l*max}knob.style.transform=`translate(${dx}px,${dy}px)`;move={x:dx/max,z:dy/max}});
 const release=e=>{if(e&&e.pointerId!==jid)return;jid=null;move={x:0,z:0};knob.style.transform='translate(0,0)'};joy.addEventListener('pointerup',release);joy.addEventListener('pointercancel',release);
}
function shareResult(){
 const ending=state.ending;const url=new URL('share/'+ending+'.html',location.href);/* static page with per-ending thumbnail, redirects to ?ending= */
 const text=I.t('shareText',$('result-title').textContent);
 if(navigator.share)navigator.share({title:'Forgotten Island',text,url:url.href}).catch(()=>{});
 else if(navigator.clipboard)navigator.clipboard.writeText(url.href).then(()=>toast(I.t('copied')));
}
/* ---------- result card: one portrait image (1080x1920) with the full result text, for phones and desktops alike ---------- */
function wrapText(ctx,text,maxW){
 const seg=(typeof Intl!=='undefined'&&Intl.Segmenter)?[...new Intl.Segmenter('th',{granularity:'word'}).segment(text)].map(x=>x.segment):Array.from(text);
 const lines=[];let cur='';
 seg.forEach(w=>{const t=cur+w;if(ctx.measureText(t).width>maxW&&cur.trim()){lines.push(cur.trim());cur=w.trimStart()}else cur=t});
 if(cur.trim())lines.push(cur.trim());return lines;
}
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function loadImg(src){return new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=src})}
/* ---------- result card: pre-made portrait images (1080x1920) in /result, one per ending ---------- */
const RESULT_IMAGES={keeper:'result/result-1-keeper.png',truth:'result/result-2-truth.png',voyager:'result/result-3-voyager.png',shadow:'result/result-4-shadow.png',guardian:'result/result-5-guardian.png',wanderer:'result/result-6-wanderer.png',awakener:'result/result-7-awakener.png'};
const EN_RESULT_DIR='result/result eng version/';   /* English cards live in result/result eng version/ */
function downloadResult(){
 /* ready-made result card: Thai in result/, English in result/result eng version/ (falls back to the Thai card if the English one is missing) */
 const id=state.ending,thSrc=RESULT_IMAGES[id];
 if(!thSrc){toast(I.t('noImage'));return}
 const src=I.lang==='en'?thSrc.replace('result/',EN_RESULT_DIR):thSrc;
 const img=$('save-img'),a=$('save-link');let fellBack=false;
 const point=u=>{img.src=encodeURI(u);a.href=encodeURI(u);a.download='forgotten-island-'+id+(I.lang==='en'&&u===src?'-en':'')+'.png'};
 img.onerror=()=>{if(src!==thSrc&&!fellBack){fellBack=true;point(thSrc);return}$('save-modal').classList.add('hidden');toast(I.t('imageFail'))};
 point(src);
 $('save-modal').classList.remove('hidden');
}
/* ---------- result text / journal (language aware) ---------- */
function renderEndingText(e){const x=I.ending(e);$('result-title').textContent=x.name;$('result-thai').textContent=x.sub;$('result-thai').classList.toggle('hidden',!x.sub);$('result-description').textContent=x.desc;$('result-quote').textContent=`“${x.quote}”`}
function renderJournal(){
 $('journal-list').innerHTML=state.discovered.map((id,i)=>{
  const sc=scenarios.find(q=>q.id===id);if(!sc)return '';
  const L=state.choices[id],ix=L?L.charCodeAt(0)-65:0,ch=I.scenario(sc).choices[ix];
  const m=(ch&&ch.memory)||state.memories[i]||'';
  return `<p><b>MEMORY ${i+1}</b><br>${escapeText(m)}</p>`}).join('');
}
/* ---------- settings: language + music volume ---------- */
function setBgmVolume(v){I.volume.set(v);document.querySelectorAll('.vol-range').forEach(r=>{r.value=Math.round(v*100)});if(audio&&VOLUME_OK&&!audioFade)audio.volume=v}
window.onLangChange=()=>{
 if(storyRun)showStoryCard(storyRun.idx,true,true);
 if(state&&state.ending&&!$('result-screen').classList.contains('hidden')){const e=endings.find(x=>x.id===state.ending);if(e)renderEndingText(e)}
 if(!$('journal-panel').classList.contains('hidden'))renderJournal();
 if(activeScenario&&!$('dialog-overlay').classList.contains('hidden')){
  const sc=I.scenario(activeScenario);$('dialog-title').textContent=sc.title;$('dialog-text').textContent=sc.text;
  document.querySelectorAll('.npc-choice').forEach((b,i)=>{if(sc.choices[i])b.textContent=sc.choices[i].label})}
};
function setupSettings(){
 document.querySelectorAll('.lang-switch button').forEach(b=>b.addEventListener('click',()=>I.setLang(b.dataset.lang)));
 document.querySelectorAll('.vol-range').forEach(r=>{r.value=Math.round(I.volume.get()*100);r.addEventListener('input',()=>setBgmVolume(r.value/100))});
 if(!VOLUME_OK)document.querySelectorAll('.vol').forEach(v=>v.classList.add('hidden'));   /* iOS cannot change media volume from a page */
 $('story-next').onclick=storyNext;$('story-skip').onclick=endStory;
 I.apply();
}
/* ---------- story pages: opening, chapter intros / outros, final transition ---------- */
let storyRun=null,storyLayer=0;
const ENDING_STEMS=['keeper','truth','voyager','shadow','guardian','wanderer','awakener'];
function storyImage(def){
 if(def.img!=='@ending')return def.img;
 const e=endings.find(x=>x.id===state.ending)||endingFor(),ix=endings.indexOf(e)+1,p=matchMedia('(orientation: portrait)').matches;
 return `ending/${ix}.${p?2:1}${ENDING_STEMS[ix-1]}.jpeg`;
}
function runStory(keys,then){
 keys.forEach(k=>{if(!I.story(k))console.warn('missing story',k)});
 keys=keys.filter(k=>I.story(k));
 if(!keys.length){then&&then();return}
 keys_reset();
 storyRun={keys,then,idx:0,timers:[],shown:0,total:0};
 mode='story';
 const el=$('story-screen');el.classList.remove('hidden','show');
 requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('show')));
 showStoryCard(0,true);
}
function keys_reset(){keys={};move={x:0,z:0};drag=null}
function showStoryCard(i,instant,keepShown){
 const R=storyRun;if(!R)return;
 R.timers.forEach(clearTimeout);R.timers=[];
 if(i>=R.keys.length){endStory();return}
 const key=R.keys[i],def=I.story(key),body=$('story-body'),prevShown=R.shown;
 const fill=()=>{
  if(!storyRun)return;
  R.idx=i;
  const img=storyImage(def),a=$('story-bg-a'),b=$('story-bg-b');
  const nextEl=storyLayer?a:b,curEl=storyLayer?b:a;
  const url=`url("${encodeURI(img)}")`;
  if(nextEl.style.backgroundImage!==url||!nextEl.classList.contains('on')){
   nextEl.style.backgroundImage=url;nextEl.classList.add('on');curEl.classList.remove('on');storyLayer=storyLayer?0:1}
  if(def.music)setAudio(def.music);
  $('story-kicker').textContent=I.pick(def.kicker);
  const ti=$('story-title'),su=$('story-sub'),q=$('story-quote'),box=$('story-paras');
  ti.textContent=def.title?I.pick(def.title):'';ti.classList.toggle('hidden',!def.title);
  su.textContent=def.sub?I.pick(def.sub):'';su.classList.toggle('hidden',!def.sub);
  box.innerHTML='';q.textContent='';q.classList.remove('on');
  const paras=def.paras?I.pick(def.paras):[];
  R.total=paras.length||1;R.shown=keepShown?Math.min(prevShown,R.total):0;
  paras.forEach((tx,n)=>{const p=document.createElement('p');p.className='sp';p.textContent=tx;box.appendChild(p);if(n<R.shown)p.classList.add('on')});
  if(def.quote){q.textContent=`“${I.pick(def.quote)}”`;if(keepShown&&R.shown>=1)q.classList.add('on')}
  body.classList.add('in');
  const last=i===R.keys.length-1;
  const setBtn=()=>{$('story-next').textContent=R.shown>=R.total?(last&&key==='ch1'?I.t('begin'):I.t('go')):I.t('next')};
  R.setBtn=setBtn;setBtn();
  /* reveal one paragraph at a time; a quote-only card shows the line, then moves on by itself */
  const reveal=()=>{
   if(!storyRun||R.idx!==i)return;
   if(def.quote&&!paras.length){q.classList.add('on');R.shown=1;setBtn();return}   /* waits for the player to press the button */
   const ps=box.querySelectorAll('.sp');
   if(R.shown<ps.length){ps[R.shown].classList.add('on');R.shown++;setBtn();if(R.shown<ps.length)R.timers.push(setTimeout(reveal,Math.min(4200,1700+ps[R.shown-1].textContent.length*26)))}
  };
  if(!keepShown||R.shown<R.total)R.timers.push(setTimeout(reveal,instant?900:600));
 };
 if(instant)fill();else{body.classList.remove('in');R.timers.push(setTimeout(fill,650))}
}
function storyNext(){
 const R=storyRun;if(!R)return;
 const def=I.story(R.keys[R.idx]);
 if(R.shown<R.total&&!(def.quote&&!def.paras)){   /* first tap: show the rest of the text at once */
  R.timers.forEach(clearTimeout);R.timers=[];
  document.querySelectorAll('#story-paras .sp').forEach(p=>p.classList.add('on'));R.shown=R.total;R.setBtn&&R.setBtn();return}
 showStoryCard(R.idx+1);
}
function endStory(){
 const R=storyRun;if(!R)return;
 storyRun=null;R.timers.forEach(clearTimeout);
 try{R.then&&R.then()}catch(err){console.error(err)}
 if(mode==='story')mode='playing';
 const el=$('story-screen');el.classList.remove('show');
 setTimeout(()=>{if(!storyRun){el.classList.add('hidden');$('story-body').classList.remove('in')}},900);
}
window.addEventListener('DOMContentLoaded',setup);window.addEventListener('DOMContentLoaded',setupSettings);

/* ---------- balanced line breaks for the gold quotes / titles (no 1-3 word orphan lines) ---------- */
(function(){
 const SEL=['#result-quote','#story-quote','#dialog-title','#story-title','#result-title'];
 const native=window.CSS&&CSS.supports&&CSS.supports('text-wrap','balance');
 const memo=new WeakMap();
 function balance(el){
  if(!el||!el.offsetParent&&getComputedStyle(el).position!=='fixed')return;
  const cs=getComputedStyle(el),txt=el.textContent;
  const key=txt+'|'+(el.parentElement?el.parentElement.clientWidth:0)+'|'+cs.fontSize;
  if(memo.get(el)===key)return;
  el.style.maxWidth='';el.style.marginLeft=el.style.marginRight='';
  const lh=parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.4;
  const padV=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)+parseFloat(cs.borderTopWidth)+parseFloat(cs.borderBottomWidth);
  const extra=cs.boxSizing==='border-box'?parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight)+parseFloat(cs.borderLeftWidth)+parseFloat(cs.borderRightWidth):0;
  const rows=()=>Math.round((el.getBoundingClientRect().height-padV)/lh);
  const n=rows();memo.set(el,key);if(n<2)return;
  const content=el.getBoundingClientRect().width-extra;let lo=content*.4,hi=content;
  for(let i=0;i<14;i++){const mid=(lo+hi)/2;el.style.maxWidth=(mid+extra)+'px';if(rows()>n)lo=mid;else hi=mid}
  el.style.maxWidth=(hi+extra+1)+'px';
  if(cs.textAlign==='center'||(el.parentElement&&getComputedStyle(el.parentElement).textAlign==='center'))el.style.marginLeft=el.style.marginRight='auto';
 }
 let queued=false;
 function run(){queued=false;if(native)return;SEL.forEach(s=>document.querySelectorAll(s).forEach(balance))}
 function queue(){if(!queued){queued=true;requestAnimationFrame(run)}}
 window.addEventListener('resize',()=>{SEL.forEach(s=>document.querySelectorAll(s).forEach(e=>memo.delete(e)));queue()});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{SEL.forEach(s=>document.querySelectorAll(s).forEach(e=>memo.delete(e)));queue()});
 new MutationObserver(queue).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','hidden']});
})();
