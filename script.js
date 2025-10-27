setTimeout(() => {
            document.getElementById('intro').style.display = 'none';
            document.getElementById('home').style.display = 'flex';
            document.getElementById('bg-music').play().catch(e => console.log('音樂播放失敗:', e));
        }, 5000);

      
        function toggleMenu() {
            const menu = document.getElementById('menu');
            menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
        }

        function showCircles() {
            document.getElementById('circles').style.display = 'flex';
            document.querySelector('.buttons').style.display = 'none';
        }


    function randomField(fieldId) {
    const randomOptions = {
        race: ['狗狗','貓貓','倉鼠','兔子','烏龜','鳥','魚','守宮','爬蟲','天竺鼠','松鼠','花枝鼠','龍貓','水族生物','蛙類','家人','朋友','親戚','花','植物','樹','物品','蜘蛛','蛇','迷你豬','可爾鴨','錢'],
        name: ['大黑', '小黑', '大白', '白白','咪咪','毛球','豆豆','可可','球球','大黃','嘟嘟','多多','糖糖','王曉明','小花','阿明','綠綠','舊鞋子','奶茶','黑糖','小橘','小灰','小花','麻糬','錢錢'],
        cause: ['吃提拉米蘇時呼吸導致嗆死', '老死', '意外', '壞掉', '遺忘','病死','手術失敗','走丟','遺失','窒息','中暑','溺水','過敏反應','長期病痛','體內器官衰竭','車禍'],
        message: ['再見了', '我永遠不會忘記你', '願你安息', '思念永存','謝謝你陪我這麼久', '你永遠在我心裡','記得託夢給我','我會燒紙錢給你的','我想你了','愛你','謝謝你帶給我的歡笑','對不起','來世再當一家人','來生換個物種來找我','掰掰',]
        };
    
    const options = randomOptions[fieldId];
    if (!options) return;
    
    const value = options[Math.floor(Math.random() * options.length)];
    document.getElementById(fieldId).value = value;
}
    // === 確認卡片 ===
function confirmCard() {
  const race = document.getElementById('race').value.trim();
  const name = document.getElementById('name').value.trim();
  const cause = document.getElementById('cause').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!race || !name || !cause || !message) {
    alert('請填寫所有欄位');
    return;
  }

  // 判斷目前是哪個頁面（決定要存到哪個牆）
  const currentPage = window.location.pathname;
  const isRandom = currentPage.includes('life-card.html');
  const wallKey = isRandom ? 'lifeWall' : 'lifeWall2';
  const nextWall = isRandom ? 'life-wall.html' : 'life-wall2.html';

  if (confirm(`種族: ${race}\n姓名: ${name}\n死因: ${cause}\n訊息: ${message}\n確認資訊?`)) {
    // === 建立卡片物件 ===
    const card = { race, name, cause, message };

    // === 儲存到 localStorage ===
    let wall = JSON.parse(localStorage.getItem(wallKey)) || [];
    wall.push(card);
    localStorage.setItem(wallKey, JSON.stringify(wall));

    // === 建立 PNG 圖片 ===
const canvas = document.createElement('canvas');
canvas.width = 400;
canvas.height = 300;
const ctx = canvas.getContext('2d');

// 背景與字型設定
ctx.fillStyle = '#FFF';
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = '#000';
ctx.font = '16px "Noto Sans TC", Arial';
const lineHeight = 30;
ctx.textBaseline = 'top';
// 分行繪製每個欄位
let y = 40; // 第一行起點

ctx.fillText(`種族：${race}`, 20, y);
y += lineHeight;
ctx.fillText(`姓名：${name}`, 20, y);
y += lineHeight;
ctx.fillText(`死因：${cause}`, 20, y);
y += lineHeight;

// 訊息（可能比較長 → 自動換行）
wrapText(ctx, `訊息：${message}`, 20, y, 360, 24);

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split('');
  let line = '';
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line, x, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, y);
}


    // 下載圖片
    const link = document.createElement('a');
    link.download = `${name}-life-card.png`;
    link.href = canvas.toDataURL();
    link.click();

    alert(`已上傳至生命小卡牆（${isRandom ? '隨機' : '手動'}）！`);
    setTimeout(() => {
      window.location.href ='game.html';
    }, 400);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const wall1 = document.getElementById("life-wall");
  const wall2 = document.getElementById("life-wall2");

  if (wall1) renderWall('lifeWall', wall1);
  if (wall2) renderWall('lifeWall2', wall2);
});

function renderWall(key, container) {
    let wall = JSON.parse(localStorage.getItem(key)) || [];
    container.innerHTML = '';

    wall.forEach(c => {
        const cardDiv = document.createElement("div");
        cardDiv.className = "card";

        cardDiv.innerHTML = `
            <h3>${c.name}</h3>
            <p>種族：${c.race}</p>
            <p>死因：${c.cause}</p>
            <p class="message-preview">${c.message}</p>
        `;

        const messageP = cardDiv.querySelector(".message-preview");

        messageP.addEventListener("click", () => {
            messageP.classList.toggle("message-full");
        });

        container.appendChild(cardDiv);
    });
}




document.addEventListener("DOMContentLoaded", () => {
    const wallDiv1 = document.getElementById("life-wall");
    const wallDiv2 = document.getElementById("life-wall2");
    if (wallDiv1) renderWall('lifeWall', wallDiv1);
    if (wallDiv2) renderWall('lifeWall2', wallDiv2);
});



// === 自動換行功能（防止訊息太長超出） ===
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split('');
  let line = '';
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line, x, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, y);
}


// 顯示生命牆
document.addEventListener("DOMContentLoaded", () => {
    const wallDiv1 = document.getElementById("life-wall");
    const wallDiv2 = document.getElementById("life-wall2");

    if (wallDiv1) {
        let wall = JSON.parse(localStorage.getItem("lifeWall")) || [];
        wall.forEach(c => {
            const cardDiv = document.createElement("div");
            cardDiv.className = "card";
            cardDiv.innerHTML = `
            <h3>${c.name}</h3>
            <p>種族：${c.race}</p>
            <p>死因：${c.cause}</p>
            <p>訊息：${c.message}</p>`;
            wallDiv1.appendChild(cardDiv);
        });
    }

    if (wallDiv2) {
        let wall2 = JSON.parse(localStorage.getItem("lifeWall2")) || [];
        wall2.forEach(c => {
            const cardDiv = document.createElement("div");
            cardDiv.className = "card";
            cardDiv.innerHTML = `
            <h3>${c.name}</h3>
            <p>種族：${c.race}</p>
            <p>死因：${c.cause}</p>
            <p>訊息：${c.message}</p>`;
            wallDiv2.appendChild(cardDiv);
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const wallDiv1 = document.getElementById("life-wall");
    const wallDiv2 = document.getElementById("life-wall2");
    if (wallDiv1) renderWall('lifeWall', wallDiv1);
    if (wallDiv2) renderWall('lifeWall2', wallDiv2);
});

