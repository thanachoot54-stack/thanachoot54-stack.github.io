// ฐานข้อมูลคำตอบของแชทบอท
const chatbotResponses = {
    'สมัครเรียน': {
        title: 'สมัครเรียน',
        message: 'ยินดีต้อนรับ! 📝 \n\nการสมัครเรียนของเราทำได้ง่าย:\n\n1. กรอกแบบฟอร์มสมัครออนไลน์\n2. ส่งเอกสารที่จำเป็น\n3. รอผลการคัดเลือก (ภายใน 7 วัน)\n4. ลงทะเบียนเรียน\n\nต้องการสมัครหรือมีคำถามเพิ่มเติม?',
        followUp: ['ต้องการเอกสารอะไร', 'อยากรู้ค่าเรียน', 'การสมัครออนไลน์']
    },
    'หลักสูตร': {
        title: 'หลักสูตรของเรา',
        message: 'เรามีหลักสูตรหลัก 3 สาขา 🎓\n\n📱 เทคโนโลยีสารสนเทศ\n- Web Development\n- Mobile Apps\n- Cloud Computing\n\n💼 บริหารธุรกิจ\n- การจัดการบริษัท\n- การตลาดและขาย\n- การเงิน\n\n🚀 นวัตกรรมดิจิทัล\n- สตาร์ทอัป\n- ธุรกิจออนไลน์\n- นวัตกรรมเทคโนโลยี\n\nสนใจหลักสูตรไหนเป็นพิเศษ?',
        followUp: ['เทคโนโลยีสารสนเทศ', 'บริหารธุรกิจ', 'นวัตกรรมดิจิทัล']
    },
    'ติดต่อ': {
        title: 'ติดต่อเรา',
        message: 'ติดต่อเราได้หลายวิธี 📞\n\n📍 ที่อยู่: เลขที่ 123 ถนนคณศาสตร์ กรุงเทพฯ 10330\n\n📞 โทรศัพท์: 02-2222-2222\n\n📧 อีเมล: info@gevallin.ac.th\n\n⏰ เวลาทำการ: จันทร์-ศุกร์ 8:30-17:00 น.\n\nเราพร้อมตอบคำถามของคุณ! 😊',
        followUp: ['สถานที่ตั้ง', 'ติดต่อทางโทรศัพท์']
    },
    'ทุนการศึกษา': {
        title: 'ทุนการศึกษา',
        message: 'ทุนการศึกษาที่เรามี 💰\n\n✨ ทุนปุ่มพระวิหาร (ความเป็นเลิศ)\n- 100% ค่าเรียน\n- สำหรับนักเรียนดีเด่นเท่านั้น\n\n✨ ทุนสนับสนุน (คุณประโยชน์)\n- 50% ค่าเรียน\n- สำหรับนักเรียนที่ผ่านเกณฑ์\n\n✨ ทุนเบียร์สคอลาร์\n- ให้กับนักเรียนจากพื้นที่ห่างไกล\n\nต้องการข้อมูลเพิ่มเติมหรือไม่?',
        followUp: ['เกณฑ์สมัครทุน', 'วิธีสั่งหน่วยจำนวนทุน']
    },
    'ต้องการเอกสารอะไร': {
        title: 'เอกสารที่ต้องการ',
        message: 'เอกสารที่ต้องเตรียม 📚\n\n✓ ใบประกาศนียบัตรเดิมไม่ว่าจะตรวจสอบ\n✓ ใบการรับรองเอกสาร\n✓ ศักยภาพทางโรค (หมอจากโรงพยาบาล)\n✓ ป.ป.ช (สำเนา 2 ชุด)\n✓ รูปถ่ายขาว-ดำ 4x6 (4 ใบ)\n\nแล้วบรรจุส่งให้เราตรวจสอบ\n\nมีข้อสงสัยเพิ่มเติมไหม?',
        followUp: ['กลับไปที่สมัครเรียน']
    },
    'อยากรู้ค่าเรียน': {
        title: 'ค่าเรียน',
        message: 'ค่าเรียนของเรา 💵\n\n📱 เทคโนโลยีสารสนเทศ: 45,000 บาท/ปี\n💼 บริหารธุรกิจ: 40,000 บาท/ปี\n🚀 นวัตกรรมดิจิทัล: 50,000 บาท/ปี\n\n✓ ค่าเรียนรายสัปดาห์ 500 - 800 บาท\n✓ มีการจ่ายแบบผ่อนชำระ\n✓ ลูกค้าเก่ามีส่วนลด 10%\n\nต้องการสอบถามเพิ่มเติมหรือไม่?',
        followUp: ['ทุนการศึกษา', 'วิธีชำระเงิน']
    },
    'เทคโนโลยีสารสนเทศ': {
        title: 'สาขาเทคโนโลยีสารสนเทศ',
        message: 'สาขาเทคโนโลยีสารสนเทศ 💻\n\nหลักสูตรประกอบไปด้วย:\n\n📌 ปีที่ 1: พื้นฐาน\n- Java Programming\n- Web Design\n- Database\n\n📌 ปีที่ 2: เฉพาะทาง\n- Web Development\n- Mobile Apps\n- Cloud Computing\n\n📌 ปีที่ 3: ทำโครงการจบ\n- Website ระบบสารสนเทศ\n- Mobile Application\n\nอยากทุนการศึกษาไหม?',
        followUp: ['ทุนการศึกษา', 'อยากรู้ค่าเรียน']
    },
    'เกี่ยวกับวิทยาลัย': {
        title: 'เกี่ยวกับวิทยาลัยของเรา',
        message: 'เกี่ยวกับวิทยาลัยของเรา 🏫\n\nวิทยาลัยเทคโนโลยีเกวลินบริหารธุรกิจ เป็นสถาบันการศึกษาชั้นนำ\nที่มี:\n\n✨ อาจารย์มืออาชีพจากศูนย์กลางธุรกิจ\n✨ ห้องเรียนพร้อมเทคโนโลยีสมัยใหม่\n✨ หลักสูตรระดับสากล\n✨ อัตราการจ้างงาน 95%\n✨ ทุนการศึกษามากมาย\n\nพร้อมเข้าร่วมกับเรา?',
        followUp: ['สมัครเรียน', 'หลักสูตร']
    },
    'กลับไปที่สมัครเรียน': {
        title: 'สมัครเรียน',
        message: 'ยินดีต้อนรับกลับ! 📝 \n\nการสมัครเรียนของเราทำได้ง่าย:\n\n1. กรอกแบบฟอร์มสมัครออนไลน์\n2. ส่งเอกสารที่จำเป็น\n3. รอผลการคัดเลือก (ภายใน 7 วัน)\n4. ลงทะเบียนเรียน\n\nต้องการสมัครหรือมีคำถามเพิ่มเติม?',
        followUp: ['ต้องการเอกสารอะไร', 'อยากรู้ค่าเรียน']
    }
};

