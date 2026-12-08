import * as THREE from "three";

const $ = (id) => document.getElementById(id);
const canvas = $("world");
const ui = {
  intro: $("intro-screen"), loading: $("loading-screen"), hud: $("hud"), game: $("game-ui"),
  objective: $("objective-text"), interact: $("interact-hint"), interactLabel: $("interact-label"),
  dialogue: $("dialogue-panel"), title: $("dialogue-title"), text: $("dialogue-text"),
  choices: $("choice-list"), tag: $("dialogue-tag"), count: $("dialogue-count"),
  pause: $("pause-panel"), journal: $("journal-panel"), ending: $("ending-screen"),
  toast: $("toast"), chapter: $("chapter-label"), chapterFlash: $("chapter-flash")
};

const SAVE_KEY = "forgotten-island-save-v1";
const RESULT_KEY = "forgotten-island-result-v1";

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
      {label:"ขอโทษ แม้ยังไม่รู้ว่าทำอะไร",scores:{empathy:2,care:1},flag:"apologized_child",memory:"คุณกล่าวขอโทษต่อความรู้สึกที่ยังอธิบายไม่ได้"}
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
  {id:"keeper",name:"The Lighthouse Keeper",thai:"ผู้เฝ้าประภาคาร",desc:"คุณมักมองเห็นความต้องการของคนอื่นก่อนความต้องการของตัวเอง คุณเป็นคนที่ใครหลายคนพึ่งพาได้ แต่บางครั้งการเป็นแสงสว่างให้คนอื่นก็ทำให้คุณลืมถามตัวเองว่ากำลังเหนื่อยแค่ไหน การดูแลใครสักคนไม่จำเป็นต้องหมายถึงการแบกทุกอย่างไว้คนเดียว",quote:"บางครั้ง คนที่คอยนำทางให้ทุกคน ก็สมควรได้รับการนำทางเช่นกัน",trait:"The Guiding Soul"},
  {id:"truth",name:"The Truth Seeker",thai:"ผู้ค้นหาความจริง",desc:"คุณไม่ค่อยพอใจกับคำอธิบายที่ผิวเผิน คุณอยากรู้ว่าอะไรอยู่เบื้องหลัง และยอมเผชิญความจริงที่ไม่สบายใจเพื่อให้เข้าใจสิ่งต่าง ๆ มากขึ้น แต่การค้นหาคำตอบทุกเรื่องอาจทำให้คุณเหนื่อยกับสิ่งที่ไม่มีคำตอบชัดเจน",quote:"ความจริงอาจไม่ได้ทำให้ทุกอย่างง่ายขึ้น แต่มันทำให้คุณเลือกได้ด้วยความเข้าใจ",trait:"The Curious Soul"},
  {id:"voyager",name:"The Endless Voyager",thai:"นักเดินทางไร้จุดหมาย",desc:"คุณให้ความสำคัญกับอิสระและการกำหนดเส้นทางของตัวเอง คุณไม่ชอบให้ใครตัดสินแทน และพร้อมเริ่มใหม่เมื่อรู้สึกว่าทางเดิมไม่ใช่ตัวคุณอีกต่อไป ระวังเพียงอย่าให้การเดินหน้าตลอดเวลา กลายเป็นวิธีหลีกเลี่ยงสิ่งที่ยังต้องเผชิญ",quote:"อิสระไม่ใช่การไม่มีที่ให้กลับไป แต่คือการเลือกได้ว่าจะกลับเมื่อไร",trait:"The Free Soul"},
  {id:"shadow",name:"The Forgotten Shadow",thai:"เงาที่ถูกลืม",desc:"คุณอาจเก็บความรู้สึกบางอย่างไว้ลึกกว่าที่คนอื่นมองเห็น คุณสังเกตสิ่งรอบตัวและระมัดระวังการเปิดเผยด้านในของตัวเอง การปกป้องหัวใจไม่ใช่เรื่องผิด แต่บางครั้งการให้ใครสักคนได้เห็นตัวตนจริง ๆ ก็ไม่ได้ทำให้คุณอ่อนแอลง",quote:"สิ่งที่ถูกซ่อนไว้ไม่ได้หายไป และการมองมันตรง ๆ อาจเป็นจุดเริ่มต้น",trait:"The Hidden Soul"},
  {id:"guardian",name:"The Last Guardian",thai:"ผู้พิทักษ์คนสุดท้าย",desc:"คุณให้คุณค่ากับความผูกพัน ความทรงจำ และสิ่งที่เคยมีความหมาย คุณมักพยายามรักษาสิ่งสำคัญเอาไว้ แม้สถานการณ์จะเปลี่ยนไปแล้วก็ตาม อย่าลืมว่าการปล่อยมือในบางครั้ง ไม่ได้แปลว่าคุณไม่เคยรักหรือใส่ใจ",quote:"การปกป้องบางสิ่ง อาจหมายถึงการยอมให้มันเดินทางต่อ",trait:"The Caring Soul"},
  {id:"wanderer",name:"The Quiet Wanderer",thai:"ผู้เดินทางเงียบงัน",desc:"คุณเป็นคนที่ชอบสังเกตและใช้เวลาอยู่กับความคิดของตัวเอง คุณอาจไม่รีบตอบสนองต่อทุกสิ่ง แต่เมื่อเลือกแล้วก็มักมีเหตุผลในแบบของคุณ การเงียบไม่ได้แปลว่าไม่รู้สึก และการอยู่คนเดียวก็ไม่จำเป็นต้องหมายถึงความโดดเดี่ยว",quote:"แม้ไม่มีใครได้ยินเสียงของคุณ เส้นทางที่คุณเลือกก็ยังมีความหมาย",trait:"The Quiet Soul"},
  {id:"awakener",name:"The Unwritten Self",thai:"ตัวตนที่ยังเขียนไม่จบ",desc:"คำตอบของคุณไม่ได้เอนเอียงไปในทิศทางเดียว คุณปรับตัวตามสถานการณ์และมองเห็นหลายด้านของเรื่องเดียวกัน บางคนอาจเรียกสิ่งนี้ว่าความไม่แน่นอน แต่บางครั้งมันคือความสามารถในการไม่ยึดติดกับภาพจำเดิมของตัวเอง",quote:"คุณไม่จำเป็นต้องเป็นคนเดิมในทุกบทของชีวิต",trait:"The Unwritten Soul"}
];