// คำตอบเริ่มต้น
const defaultResponses = [
    'ขอบคุณที่ถาม! ฉันสามารถช่วยคุณเกี่ยวกับ: สมัครเรียน, หลักสูตร, ติดต่อเรา, หรือทุนการศึกษา 🎓',
    'น่าสนใจ! อยากรู้เรื่องไหนเพิ่มเติม? สมัครเรียน 📝 หลักสูตร 📚 ติดต่อเรา 📞 ทุนการศึกษา 💰',
    'ดีเลย! ฉันมีข้อมูลมากมายให้คุณ ลองเลือกจากหัวข้อที่น่าสนใจ 😊'
];

// สลับการแสดงผลแชทบอท
function toggleChat() {
    const chatbot = document.getElementById('chatbot');
    chatbot.classList.toggle('show');
    
    // โฟกัสไปที่ช่องป้อนเมื่อเปิด
    if (chatbot.classList.contains('show')) {
        setTimeout(() => {
            document.getElementById('userInput').focus();
        }, 100);
    }
}

// สลับเมนูนำทางบนมือถือ
function toggleNav() {
    const navLinks = document.querySelector('.nav-links');
    const toggleBtn = document.querySelector('.nav-toggle');
    if (!navLinks) return;

    const isOpen = navLinks.classList.contains('mobile-open');
    if (isOpen) {
        navLinks.classList.remove('mobile-open');
        navLinks.classList.add('mobile-collapsed');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    } else {
        navLinks.classList.add('mobile-open');
        navLinks.classList.remove('mobile-collapsed');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    }
}

// ส่งข้อความจากช่องป้อน
function sendMessageFromInput() {
    const userInput = document.getElementById('userInput');
    const message = userInput.value.trim();
    
    if (message.length > 0) {
        sendMessage(message);
        userInput.value = '';
    }
}

// จัดการการกดปุ่ม Enter ในช่องป้อน
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessageFromInput();
    }
}

// ส่งข้อความและรับการตอบกลับ
function sendMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    
    // Add user message
    const userMessageDiv = document.createElement('div');
    userMessageDiv.classList.add('chat-message', 'user-message');
    userMessageDiv.textContent = message;
    chatMessages.appendChild(userMessageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Get bot response
    setTimeout(() => {
        let botResponse;
        let showQuickButtons = false;
        
        // ตรวจสอบว่าข้อความตรงกับคำตอบที่เตรียมไว้หรือไม่
        const normalizedMessage = message.toLowerCase().trim();
        let foundResponse = null;
        
        for (const [key, value] of Object.entries(chatbotResponses)) {
            if (normalizedMessage.includes(key.toLowerCase())) {
                foundResponse = value;
                break;
            }
        }
        
        if (foundResponse) {
            botResponse = foundResponse.message;
            showQuickButtons = foundResponse.followUp;
        } else {
            // Use a random default response
            botResponse = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
        }
        
        // เพิ่มข้อความจากบอท
        const botMessageDiv = document.createElement('div');
        botMessageDiv.classList.add('chat-message', 'bot-message');
        
        if (showQuickButtons && showQuickButtons.length > 0) {
            botMessageDiv.innerHTML = `
                <p>${botResponse}</p>
                <div class="quick-buttons">
                    ${showQuickButtons.map(btn => `<button onclick="sendMessage('${btn}')">${btn}</button>`).join('')}
                </div>
            `;
        } else {
            botMessageDiv.textContent = botResponse;
        }
        
        chatMessages.appendChild(botMessageDiv);
        
        // เลื่อนข้อความลงด้านล่าง
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

// เริ่มต้นแชทบอท - แสดงข้อความต้อนรับเมื่อโหลดครั้งแรก
window.addEventListener('load', () => {
    // เปิดแชทบอทอัตโนมัติหลังจาก 3 วินาที (ถ้าต้องการ)
    // setTimeout(() => {
    //     toggleChat();
    // }, 3000);
});