const initialState = () => ({
  version:1, started:false, completed:false, chapter:1, position:{x:0,z:10},
  scores:{empathy:0,curiosity:0,courage:0,trust:0,independence:0,rationality:0,care:0,honesty:0},
  choices:{}, flags:[], memories:[], discovered:[], lastScenario:null
});

let state = initialState();
let scene, camera, renderer, clock, player, worldGroup, interactables=[];
let move={x:0,z:0}, keys={}, yaw=0, pitch=.22, cameraDistance=6.5, nearest=null;
let gameMode="intro", activeScenario=null, toastTimer=null, lastAutoSave=0, isMobile=false;
const raycaster = new THREE.Raycaster();
const tempV = new THREE.Vector3();

function saveGame(){
  try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));}catch(e){showToast("ไม่สามารถบันทึกในอุปกรณ์นี้ได้");}
}
function loadGame(){
  try{const raw=localStorage.getItem(SAVE_KEY);if(!raw)return null;const s=JSON.parse(raw);return s&&s.version===1?s:null;}catch(e){return null;}
}
function showToast(message){
  ui.toast.textContent=message;ui.toast.classList.remove("hidden");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>ui.toast.classList.add("hidden"),2400);
}
function setObjective(text){ui.objective.textContent=text;}
function showChapter(number,title){
  ui.chapter.textContent=`CHAPTER ${["I","II","III","IV"][number-1]} · ${title.toUpperCase()}`;
  ui.chapterFlash.innerHTML=`<span>CHAPTER ${["I","II","III","IV"][number-1]}</span><strong>${title.toUpperCase()}</strong>`;
  ui.chapterFlash.classList.remove("hidden");
  setTimeout(()=>ui.chapterFlash.classList.add("hidden"),3400);
}
function makeMat(color,roughness=1){return new THREE.MeshStandardMaterial({color,roughness});}
function addMesh(parent,geometry,material,x,y,z,cast=true){
  const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;parent.add(m);return m;
}
function createTree(x,z,scale=1,dead=false){
  const group=new THREE.Group();group.position.set(x,0,z);group.scale.setScalar(scale);
  const trunk=addMesh(group,new THREE.CylinderGeometry(.13,.22,2.4,7),makeMat(dead?0x393a35:0x70533c),0,1.2,0);
  const leafMat=makeMat(dead?0x343d3b:0x47765f);
  if(!dead){
    addMesh(group,new THREE.ConeGeometry(1.15,2.5,7),leafMat,0,2.8,0);
    addMesh(group,new THREE.ConeGeometry(.9,2.1,7),leafMat,0,3.8,0);
  }else{
    for(let i=0;i<4;i++){let b=addMesh(group,new THREE.CylinderGeometry(.035,.08,1.6,5),makeMat(0x514b43),0,2.2,0);b.rotation.z=(i-1.5)*.55;b.rotation.x=(i-1.5)*.24;}
  }
  worldGroup.add(group);return group;
}
function createRock(x,z,s=1,color=0x7b8580){
  const rock=addMesh(worldGroup,new THREE.DodecahedronGeometry(s,0),makeMat(color),x,s*.55,z);
  rock.rotation.set(Math.random(),Math.random(),Math.random());rock.scale.set(1,.65,.9);return rock;
}
function createLamp(x,z){
  const g=new THREE.Group();g.position.set(x,0,z);
  addMesh(g,new THREE.CylinderGeometry(.06,.09,2,7),makeMat(0x5d4c39),0,1,0);
  addMesh(g,new THREE.SphereGeometry(.22,10,8),new THREE.MeshStandardMaterial({color:0xffdba0,emissive:0xffb64c,emissiveIntensity:1.6}),0,2.1,0);
  const light=new THREE.PointLight(0xffc879,1.1,7);light.position.set(0,2.2,0);g.add(light);worldGroup.add(g);
}
function createBuilding(x,z,w,d,h,color,roofColor){
  const g=new THREE.Group();g.position.set(x,0,z);
  addMesh(g,new THREE.BoxGeometry(w,h,d),makeMat(color),0,h/2,0);
  addMesh(g,new THREE.ConeGeometry(Math.max(w,d)*.78,h*.55,4),makeMat(roofColor),0,h+.25,0).rotation.y=Math.PI/4;
  const door=addMesh(g,new THREE.BoxGeometry(.8,1.5,.12),makeMat(0x453a32),0,.75,d/2+.07);
  for(let side of [-1,1])addMesh(g,new THREE.BoxGeometry(.55,.65,.12),makeMat(0x9ab3aa),side*w*.27, h*.62,d/2+.08);
  worldGroup.add(g);return g;
}
function addInteractable(id,label,x,z,scenarioId,color=0xd9c39a){
  const group=new THREE.Group();group.position.set(x,0,z);
  const halo=new THREE.Mesh(new THREE.TorusGeometry(.58,.035,8,36),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.8}));
  halo.rotation.x=Math.PI/2;halo.position.y=.08;group.add(halo);
  const orb=new THREE.Mesh(new THREE.OctahedronGeometry(.19,0),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.8,roughness:.35}));
  orb.position.y=1.1;group.add(orb);
  const light=new THREE.PointLight(color,1.0,4);light.position.y=1.1;group.add(light);
  group.userData={id,label,scenarioId,halo,orb};
  worldGroup.add(group);interactables.push(group);return group;
}
function createPlayer(){
  const g=new THREE.Group();
  const coat=makeMat(0x344b4d), skin=makeMat(0xd2ad8d), dark=makeMat(0x263036), hair=makeMat(0x302d2b);
  const torso=addMesh(g,new THREE.CapsuleGeometry(.34,.72,4,8),coat,0,1.25,0);
  torso.scale.set(.9,1,.65);
  addMesh(g,new THREE.SphereGeometry(.25,12,10),skin,0,2.05,0);
  addMesh(g,new THREE.SphereGeometry(.26,12,8),hair,0,2.2,-.04).scale.set(1,.65,1);
  // simple hair silhouette and backpack
  addMesh(g,new THREE.BoxGeometry(.42,.42,.22),dark,0,1.22,-.26);
  const limbs=[];
  for(let side of [-1,1]){
    const arm=addMesh(g,new THREE.CapsuleGeometry(.095,.52,3,6),coat,side*.42,1.3,0);arm.rotation.z=side*.12;limbs.push(arm);
    const leg=addMesh(g,new THREE.CapsuleGeometry(.12,.56,3,6),dark,side*.17,.47,0);limbs.push(leg);
    addMesh(g,new THREE.SphereGeometry(.13,8,6),makeMat(0x8c7460),side*.17,.12,.08);
  }
  g.userData.limbs=limbs;g.position.set(state.position.x,0,state.position.z);worldGroup.add(g);return g;
}
function buildWorld(){
  worldGroup=new THREE.Group();scene.add(worldGroup);
  const sand=makeMat(0xc5b58f), grass=makeMat(0x63836d), deepGrass=makeMat(0x405f55), waterMat=new THREE.MeshStandardMaterial({color:0x316c78,roughness:.35,metalness:.12});
  // Water plane and island mound
  const water=addMesh(worldGroup,new THREE.PlaneGeometry(260,260),waterMat,0,-.45,0,false);water.rotation.x=-Math.PI/2;
  const island=addMesh(worldGroup,new THREE.CylinderGeometry(28,34,3.4,48,1),sand,0,-1.8,0);island.scale.z=.88;
  const top=addMesh(worldGroup,new THREE.CylinderGeometry(27,29,1.5,48,1),grass,0,-.05,0);top.scale.z=.88;
  // Beach ring
  const beach=addMesh(worldGroup,new THREE.CylinderGeometry(29,30,0.25,48),sand,0,-.65,0);beach.scale.z=.88;
  // gentle hills
  for(let i=0;i<13;i++){const a=i/13*Math.PI*2;const r=12+Math.random()*8;const hill=addMesh(worldGroup,new THREE.SphereGeometry(1,12,8),makeMat(i%2?0x587763:0x6d8b70),Math.cos(a)*r,.15,Math.sin(a)*r);hill.scale.set(5+Math.random()*3,1.4+Math.random()*1.5,4+Math.random()*2);}
  // sand paths via flattened stones
  for(let i=0;i<35;i++){let a=Math.random()*Math.PI*2,r=8+Math.random()*19;createRock(Math.cos(a)*r,Math.sin(a)*r,.25+Math.random()*.4,i%3?0x9b9a80:0x7d8a82);}
  // trees and foliage
  for(let i=0;i<55;i++){let a=Math.random()*Math.PI*2,r=11+Math.random()*14;let x=Math.cos(a)*r,z=Math.sin(a)*r*.88;if(Math.hypot(x,z)<10)continue;createTree(x,z,.65+Math.random()*.75,false);}
  // darker forest grove
  for(let i=0;i<22;i++){let a=Math.random()*Math.PI*2,r=8+Math.random()*7;createTree(-10+Math.cos(a)*r, -7+Math.sin(a)*r,.7+Math.random()*.65,true);}
  // cabin and lighthouse
  createBuilding(-12,-3,5,4,3.2,0x8b806b,0x554a43);
  createBuilding(13,-13,4,3.5,3,0x716d61,0x45494a);
  const tower=new THREE.Group();tower.position.set(16,0,13);
  addMesh(tower,new THREE.CylinderGeometry(1.15,1.7,10,12),makeMat(0xc5c0a9),0,5,0);
  addMesh(tower,new THREE.CylinderGeometry(1.3,1.3,.5,12),makeMat(0x414c4d),0,10.2,0);
  addMesh(tower,new THREE.ConeGeometry(1.55,1.4,8),makeMat(0x6b5145),0,11.1,0);
  const beacon=new THREE.PointLight(0xffd69b,2.3,35);beacon.position.set(0,10,0);tower.add(beacon);
  worldGroup.add(tower);
  for(let i=0;i<8;i++){let a=i/8*Math.PI*2;createLamp(Math.cos(a)*17,Math.sin(a)*17);}
  // landmarks
  createRock(3,-17,2,0x59645f);createRock(5,-18,1.4,0x59645f);
  createRock(-18,11,2.2,0x59645f);createRock(-20,10,1.4,0x59645f);
  // small dock
  const dock=addMesh(worldGroup,new THREE.BoxGeometry(5,.25,2.2),makeMat(0x725b43),-4,0,23);dock.rotation.y=.1;
  // subtle flowers
  for(let i=0;i<50;i++){let a=Math.random()*Math.PI*2,r=7+Math.random()*18;let f=addMesh(worldGroup,new THREE.SphereGeometry(.08,6,5),makeMat([0xe7d6a6,0xd7a5a1,0xb3c6a9][i%3]),Math.cos(a)*r,.22,Math.sin(a)*r*.88,false);f.scale.y=1.4;}
  // scenario locations; all objects are original procedural geometry
  addInteractable("shell","เปลือกหอยที่มีเสียง",0,17,"beach_voice",0xe9d7ad);
  addInteractable("bottle","ขวดแก้วบนชายหาด",-7,18,"washed_letter",0xd9c39a);
  addInteractable("stranger","คนแปลกหน้าริมน้ำ",7,20,"stranger",0xd9c39a);
  addInteractable("path","ทางแยกในป่า",-12,-8,"forest_path",0xb6c9a4);
  addInteractable("doll","ตุ๊กตาใต้ต้นไม้",-17,-2,"broken_doll",0xb6c9a4);
  addInteractable("cabin","กระท่อมร้าง",-12,-1,"locked_cabin",0xb6c9a4);
  addInteractable("mirror","กระจกในบ้าน",13,-12,"mirror",0x9bb8c3);
  addInteractable("tape","เครื่องเล่นเทป",9,-16,"voice_recording",0x9bb8c3);
  addInteractable("door","ประตูใต้พื้น",16,-8,"door_beneath",0x9bb8c3);
  addInteractable("child","เด็กปลายทางเดิน",-2,-17,"memory_child",0x9bb8c3);
  addInteractable("keeper","ผู้เฝ้าประภาคาร",16,10,"lighthouse_keeper",0xd9c39a);
  addInteractable("final","กล่องความทรงจำ",16,15,"final_choice",0xf1d8a3);
}
function init3D(){
  scene=new THREE.Scene();scene.background=new THREE.Color(0x9bb5ad);scene.fog=new THREE.FogExp2(0x9bb5ad,.012);
  camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,350);
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
  const hemi=new THREE.HemisphereLight(0xe2f0e8,0x5c6357,2.0);scene.add(hemi);
  const sun=new THREE.DirectionalLight(0xffe5bc,2.4);sun.position.set(-25,35,15);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-45;sun.shadow.camera.right=45;sun.shadow.camera.top=45;sun.shadow.camera.bottom=-45;scene.add(sun);
  buildWorld();player=createPlayer();clock=new THREE.Clock();
  resize();window.addEventListener("resize",resize);
  animate();
}
function resize(){
  if(!renderer)return;
  const width=Math.max(1,document.documentElement.clientWidth||window.innerWidth);
  const height=Math.max(1,window.visualViewport?.height||document.documentElement.clientHeight||window.innerHeight);
  camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setSize(width,height,false);
}
window.addEventListener("orientationchange",()=>{requestAnimationFrame(()=>requestAnimationFrame(resize));});
window.visualViewport?.addEventListener("resize",resize);
function animate(){
  requestAnimationFrame(animate);if(!renderer||!scene)return;
  const dt=Math.min(clock.getDelta(),.04);
  if(gameMode==="playing")updatePlayer(dt);
  if(player){
    const target=new THREE.Vector3(player.position.x,1.45,player.position.z);
    const offset=new THREE.Vector3(Math.sin(yaw)*cameraDistance,2.8+pitch*4,Math.cos(yaw)*cameraDistance);
    const desired=target.clone().add(offset);
    camera.position.lerp(desired,.11);camera.lookAt(target);
  }
  // floating memories
  const t=performance.now()*.001;
  for(const o of interactables){o.userData.orb.position.y=1.1+Math.sin(t*1.6+o.position.x)*.12;o.userData.halo.rotation.z=t*.35;}
  if(gameMode==="playing"&&performance.now()-lastAutoSave>8000){state.position={x:player.position.x,z:player.position.z};saveGame();lastAutoSave=performance.now();}
  renderer.render(scene,camera);
}
function updatePlayer(dt){
  if(!player)return;
  const forward=-(keys.KeyW||keys.ArrowUp?1:0)+(keys.KeyS||keys.ArrowDown?1:0)+move.z;
  const strafe=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+move.x;
  const inputLen=Math.hypot(forward,strafe);
  if(inputLen>.08){
    const f=forward/inputLen,s=strafe/inputLen;
    const dx=Math.sin(yaw)*f+Math.cos(yaw)*s;
    const dz=Math.cos(yaw)*f-Math.sin(yaw)*s;
    const speed=keys.ShiftLeft||keys.ShiftRight?7.2:4.4;
    player.position.x+=dx*speed*dt;player.position.z+=dz*speed*dt;
    const desiredRot=Math.atan2(dx,dz);player.rotation.y=THREE.MathUtils.lerp(player.rotation.y,desiredRot,.18);
    const swing=Math.sin(performance.now()*.012)*.42;
    player.userData.limbs[0].rotation.x=swing;player.userData.limbs[1].rotation.x=-swing;
    player.userData.limbs[2].rotation.x=-swing;player.userData.limbs[3].rotation.x=swing;
  }else{player.userData.limbs.forEach(l=>l.rotation.x=THREE.MathUtils.lerp(l.rotation.x,0,.2));}
  // Island boundary
  const radius=Math.hypot(player.position.x,player.position.z);
  if(radius>26){player.position.x*=26/radius;player.position.z*=26/radius;}
  nearest=null;let min=3.2;
  for(const obj of interactables){
    const d=player.position.distanceTo(obj.position);
    if(d<min&&!state.discovered.includes(obj.userData.id)){min=d;nearest=obj;}
  }
  if(nearest){ui.interact.classList.remove("hidden");ui.interactLabel.textContent=nearest.userData.label;}
  else ui.interact.classList.add("hidden");
}
function startGame(fromSave=false){
  ui.intro.classList.add("hidden");ui.loading.classList.remove("hidden");
  setTimeout(()=>{
    ui.loading.classList.add("hidden");ui.hud.classList.remove("hidden");ui.game.classList.remove("hidden");
    gameMode="playing";
    if(fromSave){const s=loadGame();if(s){state=s;player.position.set(state.position.x,0,state.position.z);}}
    else{state=initialState();state.started=true;player.position.set(0,0,10);saveGame();}
    updateChapterForProgress();showToast("เกาะแห่งนี้เงียบกว่าที่คิด...");
    if(!fromSave)showChapter(1,"The Shore");
    updateObjective();
  },650);
}
function updateObjective(){
  const completed=Object.keys(state.choices).length;
  if(completed<3)setObjective("สำรวจชายหาดและค้นหาสิ่งที่ถูกทิ้งไว้");
  else if(completed<7)setObjective("เดินลึกเข้าไปในป่า");
  else if(completed<10)setObjective("ค้นหาความทรงจำที่ถูกซ่อน");
  else if(completed<12)setObjective("ไปยังประภาคาร");
  else setObjective("เผชิญหน้ากับความทรงจำสุดท้าย");
}
function updateChapterForProgress(){
  const n=Object.keys(state.choices).length;
  const chapter=n<3?1:n<7?2:n<10?3:4;
  state.chapter=chapter;
  const names=["THE SHORE","THE WHISPERS","THE TRUTH","THE LAST LIGHT"];
  ui.chapter.textContent=`CHAPTER ${["I","II","III","IV"][chapter-1]} · ${names[chapter-1]}`;
}
function interact(){
  if(gameMode!=="playing"||!nearest)return;
  const id=nearest.userData.scenarioId;
  const scenario=scenarios.find(s=>s.id===id);
  if(!scenario)return;
  if(state.choices[id]){showToast("คุณเคยเผชิญหน้ากับความทรงจำนี้แล้ว");return;}
  const expected=state.chapter;
  if(scenario.chapter>expected){showToast("บางอย่างยังไม่พร้อมให้คุณเข้าไป");return;}
  activeScenario=scenario;gameMode="dialogue";
  ui.interact.classList.add("hidden");ui.dialogue.classList.remove("hidden");
  ui.tag.textContent=scenario.tag;ui.count.textContent=`MEMORY ${Object.keys(state.choices).length+1} / ${scenarios.length}`;
  ui.title.textContent=scenario.title;ui.text.textContent=scenario.text;ui.choices.innerHTML="";
  scenario.choices.forEach((choice,i)=>{
    const b=document.createElement("button");b.className="choice-button";
    const letter=String.fromCharCode(65+i);
    b.innerHTML=`<span class="choice-letter">${letter}</span>${escapeHtml(choice.label)}`;
    b.addEventListener("click",()=>chooseAnswer(choice,letter));ui.choices.appendChild(b);
  });
}
function escapeHtml(str){return String(str).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function chooseAnswer(choice,letter){
  if(!activeScenario)return;
  for(const [k,v] of Object.entries(choice.scores))state.scores[k]=(state.scores[k]||0)+v;
  state.choices[activeScenario.id]=letter;
  state.flags.push(choice.flag);state.memories.push(choice.memory);
  const obj=interactables.find(o=>o.userData.scenarioId===activeScenario.id);
  if(obj){state.discovered.push(obj.userData.id);obj.visible=false;}
  ui.dialogue.classList.add("hidden");activeScenario=null;gameMode="playing";
  saveGame();updateObjective();
  const count=Object.keys(state.choices).length;
  if(count===3){state.chapter=2;updateChapterForProgress();showChapter(2,"The Whispers");scene.fog.color.setHex(0x71827a);scene.fog.density=.018;scene.background.setHex(0x71827a);}
  if(count===7){state.chapter=3;updateChapterForProgress();showChapter(3,"The Truth");scene.fog.color.setHex(0x4b5558);scene.fog.density=.026;scene.background.setHex(0x4b5558);showToast("คุณเริ่มรู้สึกว่าเกาะแห่งนี้คุ้นเคยเกินไป");}
  if(count===10){state.chapter=4;updateChapterForProgress();showChapter(4,"The Last Light");scene.fog.color.setHex(0x252f36);scene.fog.density=.032;scene.background.setHex(0x252f36);}
  if(count>=scenarios.length){finishGame();return;}
  if(count===3||count===7||count===10)showToast("บางอย่างในเกาะเปลี่ยนไป...");
  else showToast("ความทรงจำถูกบันทึกแล้ว");
  saveGame();
}
function determineEnding(){
  const s=state.scores;
  const values=Object.entries(s).sort((a,b)=>b[1]-a[1]);
  const top=values[0][0], second=values[1][0];
  // Use combined behavioral patterns and final choice, not a single answer.
  if((s.empathy+s.care)>=s.independence+3 && (s.trust+s.empathy)>=s.curiosity)return endings[0];
  if(s.curiosity+s.rationality>=s.empathy+s.care+2)return endings[1];
  if(s.independence>=s.empathy+2 && s.courage>=s.trust)return endings[2];
  if(s.trust+s.care+s.empathy>=s.independence+3)return endings[4];
  if(s.rationality+s.independence>=s.empathy+s.trust+2)return endings[5];
  if(s.courage+s.curiosity>=s.trust+2 && state.flags.includes("broke_mirror"))return endings[3];
  if(top==="curiosity"||second==="curiosity")return endings[1];
  if(top==="empathy"||top==="care")return endings[0];
  if(top==="independence")return endings[2];
  return endings[6];
}
function finishGame(){
  gameMode="ending";state.completed=true;const ending=determineEnding();state.ending=ending.id;saveGame();
  ui.hud.classList.add("hidden");ui.game.classList.add("hidden");ui.ending.classList.remove("hidden");
  const index=endings.findIndex(e=>e.id===ending.id)+1;
  $("ending-number").textContent=`ENDING ${String(index).padStart(2,"0")} · YOUR ISLAND`;
  $("ending-title").textContent=ending.name;$("ending-subtitle").textContent=ending.thai;
  $("ending-description").textContent=ending.desc;$("ending-quote").textContent=`“${ending.quote}”`;
  const topTraits=Object.entries(state.scores).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const names={empathy:"Empathy",curiosity:"Curiosity",courage:"Courage",trust:"Trust",independence:"Independence",rationality:"Rationality",care:"Care",honesty:"Honesty"};
  $("result-traits").innerHTML=topTraits.map(([k])=>`<span class="trait-chip">${names[k]||k}</span>`).join("");
  const payload={id:ending.id,name:ending.name,thai:ending.thai,desc:ending.desc,quote:ending.quote,traits:topTraits.map(([k])=>names[k]||k)};
  localStorage.setItem(RESULT_KEY,JSON.stringify(payload));
  document.body.classList.add("finished");
}
function resultPayload(){
  const raw=localStorage.getItem(RESULT_KEY);if(raw)return JSON.parse(raw);
  const e=endings.find(x=>x.id===state.ending);return e?{id:e.id,name:e.name,thai:e.thai,desc:e.desc,quote:e.quote,traits:[]}:null;
}
function shareUrl(){
  const p=resultPayload();if(!p)return location.href;
  const encoded=btoa(unescape(encodeURIComponent(JSON.stringify(p))));
  return `${location.origin}${location.pathname}?result=${encodeURIComponent(encoded)}`;
}
function downloadCard(){
  const p=resultPayload();if(!p)return;
  const c=document.createElement("canvas");c.width=1200;c.height=1500;const ctx=c.getContext("2d");
  const grad=ctx.createLinearGradient(0,0,1200,1500);grad.addColorStop(0,"#15252b");grad.addColorStop(.55,"#263b3d");grad.addColorStop(1,"#0c171d");ctx.fillStyle=grad;ctx.fillRect(0,0,1200,1500);
  // Original decorative lighthouse / horizon illustration, drawn procedurally.
  ctx.fillStyle="rgba(220,202,162,.08)";ctx.beginPath();ctx.arc(880,380,260,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#c9c0a9";ctx.fillRect(845,240,70,420);ctx.fillStyle="#73584b";ctx.beginPath();ctx.moveTo(820,245);ctx.lineTo(940,245);ctx.lineTo(880,165);ctx.closePath();ctx.fill();
  ctx.fillStyle="rgba(234,211,161,.45)";ctx.beginPath();ctx.moveTo(880,260);ctx.lineTo(1180,90);ctx.lineTo(1180,440);ctx.closePath();ctx.fill();
  ctx.fillStyle="#d9c39a";ctx.font="600 28px Manrope, sans-serif";ctx.textAlign="center";ctx.fillText("FORGOTTEN ISLAND",600,160);
  ctx.fillStyle="#f0eee5";ctx.font="64px Georgia, serif";wrapCanvas(ctx,p.name,600,850,950,82);
  ctx.fillStyle="#d9c39a";ctx.font="38px Georgia, serif";ctx.fillText(p.thai||"",600,1010);
  ctx.fillStyle="#d4d9d2";ctx.font="26px sans-serif";wrapCanvas(ctx,p.desc,600,1090,900,42);
  ctx.fillStyle="#d9c39a";ctx.font="italic 28px Georgia, serif";wrapCanvas(ctx,`“${p.quote}”`,600,1290,900,42);
  ctx.fillStyle="#9ba8a1";ctx.font="18px Manrope, sans-serif";ctx.fillText("Kittiya Asaisart  ·  Thanathon Prayoonpranich",600,1430);
  const a=document.createElement("a");a.download="forgotten-island-result.png";a.href=c.toDataURL("image/png");a.click();
}
function wrapCanvas(ctx,text,x,y,maxWidth,lineHeight){
  const words=String(text).split(" ");let line="",yy=y;
  for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,yy);line=word;yy+=lineHeight;}else line=test;}
  if(line)ctx.fillText(line,x,yy);
}
async function shareResult(){
  const url=shareUrl();try{if(navigator.share){await navigator.share({title:"Forgotten Island — My Result",text:"ฉันค้นพบผลลัพธ์ของตัวเองจาก Forgotten Island แล้ว ลองเล่นดูสิ",url});}else{await navigator.clipboard.writeText(url);showToast("คัดลอกลิงก์ผลลัพธ์แล้ว");}}catch(e){try{await navigator.clipboard.writeText(url);showToast("คัดลอกลิงก์ผลลัพธ์แล้ว");}catch(_){showToast("ไม่สามารถแชร์จาก Browser นี้ได้");}}
}
function showSharedResult(payload){
  ui.intro.classList.add("hidden");ui.sharedResult=$("shared-result-screen");ui.sharedResult.classList.remove("hidden");
  $("shared-title").textContent=payload.name||"A Forgotten Story";$("shared-subtitle").textContent=payload.thai||"";
  $("shared-description").textContent=payload.desc||"";$("shared-quote").textContent=payload.quote?`“${payload.quote}”`:"";
  gameMode="shared";
}
function openJournal(){
  const list=$("journal-list");list.innerHTML="";
  if(!state.memories.length){list.innerHTML="<p class='muted'>ยังไม่มีบันทึกความทรงจำ</p>";}
  state.memories.forEach((m,i)=>{const d=document.createElement("div");d.className="journal-entry";d.innerHTML=`<strong>Memory ${String(i+1).padStart(2,"0")}</strong><p>${escapeHtml(m)}</p>`;list.appendChild(d);});
  ui.journal.classList.remove("hidden");gameMode="journal";
}
function pauseGame(){if(gameMode!=="playing")return;gameMode="paused";ui.pause.classList.remove("hidden");saveGame();}
function resumeGame(){ui.pause.classList.add("hidden");ui.journal.classList.add("hidden");gameMode="playing";}
function resetGame(){localStorage.removeItem(SAVE_KEY);localStorage.removeItem(RESULT_KEY);location.href=location.pathname;}
function setupControls(){
  window.addEventListener("keydown",e=>{
    keys[e.code]=true;
    if(e.code==="KeyE"||e.code==="Enter"){if(gameMode==="playing")interact();}
    if(e.code==="Escape"){if(gameMode==="playing")pauseGame();else if(gameMode==="paused")resumeGame();}
    if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code))e.preventDefault();
  });
  window.addEventListener("keyup",e=>keys[e.code]=false);
  window.addEventListener("blur",()=>{keys={};move={x:0,z:0};});

  // A short tap selects a visible memory; a drag rotates the camera.
  let dragging=false,lastX=0,lastY=0,startX=0,startY=0,activePointer=null,moved=false;
  const tapInteract=(clientX,clientY)=>{
    if(gameMode!=="playing"||!camera||!player)return;
    const rect=canvas.getBoundingClientRect();
    const pointer=new THREE.Vector2(((clientX-rect.left)/rect.width)*2-1,-((clientY-rect.top)/rect.height)*2+1);
    raycaster.setFromCamera(pointer,camera);
    const hits=raycaster.intersectObjects(interactables.filter(o=>o.visible),true);
    for(const hit of hits){
      let target=hit.object;
      while(target&&!target.userData?.scenarioId)target=target.parent;
      if(!target||player.position.distanceTo(target.position)>7.5)continue;
      if(state.discovered.includes(target.userData.id))continue;
      nearest=target;interact();return;
    }
  };
  canvas.style.touchAction="none";
  canvas.addEventListener("pointerdown",e=>{
    if(gameMode!=="playing")return;
    dragging=true;moved=false;activePointer=e.pointerId;
    lastX=startX=e.clientX;lastY=startY=e.clientY;
    try{canvas.setPointerCapture(e.pointerId);}catch(_){ }
  });
  canvas.addEventListener("pointermove",e=>{
    if(!dragging||e.pointerId!==activePointer||gameMode!=="playing")return;
    const dx=e.clientX-lastX,dy=e.clientY-lastY;
    if(Math.hypot(e.clientX-startX,e.clientY-startY)>8)moved=true;
    lastX=e.clientX;lastY=e.clientY;
    yaw-=dx*.004;
    // Dragging upward looks upward on both mouse and touch devices.
    pitch=THREE.MathUtils.clamp(pitch+dy*.002,-.1,.65);
  });
  const finishCanvasPointer=e=>{
    if(e.pointerId!==activePointer)return;
    if(dragging&&!moved&&e.pointerType!=="mouse")tapInteract(e.clientX,e.clientY);
    dragging=false;activePointer=null;
  };
  canvas.addEventListener("pointerup",finishCanvasPointer);
  canvas.addEventListener("pointercancel",()=>{dragging=false;activePointer=null;});
  canvas.addEventListener("lostpointercapture",()=>{dragging=false;activePointer=null;});

  $("new-game").addEventListener("click",()=>startGame(false));
  $("continue-game").addEventListener("click",()=>startGame(true));
  $("menu-button").addEventListener("click",pauseGame);
  $("resume-button").addEventListener("click",resumeGame);
  $("journal-button").addEventListener("click",openJournal);
  $("journal-close").addEventListener("click",()=>{ui.journal.classList.add("hidden");gameMode="paused";});
  $("save-title-button").addEventListener("click",()=>{saveGame();ui.pause.classList.add("hidden");ui.hud.classList.add("hidden");ui.game.classList.add("hidden");ui.intro.classList.remove("hidden");gameMode="intro";});
  $("download-result").addEventListener("click",downloadCard);
  $("share-result").addEventListener("click",shareResult);
  $("replay-game").addEventListener("click",resetGame);
  $("play-shared").addEventListener("click",resetGame);

  // Pointer-captured joystick works with touch, pen and mouse, including when the finger leaves its circle.
  const joy=$("joystick"),knob=$("joystick-knob");
  let joyPointer=null,center={x:0,y:0};
  joy.addEventListener("pointerdown",e=>{
    if(gameMode!=="playing")return;
    joyPointer=e.pointerId;
    const r=joy.getBoundingClientRect();center={x:r.left+r.width/2,y:r.top+r.height/2};
    try{joy.setPointerCapture(e.pointerId);}catch(_){ }
    e.preventDefault();
  });
  joy.addEventListener("pointermove",e=>{
    if(e.pointerId!==joyPointer)return;
    let dx=e.clientX-center.x,dy=e.clientY-center.y;
    const max=Math.max(24,joy.clientWidth*.34),len=Math.hypot(dx,dy);
    if(len>max){dx=dx/len*max;dy=dy/len*max;}
    knob.style.transform=`translate(${dx}px,${dy}px)`;
    move.x=dx/max;move.z=dy/max;e.preventDefault();
  });
  const releaseJoy=e=>{
    if(e&&e.pointerId!==joyPointer)return;
    joyPointer=null;move={x:0,z:0};knob.style.transform="translate(0,0)";
  };
  joy.addEventListener("pointerup",releaseJoy);joy.addEventListener("pointercancel",releaseJoy);joy.addEventListener("lostpointercapture",releaseJoy);
  $("mobile-interact").addEventListener("click",interact);
  isMobile=("ontouchstart" in window)||navigator.maxTouchPoints>0;
  if(isMobile)$("mobile-controls").classList.remove("hidden");
}
function init(){
  const params=new URLSearchParams(location.search);
  if(params.has("result")){
    try{const p=JSON.parse(decodeURIComponent(escape(atob(params.get("result")))));showSharedResult(p);}catch(e){ui.intro.classList.remove("hidden");}
  }else{
    const saved=loadGame();
    if(saved&&!saved.completed){$("continue-game").classList.remove("hidden");}
  }
  init3D();setupControls();
}
init();
